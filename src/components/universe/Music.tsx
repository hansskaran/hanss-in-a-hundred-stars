import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { music } from "@/content/media";

type MusicState = {
  playing: boolean;
  muted: boolean;
  volume: number;
  play: () => void;
  toggle: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
};

const MusicContext = createContext<MusicState | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}

/** One audio element for the whole site, so the song keeps playing between pages. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(music.startVolume);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  const play = useCallback(() => {
    void audioRef.current?.play().catch(() => undefined);
  }, []);
  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  }, []);
  const toggleMute = useCallback(() => setMuted((m) => !m), []);
  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    if (v > 0) setMuted(false);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.preload = "auto";
    void audio.play().catch(() => {
      // Browsers may block audible autoplay. Start on the visitor's first interaction.
      const start = () => {
        window.removeEventListener("pointerdown", start, true);
        window.removeEventListener("keydown", start, true);
        void audio.play().catch(() => undefined);
      };
      // Audible autoplay is blocked by many mobile browsers until the first tap.
      window.addEventListener("pointerdown", start, { once: true, capture: true });
      window.addEventListener("keydown", start, { once: true, capture: true });
    });
  }, []);

  const value = useMemo(
    () => ({ playing, muted, volume, play, toggle, toggleMute, setVolume }),
    [playing, muted, volume, play, toggle, toggleMute, setVolume],
  );

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={music.src}
        loop
        autoPlay
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </MusicContext.Provider>
  );
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-gold"
          style={{
            height: "100%",
            transform: active ? undefined : "scaleY(0.3)",
            animation: active ? `eq ${0.7 + i * 0.18}s ease-in-out ${i * 0.12}s infinite` : "none",
          }}
        />
      ))}
    </span>
  );
}

export function MusicControl() {
  const { playing, muted, volume, toggle, toggleMute, setVolume } = useMusic();
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Music controls"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-violet/60 text-gold transition-colors hover:bg-accent"
      >
        {playing ? <Equalizer active /> : <Music2 className="h-4 w-4" />}
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={12} className="w-64 rounded-2xl border-gold/25">
        <p className="font-display text-lg leading-tight text-ivory">{music.title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{playing ? "Now playing" : "Paused"}</p>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause music" : "Play music"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            aria-pressed={muted}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold"
          >
            {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <Slider
            aria-label="Volume"
            value={[Math.round(volume * 100)]}
            max={100}
            step={1}
            onValueChange={(v) => setVolume((v[0] ?? 0) / 100)}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
