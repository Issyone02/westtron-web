"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { uploadImage } from "@/lib/cloudinary";
import { recordAudit } from "@/lib/audit";

type ActionResult = { error?: string; success?: boolean };

export async function uploadGalleryImage(prevState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const file = formData.get("image") as File;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;
  const projectId = (formData.get("projectId") as string) || null;

  if (!file || !title || !category) {
    return { error: "Image, title, and category are required" };
  }

  try {
    const url = await uploadImage(file);
    await prisma.galleryImage.create({
      data: { url, title, description: description || null, category, projectId, published: true },
    });
    const ctx = await requireAdmin();
    await recordAudit({ ...ctx, action: "GALLERY_UPLOAD", target: `Gallery: ${title}`, details: { category, projectId } });
    revalidatePath("/dashboard/gallery");
    revalidatePath("/gallery");
    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Upload failed" };
  }
}

export async function deleteGalleryImage(id: string) {
  const ctx = await requireAdmin();
  await prisma.galleryImage.delete({ where: { id } });
  await recordAudit({ ...ctx, action: "GALLERY_DELETE", target: `Gallery id: ${id}` });
  revalidatePath("/dashboard/gallery");
  revalidatePath("/gallery");
}

export async function toggleGalleryPublish(id: string) {
  const ctx = await requireAdmin();
  const img = await prisma.galleryImage.findUnique({ where: { id } });
  if (!img) return;
  await prisma.galleryImage.update({ where: { id }, data: { published: !img.published } });
  await recordAudit({ ...ctx, action: "GALLERY_TOGGLE", target: `Gallery: ${img.title}`, details: { id, published: !img.published } });
  revalidatePath("/dashboard/gallery");
}