"use client";

import { useState } from "react";
import FormModal from "./FormModal";

export default function RelaxSection() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <section id="about" className="relative w-full" style={{ height: 1143 }}>
      {/* Title area with white background */}
      <div className="relative z-10 bg-[#0A0F0A] pt-[60px] pb-[40px] text-center">
        <h2 className="font-serif text-[70px] leading-[1] tracking-[-2px] text-[#E8F0E8]">
          Симбиоз комфорта городской жизни и преимуществ загородного проживания в окружении природы
        </h2>
        <p className="mx-auto mt-6 max-w-[700px] font-sans text-[16px] leading-[1.6] text-[#E8F0E8]">
          «Озеро Нажицы» — уникальный клубный поселок бизнес-класса на востоке
          Подмосковья. Проект характеризуется комплексным подходом к развитию
          территории — от единой архитектурной концепции до продуманной
          инфраструктуры.
        </p>
      </div>

      {/* Background image area */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: 800 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/relax-bg-aerial.png')" }}
        />

        {/* Gradient fade from white into the image */}
        <div className="absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-[#0A0F0A] to-transparent" />

        {/* Info boxes */}
        <div className="absolute inset-x-0 bottom-[80px] flex justify-center gap-4 px-4">
          <div className="bg-[#0F1A0E]/85 px-[30px] py-[20px]">
            <p className="font-serif text-[22px] leading-snug text-white">
              Уникальное природное окружение
            </p>
            <p className="mt-1 font-sans text-[14px] text-[#CAA45B]">
              365 га природы вокруг
            </p>
          </div>

          <div className="bg-[#0F1A0E]/85 px-[30px] py-[20px]">
            <p className="font-serif text-[22px] leading-snug text-white">
              Единый архитектурный стиль
            </p>
            <p className="mt-1 font-sans text-[14px] text-[#CAA45B]">
              86 домовладений в единой концепции
            </p>
          </div>
        </div>

        {/* CTA link */}
        <div className="absolute inset-x-0 bottom-[40px] text-center">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-block font-sans text-[12px] uppercase tracking-[2px] text-white hover:underline"
            style={{ background: "none", border: "none", cursor: "pointer", letterSpacing: "2px" }}
          >
            ПОЛУЧИТЬ ПРЕЗЕНТАЦИЮ
          </button>
        </div>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Получить презентацию"
      />
    </section>
  );
}
