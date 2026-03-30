
export interface EventDetails {
  title: string;
  eventType: string;
  date: string;
  time: string;
  location: string;
  description: string;
  theme: string;
  qrUrl: string;
  fontFamily: string;
  bodyFontFamily: string;
  titleColor: string;
  detailColor: string;
  accentColor: string;
  titleSize: number;
  bodySize: number;
  vOffset: number;
  showQR: boolean;
  qrSize: number;
  bgOverlay: number;
}

export interface Guest {
  id: string;
  name: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  imageUrl?: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  prompt: string;
  staticImageUrl: string;
  previewColor: string;
  icon: string;
  pattern: 'stars' | 'borders' | 'gradient-lines' | 'solid' | 'confetti' | 'waves' | 'geometric' | 'image' | 'calendar-sunny';
  bgImageUrl?: string;
  baseBackgroundColor: string;
  baseAccentColor: string;
  defaultTitleColor: string;
  defaultDetailColor: string;
  defaultVOffset: number;
}

export interface GenerationConfig {
  aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
  style: string;
}
