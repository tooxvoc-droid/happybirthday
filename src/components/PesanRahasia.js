"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { useMusic } from "./Music";
import useBurst from "./useBurst";

const LYRICS = [
  "Teman tidur lewat telepon, sampai kita ketiduran bersama...",
  "Suaramu di ujung sana selalu jadi rumah paling tenang...",
  "Gianyar ke Bojonegoro terasa dekat setiap malam kita bercerita...",
  "Satu lagu lagi sebelum kamu benar-benar terlelap...",
];

export default function PesanRahasia() {
  const [burst, burstLayer] = useBurst();
  const [opened, setOpened] = useState(false);

  function openLetter() {
    setOpened(true);
    burst(18, ["#982147", "#B83B5E", "#FC9E82", "#FFB1C0"]);
  }

  return (
    <>
      {burstLayer}

      <main className="relative z-10 flex flex-1 flex-col justify-between gap-gutter-md px-page-margin py-gutter-lg">
        <div className="flex flex-col gap-gutter-xs text-center">
          <p className="font-headline text-headline-md italic text-primary">
            Khusus Untukmu,
          </p>
          <h1 className="font-display text-display-lg-mobile">
            Pesan Rahasia Cinta
          </h1>
          <p className="text-body-md text-pretty text-on-surface-variant">
            {opened
              ? "Pesan rahasia terbuka khusus untukmu."
              : "Putar lagu pengantar tidur kita, lalu buka segel suratnya."}
          </p>
        </div>

        <LaguFavorit />

        <section className="relative overflow-hidden rounded-md border border-outline-variant/70 bg-surface-container-lowest shadow-md">
          {opened ? (
            <Letter onClose={() => setOpened(false)} />
          ) : (
            <SealedEnvelope onOpen={openLetter} />
          )}
        </section>

        <HugButton
          onHug={() => burst(16, ["#FFB1C0", "#B83B5E", "#FC9E82", "#FFE3E6"])}
        />
      </main>
    </>
  );
}

function LaguFavorit() {
  const { songPlaying, toggleSong, stopSong, loadSong } = useMusic();
  const [line, setLine] = useState(0);

  // Muat lagu saat halaman dibuka, hentikan saat pindah halaman
  useEffect(() => {
    loadSong();
    return stopSong;
  }, [loadSong, stopSong]);

  useEffect(() => {
    if (!songPlaying) return;
    const timer = setInterval(() => setLine((n) => n + 1), 4200);
    return () => clearInterval(timer);
  }, [songPlaying]);

  return (
    <section
      aria-label="Pemutar lagu favoritmu"
      className="flex items-center gap-gutter-md rounded-md border border-outline-variant/60 bg-surface-container-low p-gutter-md shadow-xs"
    >
      <Turntable playing={songPlaying} />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-gutter-xs">
          <span className="font-label text-label-sm text-primary">
            LAGU FAVORITMU
          </span>
          <span aria-hidden="true" className="inline-flex h-3 items-end gap-0.5">
            {["0.9s", "0.7s 0.2s", "1.1s 0.4s"].map((timing) => {
              const [animationDuration, animationDelay = "0s"] = timing.split(" ");
              return (
                <span
                  key={timing}
                  style={songPlaying ? { animationDuration, animationDelay } : undefined}
                  className={`h-full w-0.5 origin-bottom rounded-full bg-primary ${songPlaying ? "animate-eq" : "scale-y-35"}`}
                />
              );
            })}
          </span>
        </div>
        <p className="font-label text-label-lg">Paper Rings</p>
        <p className="mb-1 font-label text-label-sm text-on-surface-variant">
          Taylor Swift
        </p>
        <p className="min-h-[63px] font-headline text-body-md text-pretty italic text-on-surface-variant">
          &quot;{LYRICS[line % LYRICS.length]}&quot;
        </p>
      </div>

      <button
        type="button"
        onClick={toggleSong}
        aria-label={songPlaying ? "Jeda lagu favoritmu" : "Putar lagu favoritmu"}
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary shadow-xs transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
      >
        <Icon name={songPlaying ? "pause" : "play_arrow"} className="text-title-lg" />
      </button>
    </section>
  );
}

const NOTES = [
  { symbol: "♪", className: "left-0 text-primary" },
  { symbol: "♫", className: "left-1/2 text-secondary [animation-delay:0.9s]" },
  { symbol: "♥", className: "left-1/4 text-primary-container [animation-delay:1.8s]" },
];

