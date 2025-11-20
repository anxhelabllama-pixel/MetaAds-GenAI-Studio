// Models
export const TEXT_MODEL = 'gemini-2.5-flash'; // For prompt engineering and analysis
export const IMAGE_ANALYSIS_MODEL = 'gemini-2.5-flash'; // Capable of multimodal input
export const IMAGE_GENERATION_MODEL = 'imagen-4.0-generate-001'; // High fidelity image gen

// Defaults
export const DEFAULT_ASPECT_RATIO = '1:1';
export const DEFAULT_IMAGE_COUNT = 3; // Number of variations to generate

export const ASPECT_RATIOS = [
  { label: 'Quadrato (Feed) 1:1', value: '1:1' },
  { label: 'Verticale (Stories/Reels) 9:16', value: '9:16' },
  { label: 'Orizzontale (Link) 16:9', value: '16:9' },
];

export const STYLES = [
  { id: 'photorealistic', label: 'Fotorealistico', prompt: 'high quality, photorealistic, 4k, highly detailed' },
  { id: 'minimalist', label: 'Minimalista', prompt: 'minimalist design, clean lines, pastel colors, plenty of whitespace' },
  { id: 'cyberpunk', label: 'Tech / Neon', prompt: 'cyberpunk style, neon lighting, futuristic, high tech' },
  { id: 'lifestyle', label: 'Lifestyle', prompt: 'candid lifestyle photography, warm lighting, authentic emotions' },
  { id: 'studio', label: 'Studio Product', prompt: 'professional studio lighting, product photography, neutral background, sharp focus' },
];