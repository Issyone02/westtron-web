import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await prisma.legalPage.findUnique({ where: { type: slug } });
  return { title: page?.title || "Legal Document" };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await prisma.legalPage.findUnique({ where: { type: slug } });
  
  if (!page) notFound();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="font-heading text-3xl font-bold text-neutral-dark mb-6">{page.title}</h1>
      <div 
        className="prose prose-gray max-w-none text-gray-600 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: page.content }} 
      />
      <div className="mt-8 pt-8 border-t border-gray-200 text-sm text-gray-500">
        Last updated: {new Date(page.updatedAt).toLocaleDateString()}
      </div>
    </div>
  );
}