/**
 * Site photographs served from the repository's public root.
 * The five supplied photos are kept as original WebP files.
 */
export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  position: string;
  ratio: number;
  fit?: "contain";
};

export const photos = {
  nightSparkle: {
    id: "night-sparkle",
    src: "/36665.webp",
    alt: "Hanss in a burgundy outfit with city lights behind her",
    caption: "A little night-time sparkle ✨",
    position: "50% 38%",
    ratio: 720 / 1280,
  },
  nightLights: {
    id: "night-lights",
    src: "/36666.webp",
    alt: "Hanss in a burgundy outfit with the night skyline behind her",
    caption: "City lights and an easy smile 🌙",
    position: "35% 28%",
    ratio: 720 / 1280,
  },
  timeless: {
    id: "timeless",
    src: "/36665.webp",
    alt: "A portrait of Hanss in a burgundy outfit",
    caption: "A timeless little moment 🤍",
    position: "55% 36%",
    ratio: 720 / 1280,
  },
  sweetJoys: {
    id: "sweet-joys",
    src: "/36693.webp",
    alt: "Two keepsake necklaces on dark fabric",
    caption: "Little keepsakes and the memories they hold ✨",
    position: "50% 50%",
    ratio: 1113 / 1413,
  },
  pink: {
    id: "pink",
    src: "/36666.webp",
    alt: "Hanss in a burgundy outfit at night",
    caption: "A lovely little memory 💗",
    position: "50% 8%",
    ratio: 720 / 1280,
  },
  glasses: {
    id: "glasses",
    src: "/36667.webp",
    alt: "Hanss wearing glasses",
    caption: "A quiet, thoughtful pause 🦋",
    position: "50% 36%",
    ratio: 899 / 1599,
  },
  class8Letter: {
    id: "class8-letter",
    src: "/36696.webp",
    alt: "The handwritten birthday letter",
    caption: "Your handwritten birthday letter 💌",
    position: "50% 50%",
    ratio: 1150 / 1600,
    fit: "contain",
  },
  lockets: {
    id: "lockets",
    src: "/36693.webp",
    alt: "Two keepsake necklaces on dark fabric",
    caption: "The lockets and the memories they hold ❤️",
    position: "50% 62%",
    ratio: 1113 / 1413,
  },
} satisfies Record<string, Photo>;

/** Gallery order follows the five distinct original photos supplied. */
export const galleryPhotos: Photo[] = [
  photos.nightSparkle,
  photos.nightLights,
  photos.glasses,
  photos.class8Letter,
  photos.lockets,
];
