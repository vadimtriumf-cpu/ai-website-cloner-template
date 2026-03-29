/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

type PlotStatus = "free" | "sold" | "reserved" | "promo";

interface Plot {
  number: number;
  area: number;
  status: PlotStatus;
}

const plots: Plot[] = [
  { number: 3, area: 9, status: "free" },
  { number: 4, area: 7, status: "free" },
  { number: 5, area: 10.1, status: "promo" },
  { number: 6, area: 10, status: "promo" },
  { number: 7, area: 0, status: "sold" },
  { number: 8, area: 10, status: "free" },
  { number: 9, area: 11.89, status: "free" },
  { number: 10, area: 10.2, status: "free" },
  { number: 11, area: 0, status: "sold" },
  { number: 12, area: 0, status: "sold" },
  { number: 13, area: 10.1, status: "free" },
  { number: 14, area: 10.1, status: "free" },
  { number: 15, area: 14.8, status: "free" },
  { number: 16, area: 0, status: "sold" },
  { number: 17, area: 16.65, status: "free" },
  { number: 18, area: 18, status: "free" },
  { number: 19, area: 15.9, status: "free" },
  { number: 20, area: 15.7, status: "free" },
  { number: 21, area: 15.6, status: "free" },
  { number: 22, area: 15.4, status: "free" },
  { number: 23, area: 19.58, status: "sold" },
  { number: 24, area: 16.9, status: "reserved" },
  { number: 25, area: 18, status: "free" },
  { number: 26, area: 10.6, status: "free" },
  { number: 27, area: 10, status: "sold" },
  { number: 28, area: 13.6, status: "free" },
  { number: 29, area: 13.8, status: "free" },
  { number: 30, area: 12.1, status: "free" },
  { number: 31, area: 18.7, status: "free" },
  { number: 32, area: 18.26, status: "free" },
  { number: 33, area: 0, status: "free" },
  { number: 34, area: 15.3, status: "free" },
  { number: 35, area: 16.4, status: "free" },
  { number: 36, area: 17.3, status: "free" },
  { number: 37, area: 16.3, status: "free" },
  { number: 38, area: 17.4, status: "sold" },
  { number: 39, area: 0, status: "free" },
  { number: 40, area: 0, status: "free" },
  { number: 41, area: 0, status: "free" },
  { number: 42, area: 0, status: "free" },
  { number: 43, area: 0, status: "free" },
  { number: 44, area: 17.7, status: "free" },
  { number: 45, area: 17.42, status: "free" },
  { number: 46, area: 17.39, status: "free" },
  { number: 47, area: 17.36, status: "free" },
  { number: 48, area: 19.96, status: "free" },
  { number: 49, area: 17.8, status: "free" },
  { number: 50, area: 12.7, status: "sold" },
  { number: 51, area: 0, status: "free" },
  { number: 52, area: 10.2, status: "reserved" },
  { number: 53, area: 16, status: "free" },
  { number: 54, area: 16.9, status: "free" },
  { number: 55, area: 17.2, status: "free" },
  { number: 56, area: 10.4, status: "reserved" },
  { number: 57, area: 12.1, status: "reserved" },
  { number: 58, area: 10.4, status: "reserved" },
  { number: 59, area: 17.2, status: "free" },
  { number: 60, area: 15.7, status: "free" },
  { number: 61, area: 16.7, status: "sold" },
  { number: 62, area: 12.8, status: "reserved" },
  { number: 63, area: 16.6, status: "free" },
  { number: 64, area: 11.1, status: "sold" },
  { number: 65, area: 10.3, status: "free" },
  { number: 66, area: 11, status: "free" },
  { number: 67, area: 13.4, status: "free" },
  { number: 68, area: 12.6, status: "free" },
  { number: 69, area: 12.6, status: "free" },
  { number: 70, area: 0, status: "sold" },
  { number: 71, area: 17.7, status: "free" },
  { number: 72, area: 19.5, status: "free" },
  { number: 73, area: 18.6, status: "sold" },
  { number: 74, area: 13.5, status: "free" },
  { number: 75, area: 18.6, status: "free" },
  { number: 76, area: 19.1, status: "free" },
  { number: 77, area: 14.4, status: "free" },
  { number: 78, area: 17, status: "free" },
  { number: 79, area: 16.37, status: "free" },
  { number: 80, area: 10.3, status: "promo" },
  { number: 81, area: 10.7, status: "promo" },
  { number: 82, area: 10.7, status: "promo" },
  { number: 83, area: 14.7, status: "sold" },
  { number: 84, area: 15, status: "sold" },
  { number: 85, area: 12.72, status: "reserved" },
  { number: 86, area: 10.2, status: "reserved" },
  { number: 87, area: 10.37, status: "promo" },
  { number: 88, area: 10.4, status: "promo" },
  { number: 89, area: 10.3, status: "promo" },
  { number: 90, area: 10, status: "promo" },
];

