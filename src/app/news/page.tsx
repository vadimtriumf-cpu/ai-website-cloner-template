import { Header } from "@/components/Header";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Новости — Озеро Нажицы",
  description: "Новости и события коттеджного посёлка Озеро Нажицы. Видеообзоры, публикации, новости о жизни посёлка.",
};

export default function NewsPage() {
  return (
    <>
      <Header />
      <main>
        <BlogSection />
      </main>
      <Footer />
    </>
  );
}
