export enum PosterMode {
  GENERATE = 'GENERATE',
  EDIT = 'EDIT'
}

export interface PosterStyle {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji or simple representative char
  promptModifier: string;
}

export interface GeneratedResult {
  imageUrl: string;
  promptUsed: string;
}
