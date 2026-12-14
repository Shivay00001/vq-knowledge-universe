import { volumes } from "@/data/volumes";
import { RunView } from "./view";

export function generateStaticParams() {
  return volumes.flatMap((v) => v.chapters.map((_, i) => ({ volumeId: v.id, chapterIndex: String(i + 1) })));
}

export default async function RunPage({
  params,
}: {
  params: Promise<{ volumeId: string; chapterIndex: string }>;
}) {
  const { volumeId, chapterIndex } = await params;
  const volume = volumes.find((v) => v.id === volumeId);
  const chapter = Number(chapterIndex);

  if (!volume || !Number.isInteger(chapter) || chapter < 1 || chapter > volume.chapters.length) {
    return (
      <main className="px-5 py-12">
        <h1 className="font-serif text-[26px]">No such chapter.</h1>
        <p className="mt-3 text-[15px] text-muted">Check the volume and chapter number.</p>
      </main>
    );
  }

  return <RunView volume={volume} chapter={chapter} />;
}
