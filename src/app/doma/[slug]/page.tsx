import { notFound } from "next/navigation";
/* eslint-disable @next/next/no-img-element */
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllSlugs, getHouseBySlug } from "@/lib/houses";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const house = getHouseBySlug(slug);
  if (!house) return {};
  return {
    title: `${house.name} — ${house.area} м² | Озеро Нажицы`,
    description: `Проект дома ${house.name}: ${house.area} м², ${house.bedrooms} спальни, ${house.material}. Клубный поселок Озеро Нажицы.`,
  };
}

const features = [
  {
    title: "Единый архитектурный стиль",
    items: [
      "Индивидуальное проектирование",
      "Единое цветовое решение окон и кровли",
      "Технологии строительства — клееный брус, камень, фахверк",
    ],
  },
  {
    title: "Комплексная безопасность",
    items: [
      "Контроль доступа",
      "Видеонаблюдение",
      "Круглосуточный пост охраны",
    ],
  },
  {
    title: "Современные коммуникации",
    items: [
      "Магистральный газ",
      "Электричество на каждый дом",
      "Локальные очистные станции",
      "Высокоскоростной интернет",
      "Индивидуальная скважина с питьевой водой",
    ],
  },
];

export default async function HouseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const house = getHouseBySlug(slug);

  if (!house) {
    notFound();
  }

  const floorLabel = house.floors === 1 ? "1 этаж" : `${house.floors} этажа`;

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "500px" }}>
          <img
            src={house.image}
            alt={`Проект дома ${house.name}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-end justify-between px-10 pb-12">
            <h1
              className="font-serif text-white"
              style={{ fontSize: "clamp(32px, 4vw, 50px)", letterSpacing: "-1px" }}
            >
              ПРОЕКТ ДОМА {house.name}
            </h1>
            <button
              type="button"
              className="font-sans text-[13px] uppercase tracking-[2px] text-white border border-white px-8 py-4 cursor-pointer hover:bg-[#CAA45B] hover:text-[#0F1A0E] transition-colors duration-300 flex-shrink-0"
            >
              Оставить заявку
            </button>
          </div>
        </section>

        {/* Specs Bar */}
        <section className="w-full" style={{ backgroundColor: "#0F1A0E" }}>
          <div className="max-w-[1400px] mx-auto px-10 py-8">
            <div className="flex flex-wrap justify-between gap-8">
              <div>
                <p className="font-serif text-white" style={{ fontSize: "28px" }}>
                  {house.material}
                </p>
                <p
                  className="font-sans uppercase mt-1"
                  style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#CAA45B" }}
                >
                  Тип материала
                </p>
              </div>
              <div>
                <p className="font-serif text-white" style={{ fontSize: "28px" }}>
                  {house.area} м&sup2;
                </p>
                <p
                  className="font-sans uppercase mt-1"
                  style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#CAA45B" }}
                >
                  Общая площадь
                </p>
              </div>
              <div>
                <p className="font-serif text-white" style={{ fontSize: "28px" }}>
                  {floorLabel}
                </p>
                <p
                  className="font-sans uppercase mt-1"
                  style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#CAA45B" }}
                >
                  Этажность
                </p>
              </div>
              <div>
                <p className="font-serif text-white" style={{ fontSize: "28px" }}>
                  {house.bedrooms}
                </p>
                <p
                  className="font-sans uppercase mt-1"
                  style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#CAA45B" }}
                >
                  Спальни
                </p>
              </div>
              <div>
                <p className="font-serif text-white" style={{ fontSize: "28px" }}>
                  {house.bathrooms}
                </p>
                <p
                  className="font-sans uppercase mt-1"
                  style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#CAA45B" }}
                >
                  Санузлы
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery — 2 additional angles side by side */}
        <section className="bg-[#0A0F0A]">
          <div className="max-w-[1400px] mx-auto px-10 pt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {house.gallery[0] && (
                <div className="w-full overflow-hidden rounded-lg bg-[#1C2B1A]" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={house.gallery[0]}
                    alt={`${house.name} — фото 2`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {house.gallery[1] && (
                <div className="w-full overflow-hidden rounded-lg bg-[#1C2B1A]" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={house.gallery[1]}
                    alt={`${house.name} — фото 3`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Floor Plan + Explication */}
        <section className="bg-[#0A0F0A]">
          <div className="max-w-[1400px] mx-auto px-10 py-16">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Left Column — House Main Photo (55%) */}
              <div className="lg:w-[55%]">
                <div className="w-full overflow-hidden bg-[#1C2B1A]" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={house.image}
                    alt={house.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Column — Plan label + Explication (45%) */}
              <div className="lg:w-[45%]">
                <p
                  className="font-sans mb-1"
                  style={{ fontSize: "12px", color: "rgba(200,220,200,.62)" }}
                >
                  Индивидуальный жилой дом
                </p>
                <h2
                  className="font-sans font-bold mb-4"
                  style={{ fontSize: "16px", color: "#E8F0E8" }}
                >
                  {house.floors === 1 ? "план 1 этажа" : "план этажей"}
                </h2>
                <h3
                  className="font-serif mb-6"
                  style={{ fontSize: "20px", color: "#E8F0E8" }}
                >
                  Экспликация помещений
                </h3>

                <table className="w-full font-sans text-[14px]">
                  <thead>
                    <tr
                      className="text-left"
                      style={{ borderBottom: "2px solid rgba(255,255,255,.2)" }}
                    >
                      <th className="py-2 pr-4 font-medium" style={{ color: "#E8F0E8", width: "40px" }}>
                        №
                      </th>
                      <th className="py-2 pr-4 font-medium" style={{ color: "#E8F0E8" }}>
                        Помещение
                      </th>
                      <th className="py-2 font-medium text-right" style={{ color: "#E8F0E8" }}>
                        Площадь
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {house.rooms.map((room, i) => (
                      <tr
                        key={room.num}
                        style={{
                          backgroundColor: i % 2 === 0 ? "rgba(255,255,255,.05)" : "transparent",
                          borderBottom: "1px solid rgba(255,255,255,.12)",
                        }}
                      >
                        <td className="py-2.5 pr-4" style={{ color: "rgba(200,220,200,.62)" }}>
                          {room.num}
                        </td>
                        <td className="py-2.5 pr-4" style={{ color: "#E8F0E8" }}>
                          {room.name}
                        </td>
                        <td className="py-2.5 text-right" style={{ color: "#E8F0E8" }}>
                          {room.area} м&sup2;
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div
                  className="mt-4 pt-4 flex justify-between font-sans font-semibold"
                  style={{
                    borderTop: "2px solid rgba(255,255,255,.2)",
                    fontSize: "15px",
                    color: "#E8F0E8",
                  }}
                >
                  <span>ИТОГО Дом:</span>
                  <span>{house.area} м&sup2;</span>
                </div>
              </div>
            </div>

            {/* Floor Plan Image — full width */}
            {house.plan && (
              <div className="mt-8">
                <img
                  src={house.plan}
                  alt={`${house.name} — план этажа`}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-[#0A0F0A]">
          <div className="max-w-[1400px] mx-auto px-10 pb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {features.map((group) => (
                <div key={group.title}>
                  <h3
                    className="font-serif mb-5"
                    style={{ fontSize: "22px", color: "#E8F0E8", letterSpacing: "-0.5px" }}
                  >
                    {group.title}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                          style={{ backgroundColor: "#CAA45B" }}
                        >
                          <svg width="10" height="8" viewBox="0 0 14 10" fill="none">
                            <path
                              d="M1 5L5 9L13 1"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span
                          className="font-sans text-[14px] leading-[1.6]"
                          style={{ color: "#E8F0E8" }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Developer Section */}
        <section style={{ backgroundColor: "#1C2B1A" }}>
          <div className="max-w-[1400px] mx-auto px-10 py-16">
            <h2
              className="font-serif mb-8"
              style={{ fontSize: "28px", color: "#E8F0E8", letterSpacing: "-0.5px" }}
            >
              Застройщик поселка — строительная компания &laquo;Русский Запад&raquo;
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: "#CAA45B" }}
                >
                  <svg width="12" height="9" viewBox="0 0 14 10" fill="none">
                    <path
                      d="M1 5L5 9L13 1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="font-sans text-[15px] leading-[1.6]" style={{ color: "#E8F0E8" }}>
                  22-летняя история и безупречная репутация в сфере строительства
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: "#CAA45B" }}
                >
                  <svg width="12" height="9" viewBox="0 0 14 10" fill="none">
                    <path
                      d="M1 5L5 9L13 1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="font-sans text-[15px] leading-[1.6]" style={{ color: "#E8F0E8" }}>
                  Тысячи построенных домов в поселках бизнес-класса Подмосковья и по всей России
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Back Link */}
        <section className="bg-[#0A0F0A]">
          <div className="max-w-[1400px] mx-auto px-10 py-10">
            <a
              href="/doma"
              className="font-sans text-[14px] inline-flex items-center gap-2 hover:opacity-70 transition-opacity duration-200"
              style={{ color: "#E8F0E8" }}
            >
              &larr; Все проекты домов
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
