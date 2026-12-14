import { volumes } from "@/data/volumes";
import { VolumeView } from "./view";

export function generateStaticParams() {
  return volumes.map((v) => ({ id: v.id }));
}

export default async function VolumePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const volume = volumes.find((v) => v.id === id);

  if (!volume) {
    return (
      <main className="px-5 py-12">
        <h1 className="font-serif text-[26px]">No such volume.</h1>
        <p className="mt-3 text-[15px] text-muted">The shelf holds volumes 1 to 40.</p>
      </main>
    );
  }

  return <VolumeView volume={volume} />;
}
