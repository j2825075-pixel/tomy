export type FlamingoCategory = "prose" | "poetry";

export type FlamingoReadMode = "bilingual" | "english" | "hindi";

export type FlamingoAudioMode = "en-hi" | "en" | "hi";

export type FlamingoTranslationStyle = "simple" | "literary" | "exam";

export interface FlamingoVocab {
  word: string;
  pronunciation?: string;
  hindiMeaning: string;
  englishMeaning: string;
}

export interface FlamingoLine {
  id: string;
  speaker?: string;
  isDialogue?: boolean;
  english: string;
  hindi: string;
  note?: string;
  vocab?: FlamingoVocab[];
}

export interface FlamingoFolio {
  folioNumber: number;
  folioLabel: string;
  sectionTitle: string;
  caption: string;
  lines: FlamingoLine[];
  summaryHindi: string;
  keyTakeaway?: string;
  illustrationPrompt?: string;
  customImageUrl?: string;
}

export interface FlamingoChapter {
  id: string;
  kind: FlamingoCategory;
  numberLabel: string; // e.g. "PROSE I", "POEM I", "CUSTOM"
  roman: string;
  title: string;
  hindiTitle: string;
  author: string;
  year?: string;
  setting: string;
  themeHindi: string;
  themeEnglish: string;
  summaryHindi: string;
  poeticDevicesOrKeyPoints: string[];
  imageKey?:
    | "last-lesson"
    | "lost-spring"
    | "deep-water"
    | "rattrap"
    | "indigo"
    | "poets-pancakes"
    | "interview"
    | "going-places"
    | "my-mother"
    | "keeping-quiet"
    | "thing-of-beauty"
    | "roadside-stand"
    | "aunt-jennifer"
    | "custom";
  imageUrl?: string;
  paletteKey: "regency" | "victorian" | "wonderland" | "chronos" | "americana";
  folios: FlamingoFolio[];
  isCustom?: boolean;
  createdAt?: number;
}

export interface TranslatePassageResponse {
  title: string;
  hindiTitle: string;
  author?: string;
  kind: FlamingoCategory;
  themeHindi: string;
  themeEnglish: string;
  summaryHindi: string;
  poeticDevicesOrKeyPoints: string[];
  lines: Array<{
    speaker?: string;
    isDialogue?: boolean;
    english: string;
    hindi: string;
    note?: string;
    vocab?: FlamingoVocab[];
  }>;
}

export interface ExplainPassageResponse {
  explanationHindi: string;
  boardExamPoints: string[];
  importantQuestions: Array<{
    question: string;
    answerHindi: string;
  }>;
}
