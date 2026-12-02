import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["All", "Site Work", "Team", "Equipment", "Before", "During", "After"];

export async function generateMetadata() {
  return {
    title: "Gallery | WESTTRON Engineering",
    description: "Photo gallery of WESTTRON's engineering projects, team, and equipment across Nigeria.",
  };
}

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const filter = category && category !== "All" ? category : undefined;

  const images = await prisma.galleryImage.findMany({
    where: { published: true, ...(filter ? { category: filter } : {}) },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center gap-1 text-primary text-sm font-medium mb-6 hover:underline">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark mb-2">Photo Gallery</h1>
        <p className="text-gray-600">A visual journey through our engineering projects, team, and equipment across Nigeria.</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const isActive = (filter && filter === cat) || (!filter && cat === "All");
          return (
            <Link
              key={cat}
              href={cat === "All" ? "/gallery" : `/gallery?category=${encodeURIComponent(cat)}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Masonry-style Grid */}
      {images.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img) => (
            <div key={img.id} className="break-inside-avoid bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group">
              <div className="relative overflow-hidden">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2">
                  <span className="text-xs bg-primary/90 text-white px-2 py-1 rounded-full backdrop-blur-sm">{img.category}</span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm">{img.title}</h3>
                {img.description && <p className="text-xs text-gray-600 mt-1 line-clamp-2">{img.description}</p>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <p className="text-gray-500">No images in this category yet.</p>
        </div>
      )}
    </div>
  );
}