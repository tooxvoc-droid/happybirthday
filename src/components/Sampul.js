"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import natasya from "@/assets/natasya.jpg";
import Icon from "./Icon";
import useBurst from "./useBurst";

const CAPTIONS = [
  "Semoga hari ini sehangat senyummu, meski kita masih terpisah jarak.",
  "Jauh di Gianyar, tapi selalu paling dekat di setiap doaku.",
  "Sampai hari pertemuan pertama kita tiba, jaga dirimu baik-baik ya.",
];

const HEARTS = ["♥"];

export default function Sampul() {
  const [burst, burstLayer] = useBurst(HEARTS);
  const [photoTaps, setPhotoTaps] = useState(0);
  const [rindu, setRindu] = useState(0);
  const [letterOpened, setLetterOpened] = useState(false);
  const letterRef = useRef(null);

  function tapPhoto() {
    setPhotoTaps((n) => n + 1);
    burst(14, ["#B83B5E", "#FC9E82", "#FFB1C0", "#982147"]);
  }

  function sendRindu() {
    setRindu((n) => n + 1);
    burst(12, ["#982147", "#B83B5E", "#FFB1C0"]);
  }

  function openLetter() {
    setLetterOpened(true);
    letterRef.current.showModal();
    burst(14, ["#982147", "#B83B5E", "#FC9E82", "#FFB1C0"]);
  }

  const closeLetter = () => letterRef.current.close();

  return (
    <>
      {burstLayer}

      <main className="relative z-10 flex flex-1 flex-col gap-gutter-lg px-page-margin py-gutter-lg">
        <section className="flex animate-fade-up flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs text-center">
            <p className="font-headline text-headline-md italic text-primary">
              Selamat Ulang Tahun,
            </p>
            <p className="font-label text-label-sm tracking-widest text-on-surface-variant">
              DARI JAUH, UNTUK KAMU
            </p>
          </div>

          <div className="group relative h-72 w-full overflow-hidden rounded-t-full rounded-b-md shadow-md transition-transform duration-state-change ease-state-change has-[button:active]:scale-[0.98] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-primary">
            <Image
              src={natasya}
              alt="Potret Natasya Wulandari"
              fill
              preload
              placeholder="blur"
              sizes="(max-width: 448px) 100vw, 408px"
              className="object-cover object-center transition-transform duration-card-flip ease-card-flip group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/90 via-inverse-surface/20 to-transparent" />
            <div className="absolute top-gutter-md left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-outline-variant/60 bg-surface/90 px-3 py-1 whitespace-nowrap shadow-xs backdrop-blur-xs">
              <Icon
                name="favorite"
                className="animate-soft-pulse text-body-md text-primary"
              />
              <span className="font-label text-label-sm text-primary">
                {photoTaps === 0 ? "Ketuk foto" : "Tersimpan ♡"}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-gutter-xs p-gutter-lg">
              <h1 className="font-display text-display-lg-mobile text-inverse-on-surface">
                Natasya Wulandari
              </h1>
              <p
                aria-live="polite"
                className="text-body-md text-inverse-on-surface/90"
              >
                {CAPTIONS[photoTaps % CAPTIONS.length]}
              </p>
            </div>
            <button
              type="button"
              onClick={tapPhoto}
              aria-label="Ketuk foto Natasya untuk melihat pesan manis"
              className="absolute inset-0 outline-none"
            />
          </div>
        </section>

        <button
          type="button"
          onClick={sendRindu}
          className="flex w-full animate-fade-up flex-col gap-gutter-xs rounded-md border border-outline-variant/60 bg-surface-container-low px-gutter-md py-gutter-md text-left transition duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary active:scale-[0.98]"
        >
          <span className="flex w-full items-center justify-between gap-gutter-sm">
            <Place city="Gianyar" region="Bali" />
            <span className="relative flex flex-1 flex-col items-center gap-1 px-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                ~410 KM
              </span>
              <span className="relative flex h-6 w-full items-center justify-center">
                <svg
                  viewBox="0 0 120 24"
                  className="size-full overflow-visible"
                  aria-hidden="true"
                >
                  <path d="M4 16 Q60 2 116 16" fill="none" stroke="#DDBFC3" strokeWidth="1.5" />
                  <path d="M4 16 Q60 2 116 16" fill="none" stroke="#B83B5E" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />
                  <circle cx="4" cy="16" r="3.5" fill="#982147" />
                  <circle cx="116" cy="16" r="3.5" fill="#982147" />
                </svg>
                <Icon
                  name="favorite"
                  className="absolute animate-cross-heart text-body-md text-primary"
                />
              </span>
            </span>
            <Place city="Bojonegoro" region="Jawa Timur" className="text-right" />
          </span>
          <span className="flex w-full items-center justify-center border-t border-outline-variant/40 pt-1">
            <span
              aria-live="polite"
              className="font-label text-label-sm text-primary"
            >
              {rindu === 0
                ? "Ketuk untuk kirim rindu ke Gianyar"
                : `Rindu meluncur ke Gianyar! (${rindu})`}
            </span>
          </span>
        </button>

        <section className="flex animate-fade-up flex-col gap-gutter-md">
          <blockquote className="flex flex-col gap-gutter-xs border-l-2 border-primary pl-gutter-md">
            <p className="font-headline text-title-lg text-pretty italic">
              &quot;Walau kita masih dipisahkan jarak dan layar, kehadiranmu
              selalu jadi bagian paling hangat di setiap hariku.&quot;
            </p>
            <span className="font-label text-label-sm text-on-surface-variant">
              — SEPUCUK SURAT UNTUKMU
            </span>
          </blockquote>

          <button
            type="button"
            onClick={openLetter}
            className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 text-on-primary shadow-xs transition-transform duration-state-change ease-state-change hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
          >
            <Icon
              name={letterOpened ? "drafts" : "mail"}
              className="animate-soft-pulse text-title-lg"
            />
            <span className="font-label text-label-lg">Baca Surat Lengkap</span>
          </button>
        </section>
      </main>

      <dialog
        ref={letterRef}
        aria-labelledby="judul-surat"
        className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg text-on-surface shadow-xl backdrop:bg-inverse-surface/60"
      >
        <header className="mb-gutter-md flex items-start justify-between gap-gutter-md border-b border-outline-variant/60 pb-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-sm text-secondary">
              25 DESEMBER 2026
            </p>
            <h2
              id="judul-surat"
              className="font-headline text-headline-md italic"
            >
              Untuk Pacar Aku
            </h2>
          </div>
          <button
            type="button"
            onClick={closeLetter}
            aria-label="Tutup surat"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-container-low"
          >
            <Icon name="close" className="text-title-lg" />
          </button>
        </header>

        <div className="mb-gutter-lg flex flex-col gap-gutter-md">
          <p className="text-body-lg text-pretty">
            Selamat ulang tahun, Natasya! Meski kita belum sempat bertemu
            langsung, terima kasih sudah selalu ada di balik layar—menemani
            cerita, tawa, dan hari-hariku.
          </p>
          <p className="text-body-md text-pretty text-on-surface-variant">
            Semoga di tahun yang baru ini segala langkahmu dimudahkan, hatimu
            selalu tenang, dan semoga jarak ini segera menemukan hari pertemuan
            pertama kita.
          </p>
        </div>

        <footer className="flex items-center justify-end">
          <button
            type="button"
            onClick={closeLetter}
            className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary"
          >
            Simpan di Hati
          </button>
        </footer>
      </dialog>
    </>
  );
}

function Place({ city, region, className = "" }) {
  return (
    <span className={`flex flex-col ${className}`}>
      <span className="font-label text-label-lg text-on-surface">{city}</span>
      <span className="font-label text-label-sm text-on-surface-variant">
        {region}
      </span>
    </span>
  );
}
