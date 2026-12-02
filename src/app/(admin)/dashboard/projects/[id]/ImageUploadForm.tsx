"use client";

import { useActionState } from "react";
import { uploadProjectImage } from "../actions";

export function ImageUploadForm({ projectId }: { projectId: string }) {
  const [state, formAction, pending] = useActionState(uploadProjectImage, { error: "", success: false });

  console.log("🔍 Form state:", state);

  return (
    <form action={formAction} className="space-y-4 max-w-md">
      <input type="hidden" name="projectId" value={projectId} />
      
      {state?.error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
          <p className="text-red-700 text-sm font-medium">❌ Upload failed</p>
          <p className="text-red-600 text-xs mt-1">{state.error}</p>
        </div>
      )}
      
      {state?.success && (
        <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
          <p className="text-green-700 text-sm font-medium">✅ Image uploaded successfully!</p>
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium mb-1">Image</label>
        <input 
          type="file" 
          name="image" 
          accept="image/*" 
          required 
          className="w-full p-2 border rounded-lg" 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Caption</label>
        <input 
          name="caption" 
          className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary" 
        />
      </div>
      
      <button
        type="submit"
        disabled={pending}
        className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Uploading..." : "Upload Image"}
      </button>
    </form>
  );
}