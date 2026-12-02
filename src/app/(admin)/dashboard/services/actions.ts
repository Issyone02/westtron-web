"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/session";

const ServiceSchema = z.object({
  title: z.string().min(3, "Title too short"),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Lowercase, numbers, dashes only"),
  description: z.string().min(10, "Add a description"),
  icon: z.string().optional(),
  sortOrder: z.string().transform((val) => parseInt(val, 10)).default("0"),
});

export async function createService(prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = ServiceSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.service.create({
    data: { title: d.title, slug: d.slug, description: d.description, icon: d.icon || null, sortOrder: d.sortOrder, published: true },
  });
  revalidatePath("/dashboard/services");
  redirect("/dashboard/services");
}

export async function updateService(id: string, prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = ServiceSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.service.update({
    where: { id },
    data: { title: d.title, slug: d.slug, description: d.description, icon: d.icon || null, sortOrder: d.sortOrder },
  });
  revalidatePath("/dashboard/services");
  redirect("/dashboard/services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  await prisma.service.delete({ where: { id } });
  revalidatePath("/dashboard/services");
}

export async function toggleServicePublish(id: string) {
  await requireAdmin();
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) return;
  await prisma.service.update({ where: { id }, data: { published: !service.published } });
  revalidatePath("/dashboard/services");
}