export interface CounselRequest {
  story: string;
  mood: string;
  tone: string;
}

export interface CounselResponse {
  empathyHeader: string;
  letterTitle: string;
  letterBody: string;
  encouragementQuote: string;
  actionableHealingTips: string[];
  positivityBadge: string;
}

export interface SavedLetter {
  id: string;
  date: string;
  storySnippet: string;
  mood: string;
  tone: string;
  data: CounselResponse;
}

export interface MoodOption {
  id: string;
  emoji: string;
  label: string;
  color: string;
}

export interface ToneOption {
  id: string;
  label: string;
  description: string;
  iconName: string;
}