const plotPositions: Record<number, { x: number; y: number }> = {
  3: { x: 42, y: 71.7 },
  4: { x: 38.7, y: 70.9 },
  5: { x: 33, y: 71 },
  6: { x: 31.7, y: 73.9 },
  7: { x: 28.1, y: 75.5 },
  8: { x: 23.8, y: 73.4 },
  9: { x: 26.9, y: 72 },
  10: { x: 28.9, y: 69.8 },
  11: { x: 32.5, y: 67.1 },
  12: { x: 21.9, y: 66.8 },
  13: { x: 25.7, y: 64.7 },
  14: { x: 28.3, y: 62.5 },
  15: { x: 32.7, y: 62 },
  16: { x: 33.4, y: 58.6 },
  17: { x: 33.8, y: 55.2 },
  18: { x: 39.3, y: 67.6 },
  19: { x: 40.5, y: 64.7 },
  20: { x: 41, y: 61.6 },
  21: { x: 41.6, y: 58.5 },
  22: { x: 42.4, y: 55.2 },
  23: { x: 43.2, y: 51.5 },
  24: { x: 38.7, y: 49.9 },
  25: { x: 34.4, y: 49.6 },
  26: { x: 23.2, y: 62.6 },
  27: { x: 25.5, y: 60.4 },
  28: { x: 28.1, y: 58.1 },
  29: { x: 29.1, y: 54.5 },
  30: { x: 29.1, y: 50.7 },
  31: { x: 29.6, y: 47.4 },
  32: { x: 27.2, y: 44.3 },
  33: { x: 25, y: 41.4 },
  34: { x: 25.5, y: 38.3 },
  35: { x: 24.9, y: 35.6 },
  36: { x: 25.3, y: 32.4 },
  37: { x: 25.3, y: 29.2 },
  38: { x: 28.1, y: 26 },
  39: { x: 37, y: 19.6 },
  40: { x: 40.1, y: 17.6 },
  41: { x: 42.9, y: 15.9 },
  42: { x: 46.2, y: 14.8 },
  43: { x: 51.2, y: 13.1 },
  44: { x: 27.6, y: 20.3 },
  45: { x: 22.7, y: 20.3 },
  46: { x: 18.5, y: 20.2 },
  47: { x: 14.1, y: 20.2 },
  48: { x: 9.1, y: 20.2 },
  49: { x: 9, y: 25.2 },
  50: { x: 15.6, y: 26.6 },
  51: { x: 19.3, y: 26.3 },
  52: { x: 17.3, y: 29.9 },
  53: { x: 9.9, y: 28.5 },
  54: { x: 9.9, y: 32 },
  55: { x: 10.6, y: 35.6 },
  56: { x: 17.1, y: 33.6 },
  57: { x: 17.4, y: 36.9 },
  58: { x: 17.5, y: 40 },
  59: { x: 11, y: 38.6 },
  60: { x: 11, y: 42 },
  61: { x: 10.9, y: 45.6 },
  62: { x: 18.1, y: 44.2 },
  63: { x: 19, y: 46.8 },
  64: { x: 21.9, y: 49.9 },
  65: { x: 22, y: 53 },
  66: { x: 21.9, y: 56.1 },
  67: { x: 18.1, y: 58.5 },
  68: { x: 18.1, y: 54.3 },
  69: { x: 18.1, y: 50.7 },
  70: { x: 11.3, y: 48.7 },
  71: { x: 11.5, y: 52.1 },
  72: { x: 11.7, y: 56.3 },
  73: { x: 11.8, y: 60 },
  74: { x: 15.5, y: 64.7 },
  75: { x: 11, y: 64.4 },
  76: { x: 11, y: 70.8 },
  77: { x: 15.5, y: 70.6 },
  78: { x: 11.4, y: 74.4 },
  79: { x: 17.9, y: 75.3 },
  80: { x: 22.3, y: 77.8 },
  81: { x: 19.6, y: 79.1 },
  82: { x: 16.8, y: 80.3 },
  83: { x: 10.7, y: 77.9 },
  84: { x: 10.6, y: 80.8 },
  85: { x: 9.9, y: 84 },
  86: { x: 14.1, y: 87.5 },
  87: { x: 17, y: 86.2 },
  88: { x: 20, y: 85 },
  89: { x: 22.8, y: 83.8 },
  90: { x: 25.5, y: 82.6 },
};

