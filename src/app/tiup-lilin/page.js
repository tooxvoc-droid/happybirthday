import ChapterShell from "@/components/ChapterShell";
import TiupLilin from "@/components/TiupLilin";

export const metadata = { title: "Tiup Lilin" };

export default function TiupLilinPage() {
  return (
    <ChapterShell chapter={2} tone="night">
      <TiupLilin />
    </ChapterShell>
  );
}
