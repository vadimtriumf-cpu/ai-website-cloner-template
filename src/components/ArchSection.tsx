"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useRef } from "react";

const sliderImages = [
  "/images/houses/lvc-1.webp",
  "/images/houses/lvc-10.jpg",
  "/images/houses/lvc-87.jpg",
  "/images/houses/lvc-5.jpg",
  "/images/houses/lvc-129.jpg",
  "/images/houses/lvc-6.jpg",
];

const stats = [
  { value: "86", label: "домовладений" },
  { value: "10 - 20", sup: "сот", label: "площадь земельных участков" },
  { value: "3", sup: "технологии\nстроительства", label: "клееный брус, камень, фахверк" },
  { value: "125 - 350", sup: "м2", label: "площадь домов" },
];

const communications = [
  "Магистральный газ",
  "Электричество на каждый дом",
  "Локальные очистные станции",
  "Высокоскоростной интернет",
  "Индивидуальная скважина с питьевой водой на каждом участке",
];

export function ArchSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#0A0F0A] py-20">
      <div className="max-w-[1400px] mx-auto px-10">
        {/* Title */}
        <h2
          className="font-serif mb-6"
          style={{ fontSize: "clamp(36px, 4vw, 56px)", color: "#E8F0E8", letterSpacing: "-1px" }}
        >
          Архитектура
        </h2>

        {/* Description */}
        <p
          className="font-sans max-w-[700px] mb-10"
          style={{ fontSize: "16px", color: "#E8F0E8", lineHeight: 1.6 }}
        >
          Все дома в поселке выполнены в едином стиле Райта, который
          характеризуется горизонтальными линиями, натуральными материалами и
          органичным вписыванием в природный ландшафт
        </p>

        {/* CTA */}
        <div className="mb-10">
          <a
            href="/doma"
            className="inline-block font-sans text-[13px] uppercase tracking-[2px] py-3 px-8"
            style={{ border: "1px solid #0F1A0E", color: "#E8F0E8" }}
          >
            Выбрать дом
          </a>
        </div>
      </div>

      {/* Image Slider */}
      <div className="relative max-w-[1400px] mx-auto px-10 mb-16">
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[#0A0F0A]/80 flex items-center justify-center cursor-pointer shadow-lg hover:bg-[#0A0F0A] transition"
            type="button"
          >
            <span style={{ fontSize: "20px", color: "#E8F0E8" }}>←</span>
          </button>
        )}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[#0A0F0A]/80 flex items-center justify-center cursor-pointer shadow-lg hover:bg-[#0A0F0A] transition"
            type="button"
          >
            <span style={{ fontSize: "20px", color: "#E8F0E8" }}>→</span>
          </button>
        )}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto"
          style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
        >
          {sliderImages.map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 overflow-hidden rounded-xl"
              style={{ width: "45%", scrollSnapAlign: "start", aspectRatio: "4/3" }}
            >
              <img
                src={src}
                alt={`Проект дома ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="max-w-[1400px] mx-auto px-10 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="border border-gray-200 rounded-xl py-8 px-6 text-center"
            >
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span
                  className="font-sans font-light"
                  style={{ fontSize: "42px", color: "#E8F0E8" }}
                >
                  {stat.value}
                </span>
                {stat.sup && (
                  <span
                    className="font-sans"
                    style={{ fontSize: "16px", color: "#E8F0E8" }}
                  >
                    {stat.sup.split("\n")[0]}
                  </span>
                )}
              </div>
              <p
                className="font-sans"
                style={{ fontSize: "13px", color: "rgba(200,220,200,.62)" }}
              >
                {stat.sup?.includes("\n") ? stat.sup.split("\n")[1] : stat.label}
              </p>
              {stat.sup?.includes("\n") && (
                <p
                  className="font-sans mt-1"
                  style={{ fontSize: "12px", color: "#6B8C64" }}
                >
                  {stat.label}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modern Communications */}
      <div className="max-w-[1400px] mx-auto px-10 mb-8">
        <h3
          className="font-serif mb-6"
          style={{ fontSize: "28px", color: "#E8F0E8" }}
        >
          Современные коммуникации
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {communications.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#CAA45B" }}
              >
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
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
                className="font-sans"
                style={{ fontSize: "14px", color: "#E8F0E8" }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
