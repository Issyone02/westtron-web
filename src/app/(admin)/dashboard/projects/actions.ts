"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/session";
import { uploadImage } from "@/lib/cloudinary";
import { recordAudit } from "@/lib/audit";

const ProjectSchema = z.object({
  title: z.string().min(3, "Title too short"),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Lowercase, numbers, dashes only"),
  category: z.string().min(2),
  client: z.string().optional(),
  location: z.string().optional(),
  description: z.string().min(10, "Add a description"),
  status: z.enum(["Completed", "Ongoing"]).default("Completed"),
  completionDate: z.string().optional(),
});

export async function createProject(prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = ProjectSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.project.create({
    data: {
      title: d.title, slug: d.slug, category: d.category,
      client: d.client || null, location: d.location || null,
      description: d.description, status: d.status,
      completionDate: d.completionDate ? new Date(d.completionDate) : null,
      published: true,
    },
  });
  const ctx = await requireAdmin();
  await recordAudit({ ...ctx, action: "PROJECT_CREATE", target: `Project: ${d.title}`, details: { slug: d.slug, category: d.category, status: d.status } });
  revalidatePath("/dashboard/projects");
  redirect("/dashboard/projects");
}

export async function updateProject(id: string, prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = ProjectSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.project.update({
    where: { id },
    data: {
      title: d.title, slug: d.slug, category: d.category,
      client: d.client || null, location: d.location || null,
      description: d.description, status: d.status,
      completionDate: d.completionDate ? new Date(d.completionDate) : null,
    },
  });
  const ctx = await requireAdmin();
  await recordAudit({ ...ctx, action: "PROJECT_UPDATE", target: `Project: ${d.title}`, details: { id, slug: d.slug, status: d.status } });
  revalidatePath("/dashboard/projects");
  redirect("/dashboard/projects");
}

export async function deleteProject(id: string) {
  const ctx = await requireAdmin();
  await prisma.project.delete({ where: { id } });
  await recordAudit({ ...ctx, action: "PROJECT_DELETE", target: `Project id: ${id}` });
  revalidatePath("/dashboard/projects");
}

type ActionResult = { error?: string; success?: boolean; url?: string };

export async function uploadProjectImage(prevState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  
  const projectId = formData.get("projectId") as string;
  const file = formData.get("image") as File;
  const caption = formData.get("caption") as string;

  console.log("🔍 Upload action called:", { projectId, fileName: file?.name, fileSize: file?.size });

  if (!file || !projectId) {
    console.error("❌ Missing file or projectId");
    return { error: "Missing file or project ID" };
  }

  try {
    console.log("📡 Calling uploadImage...");
    const url = await uploadImage(file);
    console.log("📡 Upload returned URL:", url);
    
    await prisma.projectImage.create({
      data: { url, caption: caption || null, projectId },
    });
    
    console.log("✅ Image saved to database");
    const ctx = await requireAdmin();
    await recordAudit({ ...ctx, action: "GALLERY_UPLOAD", target: `Project image: ${caption || file.name}`, details: { projectId } });
    revalidatePath(`/dashboard/projects/${projectId}`);
    return { success: true, url };
  } catch (error: any) {
    console.error("💥 Upload error caught:", error.message, error);
    return { error: error.message || "Upload failed" };
  }
}