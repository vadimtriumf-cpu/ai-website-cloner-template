"use client";

import { useState } from "react";
import Link from "next/link";
import { newsItems, filterTabs, categoryLabels, type NewsCategory } from "@/lib/newsData";
/* eslint-disable @next/next/no-img-element */

export default function BlogSection() {
  const [filter, setFilter] = useState<NewsCategory>("all");

  const filtered =
    filter === "all" ? newsItems : newsItems.filter((n) => n.category === filter);

  return (
    <section className="min-h-screen bg-[#0A0F0A]">
      {/* Header area */}
      <div className="pt-32 pb-8 px-10">
        <div className="max-w-[1200px] mx-auto">
          <h1
            className="font-serif text-[#E8F0E8]"
            style={{
              fontSize: "clamp(40px, 5vw, 70px)",
              letterSpacing: "-2px",
              lineHeight: 1.1,
              margin: "0 0 32px",
            }}
          >
            НОВОСТИ
          </h1>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {filterTabs.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className="font-sans"
                style={{
                  fontSize: "14px",
                  padding: "10px 24px",
                  borderRadius: "50px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  backgroundColor: filter === key ? "#CAA45B" : "#0F1A0E",
                  color: "#fff",
                  letterSpacing: "0.3px",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* News list */}
      <div className="px-10 pb-20">
        <div className="max-w-[1200px] mx-auto">
          {filtered.map((item, i) => (
            <Link
              key={i}
              href={`/news/${item.slug}`}
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <article
                style={{
                  display: "flex",
                  gap: "40px",
                  padding: "40px 0",
                  borderBottom: "1px solid rgba(255,255,255,.12)",
                  alignItems: "flex-start",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const img = (e.currentTarget as HTMLElement).querySelector("img");
                  if (img) img.style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  const img = (e.currentTarget as HTMLElement).querySelector("img");
                  if (img) img.style.transform = "scale(1)";
                }}
              >
                {/* Image */}
                <div
                  style={{
                    flex: "0 0 280px",
                    height: "190px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    backgroundColor: "#1C2B1A",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.4s ease",
                    }}
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: "12px",
                      color: "#CAA45B",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      display: "block",
                      marginBottom: "10px",
                    }}
                  >
                    {categoryLabels[item.category]}
                  </span>

                  <h2
                    className="font-serif text-[#E8F0E8]"
                    style={{
                      fontSize: "22px",
                      fontWeight: 400,
                      lineHeight: 1.3,
                      margin: "0 0 14px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.title}
                  </h2>

                  <p
                    className="font-sans"
                    style={{
                      fontSize: "15px",
                      color: "rgba(200,220,200,.62)",
                      lineHeight: 1.6,
                      margin: "0 0 16px",
                    }}
                  >
                    {item.description}
                  </p>

                  <span
                    className="font-sans"
                    style={{
                      fontSize: "13px",
                      color: "#6B8C64",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {item.date}
                  </span>
                </div>
              </article>
            </Link>
          ))}

          {filtered.length === 0 && (
            <div style={{ padding: "60px 0", textAlign: "center" }}>
              <p className="font-sans" style={{ fontSize: "16px", color: "#6B8C64" }}>
                Нет новостей в этой категории
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
