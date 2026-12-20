import { categories, futureDomainList, getCategory } from "@/data/categories";
import { getVolume } from "@/data/volumes";
import { CategoryView, FutureView } from "./view";

export function generateStaticParams() {
  return [...categories.map((c) => ({ id: c.id })), { id: "future" }];
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (id === "future") {
    return <FutureView domains={futureDomainList} />;
  }

  const category = getCategory(id);
  if (!category) {
    return (
      <main className="px-5 py-12">
        <h1 className="font-serif text-[26px]">No such domain.</h1>
        <p className="mt-3 text-[15px] text-muted">This domain is not in the shelf.</p>
      </main>
    );
  }

  // category.volumeId stores the volume number; volume ids are "v1".."v40".
  const volume = category.volumeId ? getVolume(`v${category.volumeId}`) : undefined;

  return (
    <CategoryView
      category={category}
      volume={volume ? { id: volume.id, number: volume.number, title: volume.title } : undefined}
    />
  );
}
