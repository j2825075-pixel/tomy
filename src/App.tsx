import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArchivalPlateSvg } from "./components/ArchivalPlateSvg";
import { FLAMINGO_PLATE_IMAGES } from "./data/flamingoImages";
import { FLAMINGO_CHAPTERS, QUICK_TRANSLATE_SAMPLES } from "./data/flamingoLibrary";
import { EDITION_PALETTES } from "./data/presets";
import {
  explainFlamingoPassage,
  synthesizeFlamingoLineAudio,
  translatePassageLineByLine,
} from "./services/flamingoService";
import { generateStudioIllustration } from "./services/storybookAgentService";
import type {
  ExplainPassageResponse,
  FlamingoAudioMode,
  FlamingoCategory,
  FlamingoChapter,
  FlamingoReadMode,
  FlamingoTranslationStyle,
  FlamingoVocab,
} from "./types/flamingo";

const STORAGE_CUSTOM_KEY = "flamingo_custom_chapters_v1";
const STORAGE_BOOKMARKS_KEY = "flamingo_bookmarks_v1";
const STORAGE_PREFS_KEY = "flamingo_reader_prefs_v1";

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// Persistent HTMLAudioElement outside #root so re-renders never interrupt playback
function getFlamingoAudioEl(): HTMLAudioElement | null {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  const w = window as any;
  if (!w.__flamingoPlayerAudioEl) {
    const el = new Audio();
    el.preload = "auto";
    w.__flamingoPlayerAudioEl = el;
  }
  return w.__flamingoPlayerAudioEl;
}

// Tiny silent WAV used purely to unlock audio playback inside a user click gesture
const SILENT_UNLOCK_WAV =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

