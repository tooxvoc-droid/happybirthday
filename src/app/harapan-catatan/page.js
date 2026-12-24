import ChapterShell from "@/components/ChapterShell";
import HarapanCatatan from "@/components/HarapanCatatan";

export const metadata = { title: "Harapan & Catatan" };

export default function HarapanCatatanPage() {
  return (
    <ChapterShell chapter={3}>
      <HarapanCatatan />
    </ChapterShell>
  );
}
