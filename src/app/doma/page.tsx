import { Header } from "@/components/Header";
import HouseCatalog from "@/components/HouseCatalog";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Проекты домов — Озеро Нажицы",
  description: "Выбирайте из более 20 готовых проектов домов в клубном поселке Озеро Нажицы. Клееный брус, камень, фахверк. От 125 до 350 м².",
};

export default function DomaPage() {
  return (
    <>
      <Header />
      <main>
        <HouseCatalog />
      </main>
      <Footer />
    </>
  );
}
