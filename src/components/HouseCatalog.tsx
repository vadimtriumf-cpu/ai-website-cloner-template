"use client";

import { useState } from "react";
import FormModal from "./FormModal";
/* eslint-disable @next/next/no-img-element */

type HouseType = "all" | "brus" | "stone";

interface House {
  id: string;
  name: string;
  area: number;
  bedrooms: string;
  bathrooms: string;
  image: string;
  type: HouseType;
}

const houses: House[] = [
  { id: "lvc-87", name: "LVC-87", area: 125, bedrooms: "3 спальни", bathrooms: "1 санузел", image: "/images/houses/lvc-87.jpg", type: "brus" },
  { id: "lvc-13", name: "LVC-13", area: 130, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-13.jpg", type: "brus" },
  { id: "lvc-3", name: "LVC-3", area: 155, bedrooms: "2 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-3.jpg", type: "brus" },
  { id: "lvc-4", name: "LVC-4", area: 171, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-4.jpg", type: "brus" },
  { id: "lvc-82", name: "LVC-82", area: 171, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-82.jpg", type: "brus" },
  { id: "lvc-5", name: "LVC-5", area: 181, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-5.jpg", type: "stone" },
  { id: "lvc-3-max", name: "LVC-3 MAX", area: 183, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-3-max.jpg", type: "brus" },
  { id: "lvc-119", name: "LVC-119", area: 195, bedrooms: "2 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-119.jpg", type: "stone" },
  { id: "lvc-10", name: "LVC-10", area: 197, bedrooms: "4 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-10.jpg", type: "brus" },
  { id: "lvc-2", name: "LVC-2", area: 204, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-2.jpg", type: "brus" },
  { id: "lvc-7", name: "LVC-7", area: 212, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-7.jpg", type: "brus" },
  { id: "lvc-1", name: "LVC-1", area: 219, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-1.webp", type: "brus" },
  { id: "lvc-11", name: "LVC-11", area: 220, bedrooms: "4 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-11.jpg", type: "brus" },
  { id: "lvc-12", name: "LVC-12", area: 220, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-12.jpg", type: "brus" },
  { id: "lvc-6", name: "LVC-6", area: 220, bedrooms: "5 спален", bathrooms: "3 санузла", image: "/images/houses/lvc-6.jpg", type: "stone" },
  { id: "lvc-132", name: "LVC-132", area: 220, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-132.jpg", type: "stone" },
  { id: "lvc-14", name: "LVC-14", area: 230, bedrooms: "4 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-14.jpg", type: "brus" },
  { id: "lvc-125", name: "LVC-125", area: 235, bedrooms: "5 спален", bathrooms: "3 санузла", image: "/images/houses/lvc-125.jpg", type: "stone" },
  { id: "lvc-122", name: "LVC-122", area: 246, bedrooms: "3 спальни", bathrooms: "2 санузла", image: "/images/houses/lvc-122.jpg", type: "stone" },
  { id: "lvc-9", name: "LVC-9", area: 252, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-9.jpg", type: "brus" },
  { id: "lvc-130", name: "LVC-130", area: 270, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-130.jpg", type: "stone" },
  { id: "lvc-131", name: "LVC-131", area: 300, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-131.png", type: "stone" },
  { id: "lvc-25", name: "LVC-25", area: 308, bedrooms: "3 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-25.jpg", type: "brus" },
  { id: "lvc-15", name: "LVC-15", area: 335, bedrooms: "4 спальни", bathrooms: "4 санузла", image: "/images/houses/lvc-15.jpg", type: "brus" },
  { id: "lvc-129", name: "LVC-129", area: 350, bedrooms: "4 спальни", bathrooms: "3 санузла", image: "/images/houses/lvc-129.jpg", type: "stone" },
];

const filterLabels: { key: HouseType; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "brus", label: "Клееный брус" },
  { key: "stone", label: "Каменный" },
];

const features = [
  "Технологии строительства — клееный брус, камень, фахверк",
  "Любой проект изменим под ваши требования",
  "Индивидуальное проектирование домов с соблюдением требований по единой архитектурной концепции поселка",
];

export default function HouseCatalog() {
  const [filter, setFilter] = useState<HouseType>("all");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = filter === "all" ? houses : houses.filter((h) => h.type === filter);

  return (
    <section className="min-h-screen bg-[#0A0F0A]">
      {/* Hero header area */}
      <div
        className="w-full pt-32 pb-16 px-10"
        style={{ background: "linear-gradient(180deg, #0F1A0E 0%, #0A0F0A 100%)" }}
      >
        <div className="max-w-[1400px] mx-auto">
          <h1
            className="font-serif text-white mb-6"
            style={{ fontSize: "clamp(40px, 5vw, 70px)", letterSpacing: "-2px" }}
          >
            ПРОЕКТЫ ДОМОВ
          </h1>
          <p className="font-sans text-white/80 text-[16px] max-w-[500px] mb-10">
            Выбирайте из более 20 готовых решений или закажите индивидуальное
            проектирование
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-10 -mt-6">
        {/* Features list */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {features.map((text, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5"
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
              <span className="font-sans text-[#E8F0E8] text-[15px] leading-[1.5]">
                {text}
              </span>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-3 mb-10">
          {filterLabels.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className="font-sans text-[14px] px-6 py-2.5 rounded-full transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: filter === key ? "#CAA45B" : "#0F1A0E",
                color: "white",
                letterSpacing: "0.3px",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* House grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {filtered.map((house) => (
            <a
              key={house.id}
              href={`/doma/${house.id}`}
              className="group block overflow-hidden"
            >
              {/* Image */}
              <div className="w-full overflow-hidden bg-[#1C2B1A] mb-4" style={{ aspectRatio: "4/3" }}>
                <img
                  src={house.image}
                  alt={house.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <h3
                className="font-serif text-[#E8F0E8] mb-1"
                style={{ fontSize: "28px", letterSpacing: "-0.5px" }}
              >
                {house.name}
              </h3>
              <p className="font-sans text-[#E8F0E8]/70 text-[14px]">
                Площадь {house.area} м² &middot; {house.bedrooms} &middot;{" "}
                {house.bathrooms}
              </p>
            </a>
          ))}
        </div>

        {/* CTA section */}
        <div
          className="w-full py-16 px-8 mb-16 text-center"
          style={{ backgroundColor: "#0F1A0E", borderRadius: "0" }}
        >
          <h2
            className="font-serif text-white mb-4"
            style={{ fontSize: "36px", letterSpacing: "-1px" }}
          >
            Приглашаем на экскурсию в наш клубный поселок
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-white/80 text-[14px] font-sans mb-8">
            <span>✓ Ответим на все вопросы на месте</span>
            <span>✓ Покажем уникальную природу</span>
            <span>✓ Продемонстрируем наши дома</span>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="font-sans text-[13px] uppercase tracking-[2px] text-white border border-white px-10 py-4 cursor-pointer hover:bg-[#0A0F0A] hover:text-[#E8F0E8] transition-colors duration-300"
          >
            Записаться на просмотр
          </button>
          <p className="font-sans text-white/50 text-[12px] mt-4">
            Выбирайте удобный день для визита с 8:00 до 19:00 ежедневно
          </p>
        </div>

        <FormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Записаться на просмотр"
        />
      </div>
    </section>
  );
}
