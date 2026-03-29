"use client";

import { useState } from "react";
import Link from "next/link";
import FormModal from "./FormModal";
import type { NewsItem } from "@/lib/newsData";
/* eslint-disable @next/next/no-img-element */

interface Props {
  item: NewsItem;
}

export default function NewsDetailContent({ item }: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="bg-[#0A0F0A] min-h-screen">
      <div className="max-w-[900px] mx-auto pt-32 pb-20 px-10">
        {/* Back link */}
        <Link
          href="/news"
          className="font-sans"
          style={{
            fontSize: "13px",
            color: "#CAA45B",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "32px",
          }}
        >
          ← Все новости
        </Link>

        {/* Title */}
        <h1
          className="font-serif text-[#E8F0E8]"
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            lineHeight: 1.25,
            margin: "0 0 32px",
            fontWeight: 400,
          }}
        >
          {item.title}
        </h1>

        {/* Video embed (for video articles, before content) */}
        {item.videoId && (
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
              marginBottom: "32px",
              borderRadius: "8px",
              overflow: "hidden",
              backgroundColor: "#000",
            }}
          >
            <iframe
              src={`https://rutube.ru/play/embed/${item.videoId}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
              allowFullScreen
              allow="clipboard-write; autoplay"
            />
          </div>
        )}

        {/* Content blocks — interleaved text and images */}
        {item.contentBlocks.map((block, i) => {
          if (block.type === "image") {
            return (
              <div
                key={i}
                style={{
                  margin: "24px 0",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={block.src}
                  alt=""
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
            );
          }
          return (
            <div
              key={i}
              className="font-sans"
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: "#444",
                marginBottom: "8px",
              }}
            >
              {block.text.split("\n\n").map((paragraph, j) => (
                <p key={j} style={{ marginBottom: "16px" }}>
                  {paragraph}
                </p>
              ))}
            </div>
          );
        })}

        {/* Date */}
        <p
          className="font-sans"
          style={{
            fontSize: "13px",
            color: "#6B8C64",
            marginTop: "32px",
            letterSpacing: "0.3px",
          }}
        >
          {item.date}
        </p>

        {/* CTA section */}
        <div
          style={{
            marginTop: "60px",
            padding: "48px",
            backgroundColor: "#0F1A0E",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2
            className="font-serif text-white"
            style={{
              fontSize: "28px",
              margin: "0 0 8px",
              fontWeight: 400,
            }}
          >
            Приглашаем на экскурсию в наш клубный поселок
          </h2>
          <div
            className="font-sans"
            style={{
              display: "flex",
              gap: "24px",
              justifyContent: "center",
              flexWrap: "wrap",
              color: "rgba(255,255,255,0.7)",
              fontSize: "14px",
              margin: "16px 0 28px",
            }}
          >
            <span>✓ Ответим на все вопросы на месте</span>
            <span>✓ Покажем уникальную природу</span>
            <span>✓ Продемонстрируем наши дома</span>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="font-sans"
            style={{
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#fff",
              border: "1px solid #fff",
              background: "none",
              padding: "14px 36px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#fff";
              (e.currentTarget as HTMLButtonElement).style.color = "#0F1A0E";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "none";
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
          >
            Записаться на просмотр
          </button>
        </div>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Записаться на просмотр"
      />
    </section>
  );
}
