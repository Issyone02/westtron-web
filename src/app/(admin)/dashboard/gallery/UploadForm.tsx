"use client";

import { useActionState } from "react";
import { uploadGalleryImage } from "./actions";

export function UploadForm() {
  const [state, formAction, pending] = useActionState(uploadGalleryImage, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{state.error}</p>}
      {state?.success && <p className="text-green-600 text-sm bg-green-50 p-2 rounded">✅ Image uploaded successfully!</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input name="title" required className="w-full p-2 border rounded-lg" placeholder="e.g. Chevron Platform MCC Panel" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Category *</label>
          <select name="category" required className="w-full p-2 border rounded-lg bg-white">
            <option value="Site Work">Site Work</option>
            <option value="Team">Team</option>
            <option value="Equipment">Equipment</option>
            <option value="Before">Before</option>
            <option value="During">During</option>
            <option value="After">After</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Description</label>
          <input name="description" className="w-full p-2 border rounded-lg" placeholder="Optional caption" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Image File *</label>
          <input type="file" name="image" accept="image/*" required className="w-full p-2 border rounded-lg" />
        </div>
      </div>
      <button type="submit" disabled={pending} className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-800 disabled:opacity-60">
        {pending ? "Uploading..." : "Upload to Gallery"}
      </button>
    </form>
  );
}