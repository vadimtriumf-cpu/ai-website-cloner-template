import { Header } from "@/components/Header";
import NewsDetailContent from "@/components/NewsDetailContent";
import Footer from "@/components/Footer";
import { newsItems } from "@/lib/newsData";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return { title: "Не найдено" };
  return {
    title: `${item.title} — Озеро Нажицы`,
    description: item.description,
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <Header />
      <main>
        <NewsDetailContent item={item} />
      </main>
      <Footer />
    </>
  );
}
