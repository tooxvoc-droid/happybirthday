import Link from "next/link";
import Icon from "./Icon";
import { MusicButton } from "./Music";

const CHAPTERS = [
  { href: "/", name: "Sampul", next: "Lanjut: Tiup Lilin" },
  { href: "/tiup-lilin", name: "Tiup Lilin", next: "Lanjut: Harapan" },
  { href: "/harapan-catatan", name: "Harapan", next: "Lanjut: Pesan Rahasia" },
  { href: "/pesan-rahasia", name: "Pesan Rahasia" },
];

const TONES = {
  day: {
    page: "bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary",
    accent: "text-primary",
    line: "border-outline-variant/60",
    dot: "bg-outline-variant hover:bg-primary",
    dotActive: "bg-primary",
    back: "text-on-surface-variant hover:text-primary",
  },
  night: {
    page: "bg-inverse-surface text-inverse-on-surface selection:bg-inverse-primary selection:text-inverse-surface",
    accent: "text-inverse-primary",
    line: "border-outline/40",
    dot: "bg-outline/60 hover:bg-inverse-primary",
    dotActive: "bg-inverse-primary",
    back: "text-inverse-on-surface/80 hover:text-inverse-primary",
  },
};

/** Kerangka tiap bab: dekorasi latar, masthead, dan navigasi antar-bab. */
export default function ChapterShell({ chapter, tone = "day", children }) {
  const t = TONES[tone];
  const current = CHAPTERS[chapter - 1];
  const previous = CHAPTERS[chapter - 2];
  const next = CHAPTERS[chapter];

  return (
    <div data-tone={tone} className={t.page}>
      <div className="relative mx-auto flex min-h-dvh max-w-md flex-col overflow-x-hidden">
        {tone === "night" ? <Sparkles /> : <Petals />}

        <header
          className={`relative z-20 flex items-center justify-between border-b px-page-margin pt-gutter-lg pb-gutter-md ${t.line}`}
        >
          <span className={`font-headline text-body-lg italic ${t.accent}`}>
            Untuk Pacar Aku
          </span>
          <div className="flex items-center gap-gutter-xs">
            <nav
              aria-label={`Bab ${chapter} dari ${CHAPTERS.length}`}
              className="flex items-center gap-gutter-xs"
            >
              {CHAPTERS.map((item, i) =>
                item === current ? (
                  <span
                    key={item.href}
                    className={`h-1 w-4 rounded-full ${t.dotActive}`}
                  />
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={`Ke Bab ${i + 1}: ${item.name}`}
                    // before: memperluas area ketuk tanpa mengubah tampilan titik
                    className={`relative h-1 w-1.5 rounded-full transition-colors before:absolute before:-inset-x-0.5 before:-inset-y-4 ${t.dot}`}
                  />
                ),
              )}
              <span className={`ml-1 font-label text-label-sm ${t.accent}`}>
                0{chapter}/0{CHAPTERS.length}
              </span>
            </nav>
            <MusicButton className={t.accent} />
          </div>
        </header>

        {children}

        <footer
          className={`relative z-10 flex items-center justify-between border-t px-page-margin py-gutter-lg ${t.line}`}
        >
          {previous ? (
            <Link
              href={previous.href}
              className={`inline-flex items-center gap-gutter-xs font-label text-label-sm transition-colors ${t.back}`}
            >
              <Icon name="arrow_back" className="text-title-lg" />
              {previous.name}
            </Link>
          ) : (
            <span className="font-label text-label-sm text-on-surface-variant">
              BAB 01 — SAMPUL
            </span>
          )}

          {next ? (
            <Link
              href={next.href}
              className={`inline-flex items-center gap-gutter-xs font-label text-label-lg transition-opacity hover:opacity-80 ${t.accent}`}
            >
              {current.next}
              <Icon name="arrow_forward" className="text-title-lg" />
            </Link>
          ) : (
            <Link
              href="/"
              className={`inline-flex items-center gap-gutter-xs font-label text-label-sm transition-opacity hover:opacity-80 ${t.accent}`}
            >
              Ulangi Dari Awal
              <Icon name="replay" className="text-title-lg" />
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
}

function Backdrop({ children }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 mx-auto max-w-md overflow-hidden"
    >
      {children}
    </div>
  );
}

function Petals() {
  return (
    <Backdrop>
      <span className="absolute top-[28%] left-[12%] size-2.5 animate-petal rounded-full bg-primary-container/30 opacity-0" />
      <span className="absolute top-[46%] right-[16%] size-2 animate-petal rounded-full bg-secondary-container/40 opacity-0 [animation-delay:1.8s] [animation-duration:8s]" />
      <span className="absolute bottom-[22%] left-[24%] h-2 w-3 animate-petal rounded-full bg-primary-container/25 opacity-0 [animation-delay:3.2s] [animation-duration:7.2s]" />
    </Backdrop>
  );
}

function Sparkles() {
  return (
    <Backdrop>
      <span className="absolute top-[22%] left-[14%] size-1.5 animate-twinkle rounded-full bg-inverse-primary/60" />
      <span className="absolute top-[28%] right-[18%] size-2 animate-twinkle rounded-full bg-secondary-container/60 [animation-delay:1.1s] [animation-duration:4.1s]" />
      <span className="absolute bottom-[26%] left-[22%] size-1.5 animate-twinkle rounded-full bg-inverse-primary/50 [animation-delay:2s] [animation-duration:3.7s]" />
      <span className="absolute right-[14%] bottom-[32%] size-1.5 animate-twinkle rounded-full bg-secondary-container/50" />
    </Backdrop>
  );
}
