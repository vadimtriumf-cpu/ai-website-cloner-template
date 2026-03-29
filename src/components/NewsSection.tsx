"use client";

import { useState, useEffect, useRef } from "react";
import FormModal from "./FormModal";

interface PromoCard {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

const promoCards: PromoCard[] = [
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Участок 525 тыс.₽ / сотка",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-1.jpg",
    link: "#consultation",
  },
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Дом 171 м² + Участок 10,7 соток = 22,99 млн. ₽",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-2.jpg",
    link: "#consultation",
  },
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Дом 125 м² + Участок 10 соток = 13,1 млн. ₽",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-3.jpg",
    link: "#consultation",
  },
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Каменный дом 125 м² + Участок 10 соток = 14,4 млн. ₽",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-4.jpg",
    link: "#consultation",
  },
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Каменный дом 181 м² + Участок 10 соток = 20,5 млн. ₽",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-5.jpg",
    link: "#consultation",
  },
  {
    badge: "АКЦИЯ ДО 30 АПРЕЛЯ!",
    title: "Дом 220 м² + Участок 10 соток = 19,7 млн. ₽",
    subtitle: "Индивидуальные условия и подарки!",
    image: "/images/promo-6.jpg",
    link: "#consultation",
  },
];

export default function NewsSection() {
  const [current, setCurrent] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [displayed, setDisplayed] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = (next: number, dir: "left" | "right") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDisplayed(next);
      setCurrent(next);
      setAnimating(false);
    }, 350);
  };

  const prev = () => goTo((current - 1 + promoCards.length) % promoCards.length, "left");
  const next = () => goTo((current + 1) % promoCards.length, "right");

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const card = promoCards[displayed];

  return (
    <section
      id="actions"
      className="w-full"
      style={{ background: "#0F1A0E", padding: "70px 0 80px" }}
    >
      {/* Header */}
      <div style={{ padding: "0 56px", marginBottom: "40px" }}>
        <h2
          className="font-serif text-[#E8F0E8]"
          style={{
            fontSize: "clamp(42px, 5vw, 70px)",
            letterSpacing: "-2px",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Акции
        </h2>
      </div>

      {/* Slider area */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          padding: "0 56px",
          gap: "0",
        }}
      >
        {/* Left arrow */}
        <button
          onClick={prev}
          aria-label="Назад"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "22px",
            color: "#E8F0E8",
            padding: "8px 16px 8px 0",
            flexShrink: 0,
            lineHeight: 1,
            opacity: 0.6,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.6")}
        >
          ←
        </button>

        {/* Card */}
        <div
          style={{
            flex: 1,
            background: "#1C2B1A",
            borderRadius: "16px",
            boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,.1)",
            display: "flex",
            overflow: "hidden",
            height: "380px",
            animation: animating
              ? direction === "right"
                ? "slideOutLeft 0.35s ease forwards"
                : "slideOutRight 0.35s ease forwards"
              : "slideIn 0.35s ease forwards",
          }}
        >
          {/* Left: text */}
          <div
            style={{
              flex: "0 0 50%",
              padding: "48px 48px 48px 52px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Badge */}
            <span
              className="font-serif"
              style={{
                fontSize: "13px",
                letterSpacing: "1.5px",
                color: "#CAA45B",
                textTransform: "uppercase",
                marginBottom: "20px",
                display: "block",
              }}
            >
              {card.badge}
            </span>

            {/* Title */}
            <h3
              className="font-sans text-[#E8F0E8]"
              style={{
                fontSize: "22px",
                fontWeight: 400,
                lineHeight: 1.4,
                margin: "0 0 12px",
              }}
            >
              {card.title}
            </h3>

            {/* Subtitle */}
            <p
              className="font-sans"
              style={{
                fontSize: "15px",
                color: "rgba(200,220,200,.62)",
                margin: "0 0 36px",
                lineHeight: 1.5,
              }}
            >
              {card.subtitle}
            </p>

            {/* CTA Button */}
            <div>
              <button
                onClick={() => setModalOpen(true)}
                className="font-sans"
                style={{
                  display: "inline-block",
                  background: "#0F1A0E",
                  color: "#fff",
                  fontSize: "14px",
                  padding: "14px 32px",
                  borderRadius: "50px",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.3px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = "#1C2B1A")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = "#0F1A0E")
                }
              >
                Узнать подробнее
              </button>
            </div>
          </div>

          {/* Right: image */}
          <div
            style={{
              flex: "0 0 50%",
              padding: "20px 20px 20px 0",
              minHeight: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current}
              src={card.image}
              alt={card.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "12px",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          aria-label="Вперёд"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "22px",
            color: "#E8F0E8",
            padding: "8px 0 8px 16px",
            flexShrink: 0,
            lineHeight: 1,
            opacity: 0.6,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.6")}
        >
          →
        </button>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Узнать подробнее об акции"
      />

      <style>{`
        @keyframes slideOutLeft {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(-40px); }
        }
        @keyframes slideOutRight {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(40px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(0px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Dot indicators */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginTop: "24px",
        }}
      >
        {promoCards.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? "right" : "left")}
            aria-label={`Перейти к акции ${i + 1}`}
            style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === current ? "#CAA45B" : "rgba(255,255,255,.25)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}
