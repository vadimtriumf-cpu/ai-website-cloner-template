"use client";

import { useEffect, useState } from "react";
import FormModal from "./FormModal";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-[#0A0F0A]/90 backdrop-blur-sm shadow-lg border-b border-[rgba(107,140,100,.2)]"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-[80px] px-10">
          {/* Left: Logo */}
          <a href="/" className="flex items-center gap-3">
            <img src="/images/lvc-tree-icon.svg" alt="" className="h-[30px]" />
            <img src="/images/logo-nazhitsy.svg" alt="Озеро Нажицы" className="h-[45px]" />
          </a>

          {/* Center: Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="/#about"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              О проекте
            </a>
            <a
              href="/#genplan"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Генплан
            </a>
            <a
              href="/doma"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Дома
            </a>
            <a
              href="/#actions"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Акции
            </a>
            <a
              href="/news"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Новости
            </a>
            <a
              href="/#developer"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Застройщик
            </a>
            <a
              href="/#location"
              className="font-sans text-white text-[13px] tracking-[0.4px] uppercase font-normal hover:text-[#CAA45B] transition-colors duration-200"
            >
              Расположение
            </a>
          </nav>

          {/* Right: Phone + Contact */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+74951590111"
              className="font-sans text-white text-[13px] tracking-[0.4px] hover:text-[#CAA45B] transition-colors duration-200"
            >
              +7 (495) 159-01-11
            </a>

            {/* Separator */}
            <div className="w-px h-5 bg-[#0A0F0A]/50 rotate-[15deg]" />

            <button
              onClick={() => setModalOpen(true)}
              className="font-sans text-white text-[11px] tracking-[1.5px] uppercase cursor-pointer hover:text-[#CAA45B] transition-colors duration-200"
              style={{ background: "none", border: "none", padding: 0 }}
            >
              НАПИШИТЕ НАМ
            </button>

            {/* Messenger icons */}
            <div className="flex items-center gap-2 ml-1">
              <a
                href="#"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/40 text-white text-[10px] font-sans hover:border-gold hover:text-[#CAA45B] transition-colors duration-200"
                aria-label="Telegram"
              >
                &#9992;
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/40 text-white text-[10px] font-sans hover:border-gold hover:text-[#CAA45B] transition-colors duration-200"
                aria-label="Дзен"
              >
                &#10022;
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/40 text-white text-[10px] font-sans hover:border-gold hover:text-[#CAA45B] transition-colors duration-200"
                aria-label="Rutube"
              >
                R
              </a>
            </div>
          </div>
        </div>
      </header>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Напишите нам"
      />
    </>
  );
}
