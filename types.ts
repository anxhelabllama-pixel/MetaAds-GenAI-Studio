export enum InputMode {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  LINK = 'LINK'
}

export interface GenerationConfig {
  aspectRatio: string;
  style: string;
  variations: number; // How many prompt angles to create
}

export interface AdImage {
  id: string;
  url: string;
  prompt: string;
  aspectRatio: string;
  createdAt: Date;
}

export interface AnalysisResult {
  marketingAngles: string[]; // Different creative angles derived from input
  basePrompt: string;
}
