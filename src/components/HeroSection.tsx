"use client";

import { useState } from "react";
import FormModal from "./FormModal";

const features = [
  "45 мин от МКАД по М-12",
  "Уникальная природа",
  "Дома с участком от 13,1 млн \u20BD",
  "Развитая инфраструктура",
];

export default function HeroSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", backgroundColor: "rgb(38, 55, 73)" }}
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0.7 }}
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Award Badge */}
      <div className="absolute top-[100px] left-10 z-10">
        <img src="/images/lvc-poselok-goda.png" alt="Посёлок года" className="h-[80px]" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-2 flex flex-col items-center justify-center">
        <h1 className="sr-only">Озеро Нажицы</h1>

        <p
          className="max-w-[600px] text-center font-sans text-white"
          style={{ fontSize: "16px", lineHeight: 1.6 }}
        >
          Уникальный клубный поселок бизнес-класса в 50 метрах от воды
        </p>

        <button
          type="button"
          className="mt-8 cursor-pointer border border-white bg-transparent font-sans uppercase tracking-[2px] text-white transition-colors duration-300"
          style={{
            fontSize: "13px",
            padding: "16px 40px",
            letterSpacing: "2px",
            backgroundColor: isHovered ? "white" : "transparent",
            color: isHovered ? "#0F1A0E" : "white",
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setModalOpen(true)}
        >
          ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ
        </button>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Получить консультацию"
      />

      {/* Bottom Feature List */}
      <div
        className="absolute bottom-[80px] left-0 z-2 flex w-full items-center justify-between px-10"
      >
        {features.map((text, index) => (
          <div
            key={index}
            className="flex-1 px-4 text-center"
            style={{
              borderRight:
                index < features.length - 1
                  ? "1px solid rgba(255, 255, 255, 0.3)"
                  : "none",
            }}
          >
            <span
              className="font-serif text-white"
              style={{ fontSize: "38px", letterSpacing: "-1px" }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
