"use client";

import { useRef } from "react";

interface StatItem {
  value: string;
  unit: string;
  label: string;
}

interface Slide {
  image: string;
  title: string;
  description: string;
  stats: StatItem[];
}

const slides: Slide[] = [
  {
    image: "/images/life-live.jpg",
    title: "Жить у воды",
    description:
      "Собственный пляж и зона отдыха на живописном озере с благоустроенной прибрежной зоной",
    stats: [
      {
        value: "50",
        unit: "м",
        label: "до приватного озера с пляжем",
      },
    ],
  },
  {
    image: "/images/life-breathe.jpg",
    title: "Дышать",
    description:
      "Вековой сосновый бор создает особый оздоровительный микроклимат с повышенным содержанием фитонцидов",
    stats: [
      {
        value: "365",
        unit: "га",
        label: "природы вокруг",
      },
    ],
  },
  {
    image: "/images/life-enjoy.jpg",
    title: "Наслаждаться",
    description:
      "Развитая инфраструктура поселка — от зоны отдыха и SPA до фестивальной площадки и спортивных объектов",
    stats: [
      {
        value: "15",
        unit: "объектов",
        label: "инфраструктуры поселка",
      },
    ],
  },
  {
    image: "/images/life-contemplate.jpg",
    title: "Созерцать",
    description:
      "Прогулочные маршруты, тропа здоровья и лодочная станция для единения с природой",
    stats: [
      {
        value: "4",
        unit: "км",
        label: "прогулочных маршрутов",
      },
      {
        value: "86",
        unit: "участков",
        label: "от 10 соток",
      },
    ],
  },
];

export default function LifeSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const slideWidth = sliderRef.current.querySelector<HTMLDivElement>(
      "[data-slide]"
    )?.offsetWidth;
    if (!slideWidth) return;
    const gap = 20;
    const scrollAmount =
      direction === "left" ? -(slideWidth + gap) : slideWidth + gap;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section
      style={{
        backgroundColor: "#0F1A0E",
        padding: "35px 0",
        width: "100%",
      }}
    >
      {/* Slider */}
      <div
        ref={sliderRef}
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "20px",
          padding: "0 40px",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="life-slider-scroll"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            data-slide
            style={{
              width: "33vw",
              flexShrink: 0,
              scrollSnapAlign: "start",
            }}
          >
            {/* Image */}
            <div
              style={{
                height: "440px",
                width: "100%",
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* Content */}
            <div style={{ padding: "30px 0" }}>
              <h3
                style={{
                  fontFamily: "'Wermut', serif",
                  color: "#ffffff",
                  fontSize: "53px",
                  letterSpacing: "-1px",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                {slide.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "#ffffff",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  opacity: 0.8,
                  marginTop: "12px",
                }}
              >
                {slide.description}
              </p>
            </div>

            {/* Stats */}
            <div
              style={{
                borderTop: "1px solid rgba(255, 255, 255, 0.2)",
                paddingTop: "20px",
                display: "flex",
                gap: "30px",
              }}
            >
              {slide.stats.map((stat, statIdx) => (
                <div key={statIdx}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Wermut', serif",
                        color: "#ffffff",
                        fontSize: "53px",
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: "#ffffff",
                        fontSize: "12px",
                        textTransform: "uppercase",
                      }}
                    >
                      {stat.unit}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: "#ffffff",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      marginTop: "4px",
                      display: "block",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          marginTop: "24px",
        }}
      >
        <button
          onClick={() => scroll("left")}
          style={{
            background: "none",
            border: "none",
            color: "#ffffff",
            fontSize: "24px",
            cursor: "pointer",
            padding: "8px",
            lineHeight: 1,
          }}
          aria-label="Previous slide"
        >
          &lt;
        </button>
        <button
          onClick={() => scroll("right")}
          style={{
            background: "none",
            border: "none",
            color: "#ffffff",
            fontSize: "24px",
            cursor: "pointer",
            padding: "8px",
            lineHeight: 1,
          }}
          aria-label="Next slide"
        >
          &gt;
        </button>
      </div>

      {/* Hide scrollbar */}
      <style>{`
        .life-slider-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
