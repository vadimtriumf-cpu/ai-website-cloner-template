"use client";

import { useState } from "react";
import FormModal from "./FormModal";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <footer className="w-full" style={{ backgroundColor: "#0F1A0E" }}>
      {/* Contact Info Area */}
      <div style={{ padding: "60px 40px" }}>
        {/* Label */}
        <p
          className="font-sans"
          style={{
            fontSize: "12px",
            color: "#CAA45B",
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            margin: 0,
          }}
        >
          Офис продаж на объекте
        </p>

        {/* Address */}
        <p
          className="font-sans"
          style={{
            fontSize: "16px",
            color: "#ffffff",
            lineHeight: 1.6,
            marginTop: "16px",
            maxWidth: "500px",
          }}
        >
          Московская область, Орехово-Зуевский городской округ, Нажицы
        </p>

        {/* Phone */}
        <a
          href="tel:+74951590111"
          className="font-serif"
          style={{
            fontSize: "28px",
            color: "#ffffff",
            textDecoration: "none",
            display: "block",
            marginTop: "20px",
          }}
        >
          +7 (495) 159-01-11
        </a>

        {/* Meeting CTA */}
        <button
          onClick={() => setModalOpen(true)}
          className="font-sans"
          style={{
            fontSize: "13px",
            color: "#ffffff",
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            background: "none",
            border: "none",
            borderBottom: "1px solid #ffffff",
            paddingBottom: "2px",
            display: "inline-block",
            marginTop: "20px",
            cursor: "pointer",
            padding: 0,
          }}
        >
          Записаться на встречу
        </button>

        {/* Social Links */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            marginTop: "30px",
            alignItems: "center",
          }}
        >
          <a
            href="#"
            className="font-sans"
            style={{
              fontSize: "11px",
              color: "#ffffff",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {/* Telegram icon */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
            Наш Телеграм-канал
          </a>

          <a
            href="#"
            className="font-sans"
            style={{
              fontSize: "11px",
              color: "#ffffff",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.5)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "9px",
                  fontWeight: 500,
                }}
              >
                &#9992;
              </span>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.5)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "9px",
                  fontWeight: 500,
                }}
              >
                &#10022;
              </span>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.5)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "9px",
                  fontWeight: 500,
                }}
              >
                R
              </span>
            </span>
            Напишите нам
          </a>
        </div>

        {/* Copyright and Legal */}
        <div style={{ marginTop: "40px" }}>
          <p
            className="font-sans"
            style={{
              fontSize: "12px",
              color: "#CAA45B",
              margin: 0,
            }}
          >
            &copy; 2026 Озеро Нажицы. Не является публичной офертой.
          </p>
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "8px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="#"
              className="font-sans"
              style={{
                fontSize: "12px",
                color: "#CAA45B",
                textDecoration: "underline",
              }}
            >
              Политика конфиденциальности
            </a>
            <span style={{ color: "#CAA45B", fontSize: "12px" }}>|</span>
            <a
              href="#"
              className="font-sans"
              style={{
                fontSize: "12px",
                color: "#CAA45B",
                textDecoration: "underline",
              }}
            >
              Политика обработки персональных данных
            </a>
          </div>
        </div>
      </div>

      {/* Big Logo Area */}
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.15)",
          padding: "60px 40px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <h2
          className="font-serif"
          style={{
            fontSize: "200px",
            color: "rgba(255,255,255,0.15)",
            letterSpacing: "10px",
            lineHeight: 1,
            margin: 0,
          }}
        >
          ОЗЕРО НАЖИЦЫ
        </h2>
        <p
          className="font-sans"
          style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.15)",
            letterSpacing: "15px",
            textTransform: "uppercase",
            marginTop: "10px",
          }}
        >
          ПОСЁЛОК У ВОДЫ И ЛЕСА
        </p>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Записаться на встречу"
      />
    </footer>
  );
}
