import { getClientId } from "./clientSession";
import type {
  ExplainPassageResponse,
  FlamingoCategory,
  FlamingoTranslationStyle,
  TranslatePassageResponse,
} from "../types/flamingo";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-id": getClientId(),
    },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(String((data as any)?.error || `Request failed (${response.status})`));
  }
  return data as T;
}

export async function translatePassageLineByLine(params: {
  text: string;
  title?: string;
  kind: FlamingoCategory;
  style: FlamingoTranslationStyle;
}): Promise<TranslatePassageResponse> {
  return postJson<TranslatePassageResponse>("/api/flamingo/translate", params);
}

export async function explainFlamingoPassage(params: {
  title: string;
  author?: string;
  kind: FlamingoCategory;
  excerpt?: string;
}): Promise<ExplainPassageResponse> {
  return postJson<ExplainPassageResponse>("/api/flamingo/explain", params);
}

export async function synthesizeFlamingoLineAudio(params: {
  text: string;
  lang: "en" | "hi";
  voice?: string;
}): Promise<{ audioDataUrl: string }> {
  const data = await postJson<{ audioData?: string; mimeType?: string }>(
    "/api/flamingo/tts",
    params
  );
  if (typeof data?.audioData !== "string" || !data.audioData) {
    throw new Error("ऑडियो प्राप्त नहीं हुआ।");
  }
  const rawMime = (data.mimeType || "audio/wav").split(";")[0].trim().toLowerCase();
  const safeMime = /^audio\/(?:wav|x-wav|mpeg|mp3|ogg|webm|mp4|aac)$/.test(rawMime)
    ? rawMime === "audio/x-wav"
      ? "audio/wav"
      : rawMime
    : "audio/wav";
  return {
    audioDataUrl: `data:${safeMime};base64,${data.audioData}`,
  };
}
