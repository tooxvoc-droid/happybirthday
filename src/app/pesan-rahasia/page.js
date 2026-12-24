import ChapterShell from "@/components/ChapterShell";
import PesanRahasia from "@/components/PesanRahasia";

export const metadata = { title: "Pesan Rahasia Cinta" };

export default function PesanRahasiaPage() {
  return (
    <ChapterShell chapter={4}>
      <PesanRahasia />
    </ChapterShell>
  );
}