export default function App() {
  // Primary spread view: "cover" (Title & Syllabus + Translator) | "reader" (Open-Book Bilingual Spread)
  const [viewMode, setViewMode] = useState<"cover" | "reader">("cover");
  const [isPageTurning, setIsPageTurning] = useState(false);

  // Library & localStorage persistence
  const [customChapters, setCustomChapters] = useState<FlamingoChapter[]>(() =>
    loadJson<FlamingoChapter[]>(STORAGE_CUSTOM_KEY, [])
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_BOOKMARKS_KEY, [])
  );
  const [savedPrefs] = useState(() =>
    loadJson<{
      readMode?: FlamingoReadMode;
      audioMode?: FlamingoAudioMode;
      paletteKey?: string;
    }>(STORAGE_PREFS_KEY, {})
  );

  // Cover filters & Translator inputs
  const [tocFilter, setTocFilter] = useState<"all" | "prose" | "poetry" | "saved">("all");
  const [pasteText, setPasteText] = useState(QUICK_TRANSLATE_SAMPLES[0].text);
  const [pasteTitle, setPasteTitle] = useState("");
  const [pasteKind, setPasteKind] = useState<FlamingoCategory>("prose");
  const [translationStyle, setTranslationStyle] = useState<FlamingoTranslationStyle>("simple");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translateError, setTranslateError] = useState<string | null>(null);

  // Active Chapter / Folio / Line state
  const [activeChapterId, setActiveChapterId] = useState<string>(FLAMINGO_CHAPTERS[0].id);
  const [currentFolioIdx, setCurrentFolioIdx] = useState(0);
  const [activeLineIdx, setActiveLineIdx] = useState(0);

  // Reader Display & Study Companion state
  const [readMode, setReadMode] = useState<FlamingoReadMode>(savedPrefs.readMode || "bilingual");
  const [audioMode, setAudioMode] = useState<FlamingoAudioMode>(savedPrefs.audioMode || "en-hi");
  const [paletteKey, setPaletteKey] = useState<string>(savedPrefs.paletteKey || "regency");
  const [companionTab, setCompanionTab] = useState<"vocab" | "summary" | "exam">("vocab");

  // Audio playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [speakingLang, setSpeakingLang] = useState<"en" | "hi" | null>(null);
  const playAbortRef = useRef<{ cancelled: boolean }>({ cancelled: false });
  const audioUrlCacheRef = useRef<Map<string, Promise<string>>>(new Map());

  // Live plate engraving & Board Exam AI explanation
  const [isEngravingPlate, setIsEngravingPlate] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const [explainData, setExplainData] = useState<Record<string, ExplainPassageResponse>>({});
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const allChapters = useMemo(
    () => [...customChapters, ...FLAMINGO_CHAPTERS],
    [customChapters]
  );

  const activeChapter = useMemo(
    () => allChapters.find((c) => c.id === activeChapterId) || FLAMINGO_CHAPTERS[0],
    [allChapters, activeChapterId]
  );

  const currentFolio = activeChapter.folios[currentFolioIdx] || activeChapter.folios[0];
  const lines = currentFolio?.lines || [];
  const activeLine = lines[activeLineIdx] || lines[0];

  const activePalette =
    viewMode === "reader"
      ? EDITION_PALETTES[activeChapter.paletteKey]?.palette ||
        EDITION_PALETTES.regency.palette
      : EDITION_PALETTES[paletteKey]?.palette || EDITION_PALETTES.regency.palette;

  const paletteCssVars = {
    "--folio-paper": activePalette.paper,
    "--folio-card": activePalette.card,
    "--folio-ink": activePalette.ink,
    "--folio-muted": activePalette.muted,
    "--folio-accent": activePalette.accent,
    "--folio-rule": activePalette.rule,
  } as React.CSSProperties;

  // Persist user preferences & custom translations
  useEffect(() => {
    saveJson(STORAGE_CUSTOM_KEY, customChapters);
  }, [customChapters]);

  useEffect(() => {
    saveJson(STORAGE_BOOKMARKS_KEY, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveJson(STORAGE_PREFS_KEY, { readMode, audioMode, paletteKey });
  }, [readMode, audioMode, paletteKey]);

  // Filtered TOC list
  const visibleChapters = useMemo(() => {
    if (tocFilter === "prose") return allChapters.filter((c) => c.kind === "prose");
    if (tocFilter === "poetry") return allChapters.filter((c) => c.kind === "poetry");
    if (tocFilter === "saved") {
      return allChapters.filter((c) => c.isCustom || bookmarks.includes(c.id));
    }
    return allChapters;
  }, [allChapters, tocFilter, bookmarks]);

  // Stop real audio playback cleanly
  const stopAudio = () => {
    playAbortRef.current.cancelled = true;
    playAbortRef.current = { cancelled: false };
    const el = getFlamingoAudioEl();
    if (el) {
      el.pause();
      el.onended = null;
      el.onerror = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsLoadingAudio(false);
    setSpeakingLang(null);
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const flashStatus = (msg: string, duration = 4000) => {
    setStatusNote(msg);
    window.setTimeout(() => {
      setStatusNote((prev) => (prev === msg ? null : prev));
    }, duration);
  };

  // Unlock <audio> element synchronously inside click gesture for mobile & iframe browsers
  const unlockAudioElement = () => {
    const el = getFlamingoAudioEl();
    if (!el) return;
    if (!el.src || el.paused) {
      try {
        el.src = SILENT_UNLOCK_WAV;
        el.volume = 1.0;
        const p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      } catch {
        // Ignore unlock errors; real playback will report clearly if blocked
      }
    }
  };

  // Fetch & memoize real 24 kHz WAV clip from server-side Gemini TTS (gemini-3.8-flash-lite-tts)
  const fetchLineWav = (text: string, lang: "en" | "hi"): Promise<string> => {
    const clean = text.replace(/[“”"]/g, "").trim();
    const key = `${lang}:${clean}`;
    const existing = audioUrlCacheRef.current.get(key);
    if (existing) return existing;

    const promise = synthesizeFlamingoLineAudio({ text: clean, lang })
      .then((res) => res.audioDataUrl)
      .catch((err) => {
        // Evict failed promise so user can retry cleanly
        audioUrlCacheRef.current.delete(key);
        throw err;
      });
    audioUrlCacheRef.current.set(key, promise);
    return promise;
  };

  // Play a single WAV clip through the persistent HTMLAudioElement
  const playWavClip = (
    audioDataUrl: string,
    lang: "en" | "hi",
    token: { cancelled: boolean }
  ): Promise<void> => {
    return new Promise((resolve, reject) => {
      const el = getFlamingoAudioEl();
      if (!el || token.cancelled) {
        resolve();
        return;
      }
      el.pause();
      el.onended = () => {
        el.onended = null;
        el.onerror = null;
        resolve();
      };
      el.onerror = () => {
        el.onended = null;
        el.onerror = null;
        reject(new Error("ऑडियो फ़ाइल नहीं चल सकी।"));
      };
      el.src = audioDataUrl;
      el.currentTime = 0;
      el.volume = 1.0;
      setSpeakingLang(lang);
      const p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          el.onended = null;
          el.onerror = null;
          reject(err);
        });
      }
    });
  };

  const pauseMs = (ms: number, token: { cancelled: boolean }) =>
    new Promise<void>((resolve) => {
      const id = window.setTimeout(resolve, ms);
      if (token.cancelled) {
        window.clearTimeout(id);
        resolve();
      }
    });

  // Start sequential line-by-line studio narration (real Gemini 24 kHz WAV with prefetch)
  const startReadAloud = async (
    startFolioIdx: number,
    startLineIdx: number,
    chapter: FlamingoChapter = activeChapter,
    singleLineOnly: boolean = false
  ) => {
    stopAudio();
    unlockAudioElement();
    const token = { cancelled: false };
    playAbortRef.current = token;
    setIsPlaying(true);

    try {
      for (let fIdx = startFolioIdx; fIdx < chapter.folios.length; fIdx++) {
        if (token.cancelled) break;
        const folio = chapter.folios[fIdx];
        setCurrentFolioIdx(fIdx);

        const firstLine = fIdx === startFolioIdx ? startLineIdx : 0;
        const lastLine = singleLineOnly ? Math.min(firstLine + 1, folio.lines.length) : folio.lines.length;

        for (let lIdx = firstLine; lIdx < lastLine; lIdx++) {
          if (token.cancelled) break;
          setActiveLineIdx(lIdx);
          const line = folio.lines[lIdx];

          const steps: Array<{ lang: "en" | "hi"; text: string }> = [];
          if (audioMode === "en" || audioMode === "en-hi") {
            steps.push({ lang: "en", text: line.english });
          }
          if (audioMode === "hi" || audioMode === "en-hi") {
            steps.push({ lang: "hi", text: line.hindi });
          }

          for (let sIdx = 0; sIdx < steps.length; sIdx++) {
            if (token.cancelled) break;
            const step = steps[sIdx];

            // Load current clip
            setIsLoadingAudio(true);
            setSpeakingLang(step.lang);
            const wavUrl = await fetchLineWav(step.text, step.lang);
            if (token.cancelled) break;
            setIsLoadingAudio(false);

            // Background prefetch the next clip while this one plays
            if (sIdx + 1 < steps.length) {
              const nextStep = steps[sIdx + 1];
              void fetchLineWav(nextStep.text, nextStep.lang).catch(() => {});
            } else if (!singleLineOnly && lIdx + 1 < folio.lines.length) {
              const nextLine = folio.lines[lIdx + 1];
              const nextLang = audioMode === "hi" ? "hi" : "en";
              const nextText = nextLang === "hi" ? nextLine.hindi : nextLine.english;
              void fetchLineWav(nextText, nextLang).catch(() => {});
            }

            await playWavClip(wavUrl, step.lang, token);
            if (token.cancelled) break;
            if (sIdx + 1 < steps.length) {
              await pauseMs(280, token);
            }
          }

          if (!singleLineOnly && !token.cancelled) {
            await pauseMs(340, token);
          }
        }

        if (singleLineOnly) break;
      }
    } catch (err: any) {
      if (!token.cancelled) {
        const msg = String(err?.message || "");
        if (msg.toLowerCase().includes("notallowed")) {
          flashStatus("ब्राउज़र ने ऑडियो रोका — कृपया LISTEN बटन फिर से दबाएँ", 5000);
        } else {
          flashStatus(msg || "ऑडियो चलाने में समस्या आई — कृपया पुनः प्रयास करें", 5000);
        }
      }
    } finally {
      if (!token.cancelled) {
        setIsPlaying(false);
        setIsLoadingAudio(false);
        setSpeakingLang(null);
      }
    }
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      void startReadAloud(currentFolioIdx, activeLineIdx);
    }
  };

  const pushReaderHistory = (chapterId: string) => {
    try {
      if (window.history.state?.flamingoView !== "reader") {
        window.history.pushState({ flamingoView: "reader", chapterId }, "");
      } else {
        window.history.replaceState({ flamingoView: "reader", chapterId }, "");
      }
    } catch {
      // Ignore history API restrictions
    }
  };

  const scrollToSpreadTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  const handleOpenChapter = (chapter: FlamingoChapter) => {
    stopAudio();
    setActiveChapterId(chapter.id);
    setCurrentFolioIdx(0);
    setActiveLineIdx(0);
    setCompanionTab("vocab");
    setIsPageTurning(true);
    setViewMode("reader");
    pushReaderHistory(chapter.id);
    scrollToSpreadTop();
    window.setTimeout(() => setIsPageTurning(false), 550);
  };

  const handleReturnHome = () => {
    stopAudio();
    setIsPageTurning(true);
    setViewMode("cover");
    try {
      if (window.history.state?.flamingoView === "reader") {
        window.history.replaceState({ flamingoView: "cover" }, "");
      }
    } catch {
      // Ignore history API restrictions
    }
    scrollToSpreadTop();
    window.setTimeout(() => setIsPageTurning(false), 550);
  };

  // Support browser / phone Back button returning cleanly from Reader to Home
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      if (viewMode === "reader" && e.state?.flamingoView !== "reader") {
        stopAudio();
        setIsPageTurning(true);
        setViewMode("cover");
        scrollToSpreadTop();
        window.setTimeout(() => setIsPageTurning(false), 550);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [viewMode]);

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteCustomChapter = (id: string) => {
    setCustomChapters((prev) => prev.filter((c) => c.id !== id));
    if (activeChapterId === id) {
      setActiveChapterId(FLAMINGO_CHAPTERS[0].id);
      setViewMode("cover");
    }
  };

  // Call server-side Gemini Interactions API to translate any pasted English passage line-by-line into Hindi
  const handleTranslateSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = pasteText.trim();
    if (cleaned.length < 10) {
      setTranslateError("कृपया अनुवाद करने के लिए कम से कम एक अंग्रेज़ी वाक्य लिखें या पेस्ट करें।");
      return;
    }

    stopAudio();
    setTranslateError(null);
    setIsTranslating(true);

    try {
      const result = await translatePassageLineByLine({
        text: cleaned,
        title: pasteTitle.trim() || undefined,
        kind: pasteKind,
        style: translationStyle,
      });

      const newId = `custom-${Date.now()}`;
      const newChapter: FlamingoChapter = {
        id: newId,
        kind: result.kind,
        numberLabel: result.kind === "poetry" ? "CUSTOM POEM" : "CUSTOM PASSAGE",
        roman: "✦",
        title: result.title,
        hindiTitle: result.hindiTitle,
        author: result.author || "NCERT Flamingo",
        year: "2026",
        setting: "Custom Bilingual Translation",
        paletteKey: paletteKey as FlamingoChapter["paletteKey"],
        imageKey: "custom",
        themeEnglish: result.themeEnglish,
        themeHindi: result.themeHindi,
        summaryHindi: result.summaryHindi,
        poeticDevicesOrKeyPoints: result.poeticDevicesOrKeyPoints,
        isCustom: true,
        createdAt: Date.now(),
        folios: [
          {
            folioNumber: 1,
            folioLabel: "FOLIO I.1",
            sectionTitle: result.title,
            caption: result.hindiTitle,
            summaryHindi: result.summaryHindi,
            illustrationPrompt: `Fine-press sepia dip-pen ink and muted watercolour editorial illustration inspired by "${result.title}": ${result.themeEnglish}. Drawn on warm cream archival paper (#F6F2EA), zero text, zero borders.`,
            lines: result.lines.map((l, idx) => ({
              id: `${newId}-l-${idx}`,
              speaker: l.speaker,
              isDialogue: l.isDialogue,
              english: l.english,
              hindi: l.hindi,
              note: l.note,
              vocab: l.vocab,
            })),
          },
        ],
      };

      setCustomChapters((prev) => [newChapter, ...prev]);
      setActiveChapterId(newId);
      setCurrentFolioIdx(0);
      setActiveLineIdx(0);
      setCompanionTab("vocab");
      setIsPageTurning(true);
      setViewMode("reader");
      pushReaderHistory(newId);
      scrollToSpreadTop();
      window.setTimeout(() => setIsPageTurning(false), 550);
      flashStatus("अनुवाद तैयार है — सुनने के लिए LISTEN दबाएँ");
    } catch (err: any) {
      setTranslateError(err?.message || "अनुवाद नहीं हो सका। कृपया पुनः प्रयास करें।");
    } finally {
      setIsTranslating(false);
    }
  };

  // Generate fresh 16:9 archival plate via existing /api/storybook/generate-image
  const handleEngravePlate = async () => {
    setIsEngravingPlate(true);
    flashStatus("चित्र तैयार किया जा रहा है…");
    try {
      const prompt =
        currentFolio.illustrationPrompt ||
        `1810s fine dip-pen sepia ink and delicate muted watercolour wash book illustration on warm cream archival paper (#F6F2EA) depicting the mood and setting of "${activeChapter.title}" (${activeChapter.setting}): ${activeChapter.themeEnglish}. No text, no typography, no borders, no watermarks.`;
      const dataUrl = await generateStudioIllustration(prompt, "16:9", undefined, "scene");

      const applyPlate = (ch: FlamingoChapter): FlamingoChapter => {
        if (ch.id !== activeChapter.id) return ch;
        return {
          ...ch,
          imageUrl: dataUrl,
          folios: ch.folios.map((f, idx) =>
            idx === currentFolioIdx ? { ...f, customImageUrl: dataUrl } : f
          ),
        };
      };

      if (activeChapter.isCustom) {
        setCustomChapters((prev) => prev.map(applyPlate));
      } else {
        // Save engraved plate as a lightweight override in state via custom map on explain/status? Better: store customChapters override only if custom, else update ephemeral map
        setEngravedPlates((prev) => ({
          ...prev,
          [`${activeChapter.id}-${currentFolioIdx}`]: dataUrl,
        }));
      }
      flashStatus("नया चित्र सफलतापूर्वक जुड़ गया!");
    } catch (err: any) {
      flashStatus(err?.message || "चित्र अभी नहीं बन सका। कृपया बाद में प्रयास करें।");
    } finally {
      setIsEngravingPlate(false);
    }
  };

  const [engravedPlates, setEngravedPlates] = useState<Record<string, string>>({});

  // Request CBSE Class 12 deep Hindi explanation & board exam Q&A from Gemini
  const handleLoadBoardExplanation = async () => {
    const key = `${activeChapter.id}-${currentFolioIdx}`;
    if (explainData[key]) {
      setCompanionTab("exam");
      return;
    }
    setIsExplaining(true);
    setCompanionTab("exam");
    try {
      const excerpt = lines
        .slice(0, 4)
        .map((l) => l.english)
        .join(" ");
      const res = await explainFlamingoPassage({
        title: activeChapter.title,
        author: activeChapter.author,
        kind: activeChapter.kind,
        excerpt,
      });
      setExplainData((prev) => ({ ...prev, [key]: res }));
    } catch (err: any) {
      flashStatus(err?.message || "व्याख्या लोड नहीं हो सकी।");
    } finally {
      setIsExplaining(false);
    }
  };

  // Keyboard navigation inside Reader
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "reader") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        if (activeLineIdx < lines.length - 1) {
          setActiveLineIdx((i) => i + 1);
        } else if (currentFolioIdx < activeChapter.folios.length - 1) {
          setCurrentFolioIdx((f) => f + 1);
          setActiveLineIdx(0);
        }
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeLineIdx > 0) {
          setActiveLineIdx((i) => i - 1);
        } else if (currentFolioIdx > 0) {
          const prevFolio = activeChapter.folios[currentFolioIdx - 1];
          setCurrentFolioIdx((f) => f - 1);
          setActiveLineIdx(Math.max(0, prevFolio.lines.length - 1));
        }
      } else if (e.key === " ") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key.toLowerCase() === "h") {
        setReadMode((m) => (m === "english" ? "bilingual" : "english"));
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleReturnHome();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, activeLineIdx, currentFolioIdx, lines.length, activeChapter, isPlaying]);

  // Vocabulary shown on the Left Study Companion: prioritize active line's vocab, else all folio vocab
  const activeLineVocab: FlamingoVocab[] = useMemo(() => {
    if (activeLine?.vocab && activeLine.vocab.length > 0) {
      return activeLine.vocab;
    }
    const collected: FlamingoVocab[] = [];
    for (const l of lines) {
      if (l.vocab) {
        for (const v of l.vocab) {
          if (!collected.some((x) => x.word.toLowerCase() === v.word.toLowerCase())) {
            collected.push(v);
          }
        }
      }
    }
    return collected;
  }, [activeLine, lines]);

  // Progress bar across chapter lines
  const totalLinesInChapter = activeChapter.folios.reduce((sum, f) => sum + f.lines.length, 0);
  const completedLinesBeforeFolio = activeChapter.folios
    .slice(0, currentFolioIdx)
    .reduce((sum, f) => sum + f.lines.length, 0);
  const readingProgress =
    totalLinesInChapter > 0
      ? ((completedLinesBeforeFolio + activeLineIdx + 1) / totalLinesInChapter) * 100
      : 0;

  // Resolve current plate artwork
  const engravedPlateUrl =
    engravedPlates[`${activeChapter.id}-${currentFolioIdx}`] ||
    currentFolio.customImageUrl ||
    activeChapter.imageUrl;
  const generatedPlateUrl = activeChapter.imageKey
    ? FLAMINGO_PLATE_IMAGES[activeChapter.imageKey]
    : undefined;
  const activePlateSrc = engravedPlateUrl || generatedPlateUrl;

  const isBookmarked = bookmarks.includes(activeChapter.id);
  const currentExplain = explainData[`${activeChapter.id}-${currentFolioIdx}`];

  return (
    <div style={paletteCssVars} className="archival-paper-surface">
      {/* ====================================================================
          VIEW 1: OPEN-BOOK TITLE, NCERT SYLLABUS & CUSTOM HINDI TRANSLATOR
          ==================================================================== */}
      {viewMode === "cover" && (
        <div className="austen-spread-viewport">
          <div className={`austen-open-book ${isPageTurning ? "folio-page-turning" : ""}`}>
            {/* LEFT PAGE (VERSO): Title + NCERT Flamingo Prose & Poetry TOC */}
            <div className="austen-left-page">
              <div className="austen-running-bar">
                <span>NCERT · CLASS XII</span>
                <span>FLAMINGO</span>
              </div>

              <div className="folio-title-verso" style={{ justifyContent: "flex-start", gap: "18px" }}>
                <div className="folio-title-block" style={{ margin: "10px 0 4px", padding: "6px 12px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "13px",
                      letterSpacing: "0.15em",
                      color: "var(--folio-accent)",
                      textTransform: "uppercase",
                      marginBottom: "8px",
                    }}
                  >
                    Class 12 English Core · Hindi Edition
                  </div>

                  <h1
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(42px, 3.8vw, 60px)",
                      fontWeight: 500,
                      color: "var(--folio-ink)",
                      margin: "0 0 6px 0",
                      lineHeight: 1.04,
                      textWrap: "balance",
                    }}
                  >
                    Flamingo Folio
                  </h1>

                  <div
                    className="flamingo-hindi-display"
                    style={{ fontSize: "clamp(20px, 1.45vw, 24px)" }}
                  >
                    अंग्रेज़ी से हिंदी — पंक्ति-दर-पंक्ति अनुवाद
                  </div>

                  <div className="folio-diamond-rule" style={{ margin: "14px auto", maxWidth: "360px" }}>
                    <div className="folio-diamond-rule-line" />
                    <div className="folio-diamond-rule-gem" />
                    <div className="folio-diamond-rule-line" />
                  </div>
                </div>

                {/* Syllabus Table of Contents with clean unboxed Prose/Poetry filter tabs */}
                <div className="folio-contents-section" style={{ marginTop: 0, paddingTop: "14px" }}>
                  <div className="flamingo-filter-row">
                    {(
                      [
                        { id: "all", label: `All (${allChapters.length})` },
                        { id: "prose", label: "Prose (8)" },
                        { id: "poetry", label: "Poetry (5)" },
                        {
                          id: "saved",
                          label: `Saved (${customChapters.length + bookmarks.length})`,
                        },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTocFilter(tab.id)}
                        className={`flamingo-tab-btn ${tocFilter === tab.id ? "is-active" : ""}`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="folio-contents-list flamingo-toc-scroll">
                    {visibleChapters.length === 0 ? (
                      <div
                        className="flamingo-hindi-prose"
                        style={{ color: "var(--folio-muted)", padding: "16px 0", fontSize: "15px" }}
                      >
                        अभी कोई अध्याय सहेजा नहीं गया है। किसी भी पाठ को खोलकर बुकमार्क करें या दाईं ओर से अपना अनुच्छेद अनुवाद करें।
                      </div>
                    ) : (
                      visibleChapters.map((chapter) => (
                        <button
                          key={chapter.id}
                          type="button"
                          onClick={() => handleOpenChapter(chapter)}
                          className="folio-contents-row"
                        >
                          <span className="folio-contents-roman" style={{ width: "44px" }}>
                            {chapter.kind === "poetry" ? `P-${chapter.roman}` : chapter.roman}
                          </span>
                          <span className="folio-contents-title" style={{ fontSize: "19.5px" }}>
                            {chapter.title}
                            <span
                              style={{
                                fontFamily: "var(--font-hindi)",
                                fontSize: "13.5px",
                                color: "var(--folio-muted)",
                                marginLeft: "10px",
                              }}
                            >
                              {chapter.hindiTitle}
                            </span>
                          </span>
                          <span className="folio-contents-leader" />
                          <span className="folio-contents-meta" style={{ fontSize: "15.5px" }}>
                            {chapter.isCustom
                              ? "Custom"
                              : chapter.kind === "poetry"
                              ? "Poem"
                              : "Story"}
                            {bookmarks.includes(chapter.id) ? " · ★" : ""}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="austen-footer-bar">
                <span>8 STORIES · 5 POEMS</span>
                <span>NCERT SYLLABUS</span>
              </div>
            </div>

            {/* RIGHT PAGE (RECTO): Custom Line-by-Line English-to-Hindi Translator */}
            <div className="austen-right-page">
              <div className="austen-running-bar">
                <span>LIVE TRANSLATOR</span>
                <span>EN &rarr; HI</span>
              </div>

              <div className="austen-speaker-band">
                <div>
                  <span className="austen-speaker-name" style={{ color: "var(--folio-accent)" }}>
                    अध्याय या कविता पेस्ट करें
                  </span>
                  <span className="austen-speaker-role">{"  —  Line-by-Line Hindi"}</span>
                </div>
              </div>

              <form onSubmit={handleTranslateSubmit} className="austen-folio-body" style={{ padding: "18px 0" }}>
                {/* Optional chapter title + Prose/Poem selector */}
                <div style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <input
                    type="text"
                    value={pasteTitle}
                    onChange={(e) => setPasteTitle(e.target.value)}
                    placeholder="Chapter / Poem title (optional)…"
                    aria-label="Chapter or poem title"
                    style={{
                      flex: 1,
                      minWidth: "180px",
                      background: "transparent",
                      border: "none",
                      borderBottom: "1px solid var(--folio-rule)",
                      padding: "4px 2px",
                      fontFamily: "var(--font-garamond)",
                      fontSize: "18px",
                      color: "var(--folio-ink)",
                      outline: "none",
                    }}
                  />
                  <div className="flamingo-mode-switch">
                    <button
                      type="button"
                      onClick={() => setPasteKind("prose")}
                      className={`flamingo-mode-btn ${pasteKind === "prose" ? "is-active" : ""}`}
                    >
                      Story (Prose)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPasteKind("poetry")}
                      className={`flamingo-mode-btn ${pasteKind === "poetry" ? "is-active" : ""}`}
                    >
                      Poem (Poetry)
                    </button>
                  </div>
                </div>

                {/* Borderless ruled manuscript textarea */}
                <div className="austen-turn-block state-active" style={{ cursor: "text" }}>
                  <label
                    htmlFor="flamingo-paste-input"
                    className="austen-turn-rubric"
                    style={{ display: "block" }}
                  >
                    ENGLISH TEXT (अपनी किताब का कोई भी पैराग्राफ़ या कविता लिखें)
                  </label>
                  <textarea
                    id="flamingo-paste-input"
                    rows={5}
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                    placeholder="Paste any paragraph from Flamingo prose or stanza from a poem to translate line-by-line into simple Hindi…"
                    className="folio-manuscript-textarea"
                    style={{ fontSize: "clamp(17.5px, 1.2vw, 20px)" }}
                  />
                </div>

                {/* Quick sample extracts */}
                <div className="austen-turn-block state-past">
                  <div className="austen-turn-rubric">QUICK SAMPLES</div>
                  <p className="austen-turn-text" style={{ lineHeight: 1.5, fontSize: "17px" }}>
                    {QUICK_TRANSLATE_SAMPLES.map((sample, idx) => (
                      <React.Fragment key={sample.id}>
                        {idx > 0 && (
                          <span style={{ color: "var(--folio-muted)", fontStyle: "normal" }}>
                            {"  ·  "}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPasteText(sample.text);
                            setPasteKind(sample.kind);
                            setPasteTitle(sample.label.split(" — ")[0]);
                          }}
                          className={`folio-seed-link ${pasteText === sample.text ? "is-selected" : ""}`}
                          style={{ fontSize: "16.5px" }}
                        >
                          {sample.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                {/* Inline Hindi style & palette settings */}
                <div className="austen-turn-block state-active" style={{ cursor: "default" }}>
                  <p
                    className="austen-turn-text"
                    style={{
                      fontStyle: "italic",
                      fontSize: "clamp(16.5px, 1.1vw, 19px)",
                      color: "var(--folio-muted)",
                    }}
                  >
                    अनुवाद शैली:{" "}
                    <select
                      aria-label="Translation style"
                      value={translationStyle}
                      onChange={(e) =>
                        setTranslationStyle(e.target.value as FlamingoTranslationStyle)
                      }
                      className="folio-inline-select"
                    >
                      <option value="simple">सरल हिंदी (Simple Hindi)</option>
                      <option value="literary">साहित्यिक हिंदी (Poetic Hindi)</option>
                      <option value="exam">परीक्षा उपयोगी (Exam Ready)</option>
                    </select>
                    {"  ·  "}काग़ज़ का रंग:{" "}
                    <select
                      aria-label="Edition palette"
                      value={paletteKey}
                      onChange={(e) => setPaletteKey(e.target.value)}
                      className="folio-inline-select"
                    >
                      {Object.entries(EDITION_PALETTES).map(([key, info]) => (
                        <option key={key} value={key}>
                          {info.label}
                        </option>
                      ))}
                    </select>
                  </p>

                  {translateError && (
                    <div
                      className="flamingo-hindi-prose"
                      style={{ color: "#9E332B", fontSize: "14.5px", marginTop: "10px" }}
                      role="alert"
                    >
                      {translateError}
                    </div>
                  )}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "18px",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-hindi)",
                        fontSize: "13.5px",
                        color: "var(--folio-muted)",
                      }}
                    >
                      शब्दार्थ + सारांश + ऑडियो वाचन सहित
                    </span>
                    <button
                      type="submit"
                      disabled={isTranslating}
                      className="folio-commission-link"
                      style={{ fontSize: "13.5px" }}
                    >
                      {isTranslating
                        ? "अनुवाद हो रहा है…"
                        : "TRANSLATE LINE BY LINE  →"}
                    </button>
                  </div>
                </div>
              </form>

              <div className="austen-footer-bar">
                <div className="austen-progress-filament" style={{ width: isTranslating ? "68%" : "100%" }} />
                <span>HINDI STUDY EDITION</span>
                <span>WITH AUDIO</span>
              </div>
            </div>
          </div>

          {/* Outer margin quick action */}
          <div className="austen-margin-bar">
            <span style={{ fontFamily: "var(--font-hindi)", fontSize: "12px", textTransform: "none", letterSpacing: "normal" }}>
              किसी भी पाठ पर क्लिक करके अंग्रेज़ी–हिंदी पंक्ति-दर-पंक्ति पढ़ें और सुनें
            </span>
            <button
              type="button"
              onClick={() => handleOpenChapter(FLAMINGO_CHAPTERS[0])}
              className="austen-margin-link is-active"
            >
              OPEN &amp; READ THE LAST LESSON &rarr;
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          VIEW 2: OPEN-BOOK BILINGUAL LINE-BY-LINE READER SPREAD
          Left Page: Illustrated Plate + Word Meanings / Summary / Exam Q&A
          Right Page: Line-by-Line English + Hindi with 3-State Highlighting
          ==================================================================== */}
      {viewMode === "reader" && (
        <div className="austen-spread-viewport">
          <div className={`austen-open-book ${isPageTurning ? "folio-page-turning" : ""}`}>
            {/* LEFT PAGE (VERSO): Illustrated Plate + Study Companion */}
            <div className="austen-left-page" style={{ justifyContent: "space-between" }}>
              <div className="austen-running-bar" style={{ alignItems: "center", gap: "12px" }}>
                <button
                  type="button"
                  onClick={handleReturnHome}
                  aria-label="Return to Home page"
                  className="austen-margin-link is-active"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--folio-accent)",
                    opacity: 1,
                    padding: "4px 2px",
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                  }}
                >
                  &larr; HOME (होम)
                </button>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {activeChapter.numberLabel} · {activeChapter.author.toUpperCase()}
                </span>
              </div>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "14px 0" }}>
                {/* Matted 16:9 Archival Illustration Stage */}
                <div className="austen-plate-mat" style={{ margin: 0 }}>
                  <div className="austen-plate-stage" style={{ cursor: "default" }}>
                    {activePlateSrc ? (
                      <img
                        src={activePlateSrc}
                        alt={`${activeChapter.title} — ${currentFolio.caption}`}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <ArchivalPlateSvg
                        imageKey={activeChapter.imageKey || "custom"}
                        title={activeChapter.title}
                      />
                    )}
                  </div>

                  <div className="austen-plate-caption-row" style={{ marginTop: "12px" }}>
                    <span className="austen-plate-number" style={{ cursor: "default" }}>
                      {activeChapter.hindiTitle}
                    </span>
                    <span className="austen-plate-caption" style={{ fontSize: "17px" }}>
                      {currentFolio.caption}
                    </span>
                  </div>
                </div>

                {/* Unboxed Editorial Study Companion below the plate */}
                <div className="flamingo-companion-panel">
                  <div className="flamingo-filter-row" style={{ marginBottom: "10px" }}>
                    <button
                      type="button"
                      onClick={() => setCompanionTab("vocab")}
                      className={`flamingo-tab-btn ${companionTab === "vocab" ? "is-active" : ""}`}
                    >
                      शब्दार्थ (Vocab)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompanionTab("summary")}
                      className={`flamingo-tab-btn ${companionTab === "summary" ? "is-active" : ""}`}
                    >
                      सारांश (Summary)
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadBoardExplanation}
                      className={`flamingo-tab-btn ${companionTab === "exam" ? "is-active" : ""}`}
                    >
                      मुख्य बिंदु व प्रश्न (Exam)
                    </button>
                  </div>

                  {companionTab === "vocab" && (
                    <div className="flamingo-vocab-list">
                      {activeLineVocab.length > 0 ? (
                        activeLineVocab.map((v, i) => (
                          <div key={`${v.word}-${i}`} className="flamingo-vocab-item">
                            <span className="flamingo-vocab-word">{v.word}</span>
                            {v.pronunciation && (
                              <span className="flamingo-vocab-pron">({v.pronunciation})</span>
                            )}
                            <span aria-hidden="true" style={{ color: "var(--folio-muted)" }}>—</span>
                            <span className="flamingo-vocab-meaning">{v.hindiMeaning}</span>
                            <span className="flamingo-vocab-en">· {v.englishMeaning}</span>
                          </div>
                        ))
                      ) : (
                        <p className="flamingo-hindi-prose" style={{ fontSize: "14.5px", color: "var(--folio-muted)" }}>
                          इस पंक्ति की शब्दावली सरल है। किसी कठिन शब्द वाले वाक्य पर क्लिक करें या सारांश देखें।
                        </p>
                      )}
                    </div>
                  )}

                  {companionTab === "summary" && (
                    <div className="flamingo-vocab-list" style={{ gap: "10px" }}>
                      <p className="flamingo-hindi-prose">{currentFolio.summaryHindi || activeChapter.summaryHindi}</p>
                      <p className="flamingo-hindi-prose" style={{ fontSize: "14px", color: "var(--folio-muted)" }}>
                        मूल भाव: {activeChapter.themeHindi}
                      </p>
                    </div>
                  )}

                  {companionTab === "exam" && (
                    <div className="flamingo-vocab-list" style={{ gap: "10px" }}>
                      <ul className="flamingo-point-list">
                        {(currentExplain?.boardExamPoints || activeChapter.poeticDevicesOrKeyPoints).map(
                          (pt, i) => (
                            <li key={i}>{pt}</li>
                          )
                        )}
                      </ul>
                      {isExplaining && (
                        <p className="flamingo-hindi-prose" style={{ fontSize: "14px", color: "var(--folio-accent)" }}>
                          बोर्ड परीक्षा के महत्वपूर्ण प्रश्न तैयार किए जा रहे हैं…
                        </p>
                      )}
                      {currentExplain?.importantQuestions?.length ? (
                        <div style={{ borderTop: "1px solid var(--folio-rule)", paddingTop: "8px", marginTop: "4px" }}>
                          {currentExplain.importantQuestions.map((qa, i) => (
                            <div key={i} style={{ marginBottom: "8px" }}>
                              <div style={{ fontFamily: "var(--font-garamond)", fontWeight: 600, fontSize: "15.5px", color: "var(--folio-ink)" }}>
                                Q{i + 1}. {qa.question}
                              </div>
                              <div className="flamingo-hindi-prose" style={{ fontSize: "14px", color: "var(--folio-accent)" }}>
                                उत्तर: {qa.answerHindi}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>

              <div className="austen-footer-bar">
                <span>{activeChapter.kind === "poetry" ? "POETRY" : "PROSE"}</span>
                <span>{activeChapter.setting.toUpperCase()}</span>
              </div>
            </div>

            {/* RIGHT PAGE (RECTO): Bilingual Line-by-Line English + Hindi Spread */}
            <div className="austen-right-page">
              <div className="austen-running-bar" style={{ alignItems: "center", gap: "12px" }}>
                <button
                  type="button"
                  onClick={handleReturnHome}
                  aria-label="Return to Home page"
                  className="austen-margin-link is-active"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--folio-accent)",
                    opacity: 1,
                    padding: "4px 2px",
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                  }}
                >
                  &larr; HOME (होम)
                </button>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {activeChapter.title.toUpperCase()} · {currentFolio.folioLabel}
                </span>
              </div>

              {/* Clean unboxed control band: active section/speaker + EN/HI mode + Listen */}
              <div className="austen-speaker-band" style={{ flexWrap: "wrap", gap: "8px 16px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
                  <span className="austen-speaker-name" style={{ color: "var(--folio-accent)" }}>
                    {activeLine?.speaker || currentFolio.sectionTitle}
                  </span>
                  <div className="flamingo-mode-switch" role="group" aria-label="Language display mode">
                    {(
                      [
                        { id: "bilingual", label: "EN + HI" },
                        { id: "english", label: "EN" },
                        { id: "hindi", label: "HI" },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setReadMode(m.id)}
                        className={`flamingo-mode-btn ${readMode === m.id ? "is-active" : ""}`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <select
                    aria-label="Audio reading language"
                    value={audioMode}
                    onChange={(e) => setAudioMode(e.target.value as FlamingoAudioMode)}
                    className="folio-inline-select"
                    style={{ fontSize: "14px", fontStyle: "normal", fontFamily: "var(--font-cinzel)" }}
                  >
                    <option value="en-hi">EN → HI</option>
                    <option value="en">EN ONLY</option>
                    <option value="hi">HI ONLY</option>
                  </select>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className={`austen-margin-link ${isPlaying ? "is-active" : ""}`}
                    style={{ fontSize: "12px", opacity: 1 }}
                  >
                    {isPlaying
                      ? isLoadingAudio
                        ? `LOADING${speakingLang ? ` (${speakingLang.toUpperCase()})` : ""}…`
                        : `PAUSE${speakingLang ? ` (${speakingLang.toUpperCase()})` : ""}`
                      : "▶ LISTEN"}
                  </button>
                </div>
              </div>

              {/* Line-by-line Bilingual Reading Column with signature 3-state ink fade */}
              <div className="flamingo-bilingual-body">
                {lines.map((line, idx) => {
                  const prevSpeaker = idx > 0 ? lines[idx - 1]?.speaker : null;
                  const showSpeakerRubric = Boolean(line.speaker && line.speaker !== prevSpeaker);
                  const stateClass =
                    idx === activeLineIdx
                      ? "state-active"
                      : idx < activeLineIdx
                      ? "state-past"
                      : "state-future";

                  return (
                    <div
                      key={line.id}
                      onClick={() => {
                        setActiveLineIdx(idx);
                        if (isPlaying) {
                          void startReadAloud(currentFolioIdx, idx);
                        }
                      }}
                      className={`flamingo-line-block ${stateClass}`}
                      title="Click line to focus or read from here"
                    >
                      {showSpeakerRubric && (
                        <div className="austen-turn-rubric" style={{ marginBottom: "2px" }}>
                          {line.speaker}
                        </div>
                      )}

                      {(readMode === "bilingual" || readMode === "english") && (
                        <p className="flamingo-line-en">{line.english}</p>
                      )}

                      {(readMode === "bilingual" || readMode === "hindi") && (
                        <p className="flamingo-line-hi">{line.hindi}</p>
                      )}

                      {line.note && idx === activeLineIdx && (
                        <p className="flamingo-line-note">भावार्थ: {line.note}</p>
                      )}

                      {idx === activeLineIdx && (
                        <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "14px" }}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isPlaying) {
                                stopAudio();
                              } else {
                                void startReadAloud(currentFolioIdx, idx, activeChapter, true);
                              }
                            }}
                            className="austen-margin-link is-active"
                            style={{ fontSize: "11px", opacity: 1 }}
                          >
                            {isPlaying
                              ? isLoadingAudio
                                ? "ऑडियो तैयार हो रहा है…"
                                : "■ रोकें (STOP)"
                              : "▶ केवल यह पंक्ति सुनें"}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Page Running Footer with 2px progress filament */}
              <div className="austen-footer-bar">
                <div
                  className="austen-progress-filament"
                  style={{ width: `${Math.min(100, Math.max(4, readingProgress))}%` }}
                />
                <span>{currentFolio.sectionTitle.toUpperCase()}</span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>
                  LINE {activeLineIdx + 1} / {lines.length}
                </span>
              </div>
            </div>
          </div>

          {/* Ghosted Outer Margin Bar (clean typographic links, zero pills) */}
          <div className="austen-margin-bar" style={{ opacity: 0.85 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={handleReturnHome}
                className="austen-margin-link is-active"
                style={{ opacity: 1, color: "var(--folio-accent)", fontWeight: 600 }}
              >
                &larr; HOME (होम) · SYLLABUS
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleToggleBookmark(activeChapter.id)}
                className={`austen-margin-link ${isBookmarked ? "is-active" : ""}`}
              >
                {isBookmarked ? "★ BOOKMARKED" : "☆ BOOKMARK"}
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={handleEngravePlate}
                disabled={isEngravingPlate}
                className="austen-margin-link"
              >
                {isEngravingPlate ? "ENGRAVING…" : "NEW ILLUSTRATION"}
              </button>
              {activeChapter.isCustom && (
                <>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomChapter(activeChapter.id)}
                    className="austen-margin-link"
                  >
                    DELETE SAVED
                  </button>
                </>
              )}
              {statusNote && (
                <>
                  <span>·</span>
                  <span
                    style={{
                      fontFamily: "var(--font-hindi)",
                      textTransform: "none",
                      letterSpacing: "normal",
                      fontSize: "13px",
                      color: "var(--folio-accent)",
                    }}
                  >
                    {statusNote}
                  </span>
                </>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <button
                type="button"
                disabled={currentFolioIdx === 0}
                onClick={() => {
                  stopAudio();
                  setCurrentFolioIdx((f) => Math.max(0, f - 1));
                  setActiveLineIdx(0);
                }}
                className="austen-margin-link"
              >
                &lsaquo; PREV PAGE
              </button>
              {activeChapter.folios.map((f, idx) => (
                <button
                  key={f.folioNumber}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setCurrentFolioIdx(idx);
                    setActiveLineIdx(0);
                  }}
                  className={`austen-margin-link ${idx === currentFolioIdx ? "is-active" : ""}`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={currentFolioIdx >= activeChapter.folios.length - 1}
                onClick={() => {
                  stopAudio();
                  setCurrentFolioIdx((f) => Math.min(activeChapter.folios.length - 1, f + 1));
                  setActiveLineIdx(0);
                }}
                className="austen-margin-link"
              >
                NEXT PAGE &rsaquo;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
