import { Instrument_Sans, Playfair_Display } from "next/font/google";
import { MusicProvider } from "@/components/Music";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "25 Desember — Untuk Pacar Aku",
    template: "%s — Natasya Wulandari",
  },
  description: "Selamat ulang tahun, Natasya. Dari jauh, untuk kamu.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${instrument.variable} antialiased`}
    >
      <body className="font-body text-on-surface">
        <MusicProvider>{children}</MusicProvider>
      </body>
    </html>
  );
}
