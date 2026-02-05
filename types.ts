
export interface FormatOption {
  id: string;
  label: string;
  description: string;
  systemPrompt: string;
}

export interface LatexHistoryItem {
  id: string;
  timestamp: number;
  original: string;
  formatted: string;
}
