"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Icon from "./Icon";

// Volume 0 sampai 1 (iPhone mengabaikan ini dan memakai volume HP)
const BACKSOUND = { src: "/audio/happy-birthday.m4a", volume: 0.5 };
const FAVORITE_SONG = { src: "/audio/lagu-favorit.m4a", volume: 0.6 };

const MusicContext = createContext(null);

/**
 * - `playing`: ada musik yang berbunyi (backsound atau lagu favorit)
 * - `toggle()`: matikan / nyalakan musik
 * - `songPlaying`, `toggleSong()`, `stopSong()`, `loadSong()`: lagu favorit
 */
export const useMusic = () => useContext(MusicContext);

/**
 * Semua musik situs. Dipasang di root layout supaya backsound tidak terputus
 * saat pindah bab. Hanya satu yang berbunyi: backsound mengalah selama lagu
 * favorit diputar, lalu lanjut lagi setelahnya.
 *
 * Browser umumnya memblokir suara sebelum pengunjung menyentuh halaman. Jadi:
 * coba putar langsung, dan kalau diblokir, mulai di ketukan pertama.
 */
export function MusicProvider({ children }) {
  const backsoundRef = useRef(null);
  const songRef = useRef(null);
  const mutedByUser = useRef(false);
  const [backsoundPlaying, setBacksoundPlaying] = useState(false);
  const [songPlaying, setSongPlaying] = useState(false);
  const playing = backsoundPlaying || songPlaying;

  const playBacksound = useCallback(() => {
    if (!mutedByUser.current) start(backsoundRef.current);
  }, []);

  useEffect(() => {
    const backsound = backsoundRef.current;
    const song = songRef.current;
    backsound.volume = BACKSOUND.volume;
    song.volume = FAVORITE_SONG.volume;
    playBacksound();

    function onTap() {
      if (backsound.paused && song.paused) playBacksound();
    }

    // Diam saat tab disembunyikan atau HP dikunci, lanjut saat dibuka lagi
    let interrupted = null;
    function onVisibilityChange() {
      if (document.hidden) {
        interrupted = [song, backsound].find((audio) => !audio.paused);
        interrupted?.pause();
      } else if (interrupted) {
        start(interrupted);
        interrupted = null;
      }
    }

    document.addEventListener("click", onTap);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("click", onTap);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [playBacksound]);

  const toggle = useCallback(() => {
    const active = [songRef.current, backsoundRef.current].filter(
      (audio) => !audio.paused,
    );
    mutedByUser.current = active.length > 0;
    active.forEach((audio) => audio.pause());
    playBacksound();
  }, [playBacksound]);

  const loadSong = useCallback(() => {
    songRef.current.preload = "auto";
  }, []);

  const stopSong = useCallback(() => {
    if (songRef.current.paused) return;
    songRef.current.pause();
    playBacksound();
  }, [playBacksound]);

  const toggleSong = useCallback(() => {
    if (!songRef.current.paused) {
      stopSong();
      return;
    }
    backsoundRef.current.pause();
    start(songRef.current);
  }, [stopSong]);

  return (
    <MusicContext
      value={{ playing, toggle, songPlaying, toggleSong, stopSong, loadSong }}
    >
      {children}
      <audio
        ref={backsoundRef}
        src={BACKSOUND.src}
        loop
        preload="auto"
        onPlay={() => setBacksoundPlaying(true)}
        onPause={() => setBacksoundPlaying(false)}
      />
      <audio
        ref={songRef}
        src={FAVORITE_SONG.src}
        preload="none"
        onPlay={() => setSongPlaying(true)}
        onPause={() => setSongPlaying(false)}
        onEnded={playBacksound}
      />
    </MusicContext>
  );
}

function start(audio) {
  // Ditolak = suara masih diblokir browser; ketukan berikutnya mencoba lagi
  audio.play().catch(() => {});
}

export function MusicButton({ className = "" }) {
  const { playing, toggle } = useMusic();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Matikan musik" : "Nyalakan musik"}
      className={`relative ml-1 flex rounded-full before:absolute before:-inset-3 focus-visible:outline-2 focus-visible:outline-current ${className}`}
    >
      <Icon
        name={playing ? "volume_up" : "volume_off"}
        className="text-title-lg"
      />
    </button>
  );
}
