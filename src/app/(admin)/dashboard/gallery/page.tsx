import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { deleteGalleryImage, toggleGalleryPublish } from "./actions";
import { UploadForm } from "./UploadForm";
import Link from "next/link";
import { Trash2, Eye, EyeOff, Upload } from "lucide-react";

export default async function AdminGalleryPage() {
  await requireAdmin();
  const images = await prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gallery ({images.length})</h2>
      </div>

      {/* Upload Form */}
      <div className="bg-white rounded-xl border p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Upload size={18} /> Upload New Image</h3>
        <UploadForm />
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="bg-white rounded-xl border overflow-hidden shadow-sm group">
            <div className="aspect-square relative overflow-hidden">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
              {!img.published && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white text-xs font-medium bg-black/80 px-2 py-1 rounded">Draft</span>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="font-medium text-sm truncate">{img.title}</p>
              <p className="text-xs text-gray-500 mb-2">{img.category}</p>
              <div className="flex gap-2">
                <form action={toggleGalleryPublish.bind(null, img.id)} className="flex-1">
                  <button className="w-full text-xs flex items-center justify-center gap-1 py-1.5 rounded border hover:bg-gray-50">
                    {img.published ? <><EyeOff size={12} /> Hide</> : <><Eye size={12} /> Show</>}
                  </button>
                </form>
                <form action={deleteGalleryImage.bind(null, img.id)} className="flex-1">
                  <button className="w-full text-xs flex items-center justify-center gap-1 py-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50">
                    <Trash2 size={12} /> Delete
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl border">No gallery images yet. Upload your first photo above.</div>
      )}
    </div>
  );
}