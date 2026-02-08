
export interface CapturedImage {
  id: string;
  url: string;
  timestamp: number;
  mediaType: 'image' | 'video';
  analysis?: string;
  tips?: string[];
  metadata?: {
    iso: string;
    shutter: string;
    lens: string;
    mode: string;
  };
}

export enum CameraMode {
  PHOTO = 'PHOTO',
  VIDEO = 'VIDEO',
  NIGHT_STACK = 'NIGHT_STACK',
  HDR_FUSION = 'HDR_FUSION',
  AI_ANALYZE = 'AI_ANALYZE',
  AI_GENERATE = 'AI_GENERATE',
}

export enum FilterType {
  NONE = 'NONE',
  NEO_NOIR = 'NEO_NOIR',
  TEAL_ORANGE = 'TEAL_ORANGE',
  KODAK_GOLD = 'KODAK_GOLD',
  SOLARIS = 'SOLARIS',
  CYBERPUNK = 'CYBERPUNK'
}

export enum NeuralSkin {
  NATURAL = 'NATURAL',
  LIQUID_CHROME = 'LIQUID_CHROME',
  GRAPHITE_SKETCH = 'GRAPHITE_SKETCH',
  OIL_CANVAS = 'OIL_CANVAS',
  NEURAL_GLOW = 'NEURAL_GLOW'
}

export enum LensProfile {
  STANDARD = 'STANDARD',
  ANAMORPHIC_1_33 = 'ANAMORPHIC_1.33x',
  ANAMORPHIC_1_55 = 'ANAMORPHIC_1.55x',
  MACRO = 'MACRO',
  WIDE = 'WIDE'
}

export interface ProSettings {
  iso: number;
  shutterSpeed: string;
  whiteBalance: string;
  focusPeaking: boolean;
  zebraStripes: boolean;
  lut: string;
}