const infraItems = [
  "Собственный пляж",
  "Зона отдыха",
  "Тропа здоровья",
  "Прогулочные маршруты",
  "Зона рыбалки",
  "Лодочная станция",
  "Детский городок",
  "Фестивальная площадка",
  "SPA, Банный комплекс",
  "Воркаут, уличные тренажеры",
  "Универсальная спортивная площадка",
  "Мини-кафе и детский развлекательный центр",
  "Администрация, прокат спорт инвентаря",
  "Охрана",
  "КПП-2",
];

const infraMarkers: { label: string; x: number; y: number }[] = [
  { label: "Собственный пляж", x: 60.7, y: 28 },
  { label: "Зона отдыха", x: 21.9, y: 69.5 },
  { label: "Зона отдыха", x: 32.2, y: 19.4 },
  { label: "Тропа здоровья", x: 31.2, y: 12.8 },
  { label: "Прогулочные маршруты", x: 4.6, y: 62.2 },
  { label: "Зона рыбалки", x: 55.3, y: 58.2 },
  { label: "Лодочная станция", x: 53.3, y: 65.5 },
  { label: "Детский городок", x: 35.5, y: 79.3 },
  { label: "Фестивальная площадка", x: 33.4, y: 78.1 },
  { label: "SPA, Банный комплекс", x: 42.8, y: 75.1 },
  { label: "Воркаут, уличные тренажеры", x: 39.5, y: 75.8 },
  { label: "Универсальная спортивная площадка", x: 41.2, y: 77.8 },
  { label: "Мини-кафе и детский развлекательный центр", x: 33.7, y: 81.5 },
  { label: "Администрация, прокат спорт инвентаря", x: 30.2, y: 83.2 },
  { label: "Охрана", x: 31.9, y: 82.3 },
  { label: "КПП-2", x: 8.7, y: 89.1 },
];

const statusLegend = [
  { color: "#6b9e3a", label: "Участок свободен" },
  { color: "rgba(200,220,200,.62)", label: "Участок продан" },
  { color: "#d4860a", label: "Акционный участок" },
  { color: "#d4a846", label: "Участок забронирован" },
];

function getStatusColor(status: PlotStatus): string {
  switch (status) {
    case "free":
      return "#6b9e3a";
    case "sold":
      return "#888";
    case "promo":
      return "#d4860a";
    case "reserved":
      return "#d4a846";
  }
}

function getStatusLabel(status: PlotStatus): string {
  switch (status) {
    case "free":
      return "СВОБОДЕН";
    case "sold":
      return "ПРОДАН";
    case "promo":
      return "АКЦИОННЫЙ УЧАСТОК";
    case "reserved":
      return "ЗАБРОНИРОВАН";
  }
}

