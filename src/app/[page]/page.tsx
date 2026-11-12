import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingPage } from "@/components/marketing/marketing-page";
import { marketingPageMap, marketingPages } from "@/data/marketing-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return marketingPages.map(({ slug }) => ({ page: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page: slug } = await params;
  const page = marketingPageMap.get(slug);
  return page ? { title: `${page.title} ${page.accent} | Nethradhama`, description: page.description } : {};
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page: slug } = await params;
  const page = marketingPageMap.get(slug);
  if (!page) notFound();
  return <MarketingPage page={page} />;
}