function Turntable({ playing }) {
  return (
    <div aria-hidden="true" className="relative size-16 shrink-0">
      {playing && (
        <>
          <span className="absolute inset-0 animate-sound-ring rounded-full border-2 border-primary-container" />
          <span className="absolute inset-0 animate-sound-ring rounded-full border-2 border-primary-container [animation-delay:1.2s]" />
        </>
      )}

      {/* Dijeda, bukan dilepas, supaya piringan berhenti di posisi terakhirnya */}
      <svg
        viewBox="0 0 64 64"
        className={`relative size-full animate-vinyl ${playing ? "" : "[animation-play-state:paused]"}`}
      >
        <circle cx="32" cy="32" r="31" fill="#3A2D2F" />
        {[27, 23, 19].map((r) => (
          <circle key={r} cx="32" cy="32" r={r} fill="none" stroke="#574145" strokeWidth="1" />
        ))}
        {/* Kilau di alur piringan, membuat putarannya terlihat */}
        <g fill="none" stroke="#FFECEE" strokeLinecap="round" strokeWidth="1.5">
          <path d="M32 7 A25 25 0 0 1 51 16" opacity="0.55" />
          <path d="M32 57 A25 25 0 0 1 13 48" opacity="0.55" />
          <path d="M32 11 A21 21 0 0 1 45 15.5" opacity="0.3" />
          <path d="M32 53 A21 21 0 0 1 19 48.5" opacity="0.3" />
        </g>
        {/* Label */}
        <circle cx="32" cy="32" r="13" fill="#FFB1C0" />
        <path d="M19 32 A13 13 0 0 0 45 32 Z" fill="#FC9E82" />
        <path d="M32 29 c-1.6 -3 -5.6 -2.4 -5.6 -5.2 c0 -2.8 4 -3.4 5.6 -0.8 c1.6 -2.6 5.6 -2 5.6 0.8 c0 2.8 -4 2.2 -5.6 5.2 Z" fill="#982147" />
        <circle cx="32" cy="32" r="2" fill="#FFF8F7" />
      </svg>

      {/* Lengan: turun ke piringan saat diputar, menepi saat dijeda */}
      <svg
        viewBox="0 0 24 24"
        className={`absolute -top-1 -right-2 size-8 origin-[79%_21%] transition-transform duration-700 ease-in-out ${playing ? "" : "-rotate-45"}`}
      >
        <path d="M19 5 L11 16 L8 18" fill="none" stroke="#8A7174" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="19" cy="5" r="2.5" fill="#982147" />
      </svg>

      {playing &&
        NOTES.map((note) => (
          <span
            key={note.symbol}
            className={`absolute top-0 animate-music-note text-body-lg leading-none opacity-0 ${note.className}`}
          >
            {note.symbol}
          </span>
        ))}
    </div>
  );
}

function SealedEnvelope({ onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex h-56 w-full flex-col items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      <svg
        viewBox="0 0 340 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <polygon points="0,0 170,115 340,0" fill="#FFF0F1" />
        <polyline points="0,0 170,115 340,0" fill="none" stroke="#DDBFC3" strokeWidth="1.5" />
        <line x1="0" y1="220" x2="128" y2="86" stroke="#DDBFC3" strokeWidth="1" opacity="0.6" />
        <line x1="340" y1="220" x2="212" y2="86" stroke="#DDBFC3" strokeWidth="1" opacity="0.6" />
      </svg>

      <span className="relative z-10 mt-gutter-md flex flex-col items-center gap-gutter-sm">
        <span className="relative flex size-20 animate-soft-pulse items-center justify-center transition-transform duration-state-change ease-state-change group-hover:scale-105 group-active:scale-95">
          <svg viewBox="0 0 80 80" aria-hidden="true" className="size-full drop-shadow-md">
            <path d="M40 4 C47 4 51 8 57 9 C63 10 68 15 70 21 C72 27 76 32 76 39 C76 46 72 52 70 58 C68 64 62 69 56 71 C50 73 46 76 40 76 C34 76 29 72 23 70 C17 68 12 63 10 57 C8 51 4 46 4 40 C4 34 8 28 10 22 C12 16 17 11 23 9 C29 7 33 4 40 4 Z" fill="#982147" />
            <circle cx="40" cy="40" r="25" fill="none" stroke="#B83B5E" strokeWidth="1.5" />
          </svg>
          <Icon name="favorite" className="absolute text-headline-md text-on-primary" />
        </span>
        <span className="rounded-full border border-outline-variant/60 bg-surface/95 px-3 py-1 font-label text-label-sm tracking-widest text-primary shadow-xs">
          KETUK SEGEL LILIN
        </span>
      </span>
    </button>
  );
}

function Letter({ onClose }) {
  return (
    <div className="flex animate-note-pop flex-col gap-gutter-md p-gutter-lg text-center">
      <div className="flex flex-col gap-gutter-md rounded-sm border border-outline-variant/40 p-gutter-md">
        <p className="font-headline text-headline-md text-pretty italic text-primary">
          &quot;Dari semua kebetulan di dunia, mengenalmu meski dari jauh adalah
          hal terindah yang pernah terjadi.&quot;
        </p>
        <p className="text-body-md text-pretty text-on-surface-variant">
          Selamat ulang tahun di 25 Desember ini, sayang. Jarak cuma angka—aku
          sayang kamu, hari ini dan sampai kita bertemu nanti.
        </p>
        <span className="font-label text-label-sm text-secondary">
          — DARI BOJONEGORO, UNTUKMU DI GIANYAR
        </span>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="inline-flex items-center gap-gutter-xs self-center rounded-full bg-surface-container px-gutter-md py-1.5 font-label text-label-sm text-primary transition-transform duration-state-change ease-state-change active:scale-95"
      >
        <Icon name="visibility_off" className="text-body-md" />
        LIPAT SURAT KEMBALI
      </button>
    </div>
  );
}

function HugButton({ onHug }) {
  const [hugs, setHugs] = useState(0);
  const [justSent, setJustSent] = useState(false);
  const timer = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      setJustSent(false); // halaman bisa disimpan dan ditampilkan lagi nanti
    },
    [],
  );

  function hug() {
    setHugs((n) => n + 1);
    setJustSent(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustSent(false), 2200);
    onHug();
  }

  return (
    <button
      type="button"
      onClick={hug}
      className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-xl py-3.5 text-on-primary shadow-md transition-transform duration-state-change ease-state-change hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
    >
      <Icon name="favorite" className="text-title-lg" />
      <span className="font-label text-label-lg">
        {justSent ? `Peluk Terkirim! (${hugs})` : "Kirim Peluk Jarak Jauh"}
      </span>
    </button>
  );
}
