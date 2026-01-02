
import { GoogleGenAI, Type } from "@google/genai";
import { SiteContent } from "../types";

function extractResponseText(response: any): string | undefined {
  if (!response) return undefined;
  if (typeof response === "string") return response;
  if (typeof response.text === "string") return response.text;
  // Common shapes from various SDK responses
  if (response.output && Array.isArray(response.output)) {
    const first = response.output[0];
    if (first && Array.isArray(first.content) && typeof first.content[0]?.text === "string") {
      return first.content[0].text;
    }
    if (typeof first?.text === "string") return first.text;
  }
  if (typeof response.output_text === "string") return response.output_text;
  return undefined;
}

function looksLikeSiteContent(obj: any): obj is SiteContent {
  return (
    obj &&
    typeof obj === "object" &&
    typeof obj.nav === "object" &&
    typeof obj.hero === "object" &&
    typeof obj.about === "object"
  );
}

export const translateContent = async (
  targetLanguage: string,
  baseContent: SiteContent
): Promise<SiteContent> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not set — skipping translation and returning base content.");
    return baseContent;
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Translate the following website JSON into ${targetLanguage}.
Rules:
- Translate every user-visible string value in the JSON.
- Do NOT modify keys, numeric ids, the 'icon' values, or the exact 'contactEmail' string.
- Return ONLY valid JSON that matches the original structure.

Content:
${JSON.stringify(baseContent)}`;

  try {
    const response: any = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT
        }
      }
    });

    // If SDK already returned the parsed object, use it directly.
    if (looksLikeSiteContent(response)) return response;

    const raw = extractResponseText(response);
    if (!raw) {
      console.error("Translation Error: empty response from model");
      return baseContent;
    }

    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("Translation Error: failed to parse JSON from model response", err);
      return baseContent;
    }

    if (!looksLikeSiteContent(parsed)) {
      console.error("Translation Error: parsed response does not match expected SiteContent shape");
      return baseContent;
    }

    return parsed as SiteContent;
  } catch (error) {
    console.error("Translation Error:", error);
    return baseContent;
  }
};
