/**
 * Music and the four original ASCII artworks.
 * To change the song: upload a new audio file and point `music.src` at it.
 */
import melody from "@/assets/audio/birthday-melody.mp3.asset.json";
import ascii1 from "@/assets/ascii/ascii-1.json.asset.json";
import ascii2 from "@/assets/ascii/ascii-2.json.asset.json";
import ascii3 from "@/assets/ascii/ascii-3.json.asset.json";
import hanshika from "@/assets/ascii/hanshika-animation.json.asset.json";

export const music = {
  src: melody.url,
  title: "A soft birthday melody",
  startVolume: 0.55,
};

/** The untouched frame data taken from the original HTML files. */
export const asciiArt = {
  first: { src: ascii1.url, label: "ASCII portrait of Hanshika at night, drawn with the letters of her name" },
  second: { src: ascii2.url, label: "ASCII portrait of Hanshika smiling, drawn with the letters of her name" },
  third: { src: ascii3.url, label: "ASCII portrait of Hanshika in glasses, drawn with the letters of her name" },
  finale: { src: hanshika.url, label: "Animated ASCII film of Hanshika, drawn with the letters of her name" },
};
