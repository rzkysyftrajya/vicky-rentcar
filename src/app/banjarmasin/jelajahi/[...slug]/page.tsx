import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KnowledgeCategoryPage } from "../KnowledgeHub";
import { getKnowledgePageDefinition, knowledgePages } from "../knowledge-pages";

const siteUrl = "https://www.vickyrentcarnusantara.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(knowledgePages).map(({ slug }) => ({
    slug: slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getKnowledgePageDefinition(slug);
  if (!page) return {};

  const canonical = `${siteUrl}/banjarmasin/jelajahi/${page.slug}/`;
  return {
    title: `${page.title} | Panduan Banjarmasin`,
    description: page.description,
    robots: page.indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    alternates: { canonical },
    openGraph: {
      title: `${page.title} | Panduan Banjarmasin`,
      description: page.description,
      url: canonical,
      type: "article",
    },
  };
}

export default async function BanjarmasinKnowledgeCategoryPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = getKnowledgePageDefinition(slug);
  if (!page) notFound();
  return <KnowledgeCategoryPage page={page} />;
}