export default function GenplanSection() {
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);

  return (
    <section
      id="genplan"
      className="w-full bg-[#0A0F0A]"
      style={{ padding: "60px 0" }}
    >
      {/* Title */}
      <div className="max-w-[1400px] mx-auto px-10 mb-8">
        <h2
          className="font-serif uppercase"
          style={{
            fontSize: "clamp(36px, 4vw, 56px)",
            color: "#E8F0E8",
            letterSpacing: "-1px",
          }}
        >
          Генплан
        </h2>
      </div>

      {/* Map + Legend layout */}
      <div className="max-w-[1400px] mx-auto px-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Genplan map image with interactive markers */}
          <div className="lg:w-[65%]">
            <div
              className="relative"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedPlot(null);
              }}
            >
              <img
                src="/images/lvc-genplan-map.png"
                alt="Генплан посёлка Озеро Нажицы"
                className="w-full h-auto block"
                onClick={() => setSelectedPlot(null)}
              />

              {/* Plot markers overlaid on map */}
              {plots.map((plot) => {
                const pos = plotPositions[plot.number];
                if (!pos) return null;
                const color = getStatusColor(plot.status);
                const isSold = plot.status === "sold";

                return (
                  <button
                    key={plot.number}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlot(
                        selectedPlot === plot.number ? null : plot.number
                      );
                    }}
                    className="absolute rounded-full flex items-center justify-center font-sans font-bold cursor-pointer border-2 border-white shadow-md transition-transform hover:scale-125"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      transform: "translate(-50%, -50%)",
                      width: "24px",
                      height: "24px",
                      fontSize: "9px",
                      backgroundColor: color,
                      color: "white",
                      opacity: isSold ? 0.4 : 1,
                      zIndex: selectedPlot === plot.number ? 50 : 10,
                    }}
                  >
                    {plot.number}
                  </button>
                );
              })}

              {/* Infrastructure red dot markers */}
              {infraMarkers.map((marker, i) => (
                <div
                  key={`infra-${i}`}
                  className="absolute group"
                  style={{
                    left: `${marker.x}%`,
                    top: `${marker.y}%`,
                    transform: "translate(-50%, -50%)",
                    zIndex: 5,
                  }}
                >
                  <div
                    className="w-[10px] h-[10px] rounded-full border border-white/60 cursor-pointer transition-transform group-hover:scale-150"
                    style={{ backgroundColor: "#e53935" }}
                  />
                  <div
                    className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 bg-[#1C2B1A] border border-[rgba(255,255,255,.15)] rounded px-2 py-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap"
                    style={{ fontSize: "11px", color: "#E8F0E8", zIndex: 60 }}
                  >
                    {marker.label}
                  </div>
                </div>
              ))}

              {/* Tooltip popup for selected plot */}
              {selectedPlot &&
                (() => {
                  const plot = plots.find((p) => p.number === selectedPlot);
                  const pos = plotPositions[selectedPlot];
                  if (!plot || !pos) return null;
                  return (
                    <div
                      className="absolute bg-[#1C2B1A] border border-[rgba(255,255,255,.15)] rounded-lg shadow-xl p-4 z-[100] font-sans"
                      style={{
                        left: `${Math.min(pos.x, 75)}%`,
                        top: `${pos.y + 3}%`,
                        minWidth: "200px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "15px",
                          fontWeight: "bold",
                          color: "#E8F0E8",
                        }}
                      >
                        Участок № {plot.number}
                      </p>
                      {plot.area > 0 && (
                        <p
                          style={{
                            fontSize: "13px",
                            color: "rgba(200,220,200,.62)",
                            marginTop: "4px",
                          }}
                        >
                          Площадь - {plot.area} соток
                        </p>
                      )}
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: "bold",
                          color: getStatusColor(plot.status),
                          marginTop: "4px",
                        }}
                      >
                        {getStatusLabel(plot.status)}
                      </p>
                    </div>
                  );
                })()}
            </div>
          </div>

          {/* Right: Infrastructure legend + status legend */}
          <div className="lg:w-[35%]">
            {/* Infrastructure items */}
            <div className="flex flex-col gap-3 mb-8">
              {infraItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#CAA45B" }}
                  >
                    <svg
                      width="16"
                      height="12"
                      viewBox="0 0 16 12"
                      fill="none"
                    >
                      <path
                        d="M1 6L5.5 10.5L15 1"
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

            {/* Status legend */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {statusLegend.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-md flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span
                    className="font-sans"
                    style={{ fontSize: "12px", color: "#E8F0E8" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="/doma"
              className="block w-full text-center font-sans uppercase tracking-[2px] py-4"
              style={{
                fontSize: "13px",
                backgroundColor: "#0F1A0E",
                color: "white",
              }}
            >
              Записаться на просмотр
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
