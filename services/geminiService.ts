import { GoogleGenAI, Type } from "@google/genai";
import { 
  TEXT_MODEL, 
  IMAGE_GENERATION_MODEL, 
  IMAGE_ANALYSIS_MODEL 
} from "../constants";

// Initialize API Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Helper to wait for a specified duration
 */
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Converts a File object to a Base64 string.
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1]; 
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Analyzes the input (Text, Image, or Link) and generates 
 * creative marketing prompts (text) for the image generator.
 * Supports bulk inputs for Images and Links.
 */
export const generateCreativePrompts = async (
  input: string | string[], 
  mode: 'TEXT' | 'IMAGE' | 'LINK', 
  base64Images: string[],
  count: number,
  additionalContext: string = ""
): Promise<string[]> => {

  let systemInstruction = `
    Sei un direttore creativo esperto in Meta Ads (Facebook & Instagram). 
    Il tuo compito è analizzare l'input dell'utente e generare ${count} prompt DISTINTI e DETTAGLIATI per un generatore di immagini AI.
    Ogni prompt deve rappresentare un angolo di marketing diverso (es. "Problema/Soluzione", "Aspirazionale", "Social Proof", "Minimalista").
    
    IMPORTANTE:
    - Restituisci SOLO i prompt in inglese (migliore per i modelli immagine).
    - I prompt devono includere dettagli su illuminazione, composizione, soggetto e stile.
    - Non includere testo nell'immagine (l'AI fa fatica col testo).
  `;

  // Append additional context instruction if present
  const contextInstruction = additionalContext 
    ? `\n\nNOTE IMPORTANTI UTENTE (Target, Contesto, Stile specifico): "${additionalContext}". Assicurati che i prompt generati rispettino rigorosamente queste indicazioni.`
    : "";

  let contents: any = [];
  let tools: any[] = [];

  if (mode === 'LINK') {
    // Input is string[] (list of URLs)
    const links = Array.isArray(input) ? input : [input];
    const linksStr = links.join(', ');
    
    // Use Google Search Grounding to understand the website(s)
    contents = [{ text: `Analizza i seguenti siti web e crea concetti pubblicitari visivi coerenti per essi: ${linksStr}.${contextInstruction}` }];
    tools = [{ googleSearch: {} }];
    
  } else if (mode === 'IMAGE' && base64Images.length > 0) {
    // Multimodal analysis with multiple images
    const imageParts = base64Images.map(b64 => ({
      inlineData: {
        mimeType: 'image/jpeg', // Logic handles generic base64 usually, sticking to standard mime
        data: b64
      }
    }));

    contents = [
      ...imageParts,
      { text: `Analizza queste ${base64Images.length} immagini. Sono asset del brand. Crea ${count} nuovi concetti visivi per pubblicità che mantengano l'identità del brand (colori, stile) ma siano freschi e diversi.${contextInstruction}` }
    ];
  } else {
    // Text mode
    contents = [{ text: `Crea concetti visivi per una pubblicità basata su questa descrizione: ${input}.${contextInstruction}` }];
  }

  // We demand a JSON array of strings
  const response = await ai.models.generateContent({
    model: TEXT_MODEL,
    contents: contents,
    config: {
      systemInstruction: systemInstruction,
      tools: tools,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Array of image generation prompts in English"
      }
    }
  });

  const jsonText = response.text;
  if (!jsonText) return [`High quality advertisement image based on input`];

  try {
    return JSON.parse(jsonText) as string[];
  } catch (e) {
    console.error("Failed to parse prompts", e);
    return [`High quality advertisement image based on provided inputs`];
  }
};

/**
 * Generates an image using Imagen 3 based on a text prompt.
 * Includes retry logic for 429 errors.
 */
export const generateImageFromPrompt = async (
  prompt: string, 
  aspectRatio: string,
  styleSuffix: string,
  retries = 3
): Promise<string> => {
  
  const fullPrompt = `${prompt}. ${styleSuffix}. High quality, advertisement standard.`;

  try {
    const response = await ai.models.generateImages({
      model: IMAGE_GENERATION_MODEL,
      prompt: fullPrompt,
      config: {
        numberOfImages: 1, // We generate 1 image per creative angle
        aspectRatio: aspectRatio as any, // Cast to ensure type match if needed
        outputMimeType: 'image/jpeg'
      }
    });

    const imageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!imageBytes) throw new Error("No image generated");

    return `data:image/jpeg;base64,${imageBytes}`;
  } catch (error: any) {
    // Basic Retry Logic for 429 (Rate Limit)
    if (retries > 0 && (error.status === 429 || error.message?.includes('429') || error.message?.includes('Quota'))) {
      console.warn(`Rate limit hit for prompt. Retrying... (${retries} left)`);
      await wait(2000 * (4 - retries)); // Wait 2s, then 4s, then 6s
      return generateImageFromPrompt(prompt, aspectRatio, styleSuffix, retries - 1);
    }
    
    console.error("Image generation error:", error);
    throw error;
  }
};