"use client";

import { useState } from "react";
import Icon from "./Icon";
import useBurst from "./useBurst";

const WISHES = [
  "Semoga setiap pagi Natasya selalu dimulai dengan senyum, meski kita masih menyapa lewat layar.",
  "Semoga tahun ini akhirnya membawa hari di mana kita bisa bertemu langsung untuk pertama kalinya.",
  "Semoga semua mimpi kecil maupun besarmu satu per satu jadi nyata, dan aku bisa ikut merayakannya.",
  "Semoga sinyal, waktu, dan jarak nggak pernah bikin kita capek untuk saling jaga.",
  "Dan semoga saat kita akhirnya ketemu nanti, semua penantian ini terasa sepadan.",
];

export default function HarapanCatatan() {
  const [burst, burstLayer] = useBurst();
  const [draws, setDraws] = useState(0);
  const wish =
    draws === 0
      ? "Ketuk toples di samping untuk menarik satu doa manis hari ini."
      : WISHES[(draws - 1) % WISHES.length];

  function drawWish() {
    setDraws((n) => n + 1);
    burst(8, ["#B83B5E", "#FC9E82", "#FFB1C0"]);
  }

  return (
    <>
      {burstLayer}

      <main className="relative z-10 flex flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-lg">
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between border-b border-outline-variant/60 pb-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile">
              Toples Harapan
            </h1>
            <span className="font-label text-label-sm text-primary">
              {WISHES.length - (draws % WISHES.length)} DOA TERSIMPAN
            </span>
          </div>

          <div className="flex items-center gap-gutter-md rounded-md border border-outline-variant/50 bg-surface-container-low p-gutter-md shadow-xs">
            <button
              type="button"
              onClick={drawWish}
              aria-label="Ketuk toples untuk mengambil satu doa manis"
              className="group flex h-24 w-20 shrink-0 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-primary"
            >
              {/* key: memutar ulang animasi di setiap ketukan */}
              <Jar
                key={draws}
                className={`size-full transition-transform duration-state-change ease-state-change group-hover:scale-105 group-active:scale-95 ${draws > 0 ? "animate-jar-shake" : ""}`}
              />
            </button>

            <div className="flex flex-1 flex-col gap-gutter-sm">
              <div aria-live="polite">
                <p
                  key={draws}
                  className={`font-headline text-body-lg text-pretty italic ${draws > 0 ? "animate-note-pop" : ""}`}
                >
                  &quot;{wish}&quot;
                </p>
              </div>
              <button
                type="button"
                onClick={drawWish}
                className="inline-flex items-center gap-gutter-xs self-start rounded-full border border-outline-variant/60 bg-surface-container-lowest px-3 py-1 font-label text-label-sm text-primary transition-colors hover:bg-surface-container"
              >
                <Icon name="auto_awesome" className="text-body-md" />
                AMBIL SATU HARAPAN
              </button>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between border-b border-outline-variant/60 pb-gutter-xs">
            <h2 className="font-headline text-headline-md">Catatan Kecil</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              KETUK UNTUK BALIK
            </span>
          </div>

          <FlipNote
            number="01"
            title="Tentang suaramu..."
            icon="favorite"
            front="bg-surface-container-lowest border-outline-variant/70 hover:border-primary/40"
            badge="bg-surface-container-low"
            accent="text-primary"
            back="bg-primary text-on-primary"
          >
            Setiap kali dengar suara atau baca chat darimu, capekku seharian
            langsung hilang. Tetaplah jadi Natasya yang ceria ya!
          </FlipNote>

          <FlipNote
            number="02"
            title="Tentang hari kita bertemu..."
            icon="auto_awesome_fill"
            front="bg-surface-container-low border-outline-variant/60 hover:border-secondary/40"
            badge="bg-surface-container-lowest"
            accent="text-secondary"
            back="bg-secondary text-on-secondary"
          >
            Suatu hari nanti kita nggak perlu lagi nitip rindu lewat layar. Aku
            nggak sabar menunggu hari pertama kita ketemu langsung.
          </FlipNote>
        </section>
      </main>
    </>
  );
}

function FlipNote({ number, title, icon, front, badge, accent, back, children }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="w-full rounded-md text-left focus-visible:outline-2 focus-visible:outline-primary"
    >
      {flipped ? (
        <span
          className={`flex min-h-24 animate-note-pop items-center rounded-md p-gutter-lg text-body-md text-pretty shadow-xs ${back}`}
        >
          {children}
        </span>
      ) : (
        <span
          className={`flex min-h-24 items-center justify-between gap-gutter-md rounded-md border p-gutter-lg shadow-xs transition-colors ${front}`}
        >
          <span className="flex flex-col gap-1">
            <span className={`font-label text-label-sm ${accent}`}>
              CATATAN {number}
            </span>
            <span className="font-headline text-headline-md italic">
              {title}
            </span>
          </span>
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-full ${badge}`}
          >
            <Icon name={icon} className={`text-[24px] ${accent}`} />
          </span>
        </span>
      )}
    </button>
  );
}

function Jar({ className }) {
  return (
    <svg viewBox="0 0 88 104" className={className} aria-hidden="true">
      {/* Tutup */}
      <rect x="26" y="6" width="36" height="10" rx="4" fill="#982147" />
      <rect x="22" y="14" width="44" height="5" rx="2.5" fill="#B83B5E" />
      {/* Badan kaca */}
      <rect x="14" y="20" width="60" height="74" rx="18" fill="#FFFFFF" stroke="#DDBFC3" strokeWidth="2" />
      <path d="M22 30 L22 80" stroke="#FFE9EB" strokeWidth="3" strokeLinecap="round" />
      {/* Pita */}
      <path d="M18 22 Q44 28 70 22" fill="none" stroke="#B83B5E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44" cy="25" r="3.5" fill="#982147" />
      {/* Lipatan surat */}
      <rect x="24" y="58" width="18" height="12" rx="3" fill="#FFB1C0" transform="rotate(-14 33 64)" />
      <rect x="44" y="48" width="18" height="12" rx="3" fill="#FC9E82" transform="rotate(16 53 54)" />
      <rect x="30" y="72" width="22" height="12" rx="3" fill="#FFE3E6" transform="rotate(6 41 78)" />
      <circle cx="56" cy="74" r="5" fill="#B83B5E" opacity="0.85" />
      <circle cx="32" cy="46" r="3.5" fill="#FFB1C0" />
    </svg>
  );
}
