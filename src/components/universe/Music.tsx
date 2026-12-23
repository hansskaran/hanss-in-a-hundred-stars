import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { music } from "@/content/media";

type MusicController = { play: () => void };
const MusicContext = createContext<MusicController>({ play: () => undefined });

/** One hidden audio element for the whole site, so the song continues between pages. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = music.startVolume;
    void audio.play().catch(() => undefined);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = music.startVolume;
    audio.preload = "auto";

    // Try immediately; mobile browsers may block audible autoplay until a tap.
    void audio.play().catch(() => undefined);
  }, []);

  return (
    <MusicContext.Provider value={{ play }}>
      {children}
      <audio ref={audioRef} src={music.src} loop autoPlay preload="auto" />
    </MusicContext.Provider>
  );
}

/** Call play() directly from a user gesture when browser autoplay was blocked. */
export function useMusic() {
  return useContext(MusicContext);
}
