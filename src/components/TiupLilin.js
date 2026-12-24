"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import useBurst from "./useBurst";

// `top` = tinggi ujung sumbu; api dan asap digambar relatif terhadapnya
const CANDLES = [
  { id: 1, x: 87, top: 41, height: 34, color: "#FFE3E6", halo: 10, haloOpacity: 0.28, label: "Tiup lilin pertama" },
  { id: 2, x: 120, top: 33, height: 42, color: "#B83B5E", halo: 11, haloOpacity: 0.32, label: "Tiup lilin kedua" },
  { id: 3, x: 153, top: 41, height: 34, color: "#FFE3E6", halo: 10, haloOpacity: 0.28, label: "Tiup lilin ketiga" },
];

const STATUS = [
  "3 lilin masih menyala",
  "1 doa terucap · 2 lilin tersisa",
  "2 doa terucap · 1 lilin lagi",
  "Semua lilin padam · Doamu kusimpan ♡",
];

export default function TiupLilin() {
  const [burst, burstLayer] = useBurst();
  const [blown, setBlown] = useState([]);
  const blownRef = useRef([]); // selalu terbaru, juga di dalam setTimeout
  const timers = useRef([]);
  const allOut = blown.length === CANDLES.length;

  useEffect(() => {
    const pending = timers;
    return () => pending.current.forEach(clearTimeout);
  }, []);

  function update(next) {
    blownRef.current = next;
    setBlown(next);
  }

  function blow(id) {
    if (blownRef.current.includes(id)) return;
    update([...blownRef.current, id]);
    if (blownRef.current.length === CANDLES.length) {
      burst(28, ["#FFB1C0", "#FC9E82", "#FFE3E6", "#FFFFFF"]);
    }
  }

  function blowAll() {
    timers.current = CANDLES.map((c, i) => setTimeout(() => blow(c.id), i * 140));
  }

  return (
    <>
      {burstLayer}

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center gap-gutter-md px-page-margin py-gutter-lg text-center">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-headline text-headline-md italic text-inverse-primary">
            Pejamkan Matamu,
          </p>
          <h1 className="font-display text-display-lg-mobile">
            Tiup Lilin dari Jauh
          </h1>
          <p className="mx-auto max-w-xs text-body-md text-pretty text-inverse-on-surface/80">
            {allOut
              ? "Semua lilin sudah padam. Selamat ulang tahun, Natasya."
              : "Untuk sekarang kuenya lewat layar dulu ya. Ucapkan satu doa dalam hati, lalu ketuk apinya satu per satu."}
          </p>
        </div>

        <div className="inline-flex items-center gap-gutter-xs rounded-full border border-inverse-primary/30 bg-on-surface-variant/30 px-gutter-md py-1">
          <span className="size-2 rounded-full bg-secondary-container" />
          <span
            aria-live="polite"
            className="font-label text-label-sm text-inverse-primary"
          >
            {STATUS[blown.length]}
          </span>
        </div>

        <div className="relative flex h-64 w-72 items-center justify-center">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 size-52 rounded-full ${allOut ? "opacity-15" : "animate-glow"}`}
            style={{
              background:
                "radial-gradient(circle, rgba(252,158,130,0.42) 0%, rgba(184,59,94,0.16) 50%, rgba(58,45,47,0) 75%)",
            }}
          />
          <svg
            viewBox="0 0 240 220"
            role="group"
            aria-label="Kue ulang tahun stroberi krim dengan tiga lilin"
            className="relative z-10 size-full overflow-visible"
          >
            <Cake />
            {CANDLES.map((candle) => (
              <Candle
                key={candle.id}
                {...candle}
                out={blown.includes(candle.id)}
                onBlow={() => blow(candle.id)}
              />
            ))}
          </svg>
        </div>

        {allOut && (
          <div className="w-full animate-note-pop border-y border-inverse-primary/40 py-gutter-md">
            <p className="font-headline text-title-lg text-pretty italic text-inverse-primary">
              Semoga setiap doamu malam ini pelan-pelan dikabulkan—termasuk hari
              kita bertemu nanti.
            </p>
          </div>
        )}

        {allOut ? (
          <button
            type="button"
            onClick={() => update([])}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-inverse-primary/50 px-gutter-lg py-3 transition-transform duration-state-change ease-state-change active:scale-95"
          >
            <Icon name="local_fire_department" className="text-title-lg" />
            <span className="font-label text-label-lg">Nyalakan Lilin Lagi</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={blowAll}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-inverse-primary px-gutter-lg py-3 text-inverse-surface shadow-md transition-transform duration-state-change ease-state-change active:scale-95"
          >
            <Icon name="air" className="text-title-lg" />
            <span className="font-label text-label-lg">Tiup Semua Sekaligus</span>
          </button>
        )}
      </main>
    </>
  );
}

function Candle({ id, x, top, height, color, halo, haloOpacity, label, out, onBlow }) {
  function onKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onBlow();
    }
  }

  return (
    <g
      role="button"
      tabIndex={out ? -1 : 0}
      aria-label={label}
      aria-disabled={out}
      onClick={onBlow}
      onKeyDown={onKeyDown}
      className="outline-none focus-visible:outline-2 focus-visible:outline-inverse-primary"
    >
      {/* Area ketuk transparan, supaya api kecil tetap mudah disentuh di HP */}
      <rect x={x - 16} y={top - 28} width="32" height={height + 34} fill="transparent" />
      <rect x={x - 5} y={top + 6} width="10" height={height} rx="4" fill={color} />
      <line x1={x} y1={top} x2={x} y2={top + 6} stroke="#FFF8F7" strokeWidth="2" />
      {out ? (
        <circle cx={x} cy={top - 4} r="5" fill="#DDBFC3" className="svg-origin animate-smoke" />
      ) : (
        <g
          className="svg-origin animate-flame"
          style={{ animationDelay: `${(id - 1) * 0.25}s` }}
        >
          <circle cx={x} cy={top - 10} r={halo} fill="#FC9E82" opacity={haloOpacity} />
          <path d={`M${x} ${top - 24} c7 9 8 18 0 24 c-8 -6 -7 -15 0 -24 Z`} fill="#FC9E82" />
          <path d={`M${x} ${top - 15} c3 5 3 10 0 14 c-3 -4 -3 -9 0 -14 Z`} fill="#FFF8F7" />
        </g>
      )}
    </g>
  );
}

function Cake() {
  return (
    <g aria-hidden="true">
      {/* Dudukan */}
      <rect x="111" y="191" width="18" height="16" rx="3" fill="#8A7174" />
      <ellipse cx="120" cy="208" rx="44" ry="6" fill="#574145" />
      <ellipse cx="120" cy="190" rx="94" ry="11" fill="#574145" />
      <ellipse cx="120" cy="187" rx="86" ry="8" fill="#DDBFC3" />

      {/* Tingkat bawah, lelehan krim, dan mutiara krim */}
      <rect x="42" y="135" width="156" height="50" rx="16" fill="#FFB1C0" />
      <path d="M42 142 Q61 156 80 142 T120 142 T160 142 T198 142 L198 135 Q198 127 188 127 L52 127 Q42 127 42 135 Z" fill="#FFF8F7" />
      {[56, 74, 92, 110, 128, 146, 164, 182].map((cx, i) => (
        <circle key={cx} cx={cx} cy="182" r="4.5" fill={i % 2 ? "#FFE3E6" : "#FFF8F7"} />
      ))}

      {/* Tingkat atas dan frosting */}
      <rect x="64" y="89" width="112" height="42" rx="14" fill="#FC9E82" />
      <path d="M64 97 Q80 109 96 97 T128 97 T160 97 T176 97 L176 89 Q176 81 166 81 L74 81 Q64 81 64 89 Z" fill="#FFFFFF" />

      {/* Stroberi dan taburan */}
      <circle cx="75" cy="81" r="5" fill="#B83B5E" />
      <circle cx="165" cy="81" r="5" fill="#B83B5E" />
      <circle cx="82" cy="162" r="4" fill="#982147" />
      <circle cx="120" cy="164" r="4" fill="#982147" />
      <circle cx="158" cy="162" r="4" fill="#982147" />
      <rect x="96" y="111" width="8" height="3" rx="1.5" fill="#FFE3E6" transform="rotate(-15 100 112)" />
      <rect x="132" y="113" width="8" height="3" rx="1.5" fill="#982147" transform="rotate(18 136 114)" />
    </g>
  );
}
