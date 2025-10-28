import { create } from 'zustand';

interface ImageState {
  portraitImage: string | null;
  frameImage: string | null;
  setPortraitImage: (image: string | null) => void;
  setFrameImage: (image: string | null) => void;
  reset: () => void;
}

export const useImageStore = create<ImageState>((set) => ({
  portraitImage: null,
  frameImage: null,
  setPortraitImage: (image) => set({ portraitImage: image }),
  setFrameImage: (image) => set({ frameImage: image }),
  reset: () => set({ portraitImage: null, frameImage: null }),
}));
