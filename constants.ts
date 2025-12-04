import { PosterStyle } from "./types";

export const POSTER_STYLES: PosterStyle[] = [
  {
    id: 'fresh',
    name: 'Segar Berembun',
    description: 'Es, Embun Dingin, Fresh',
    icon: '❄️',
    promptModifier: 'Fresh, covered in water droplets, cold atmosphere, ice cubes, misty background, high freshness appeal'
  },
  {
    id: 'splash',
    name: 'Splash Action',
    description: 'Cipratan Dinamis, Enerjik',
    icon: '💦',
    promptModifier: 'Dynamic liquid splash, high energy, motion blur, dramatic lighting, suspended in air'
  },
  {
    id: 'levitation',
    name: 'Levitasi Bahan',
    description: 'Buah Melayang, Artistik',
    icon: '↕️',
    promptModifier: 'Anti-gravity, floating ingredients, artistic composition, balanced, clean background'
  },
  {
    id: 'creamy',
    name: 'Creamy & Foam',
    description: 'Lembut, Latte Art, Smooth',
    icon: '☕',
    promptModifier: 'Soft textures, creamy foam, warm lighting, cozy atmosphere, smooth gradients'
  },
  {
    id: 'neon',
    name: 'Neon Cyber',
    description: 'Futuristik, Glowing',
    icon: '⚡',
    promptModifier: 'Cyberpunk aesthetic, neon lights, dark background, glowing edges, futuristic vibes'
  },
  {
    id: 'minimal',
    name: 'Minimalis Elegan',
    description: 'Bersih, Mewah, Simple',
    icon: '✨',
    promptModifier: 'Minimalist, luxury aesthetic, clean solid background, soft shadows, high-end product photography'
  }
];
