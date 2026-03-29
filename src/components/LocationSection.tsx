"use client";

export default function LocationSection() {
  return (
    <section id="location" className="w-full" style={{ background: "#1C2B1A" }}>
      {/* Header block */}
      <div
        style={{
          padding: "75px 56px 60px",
          background: "#1C2B1A",
        }}
      >
        <h2
          className="font-serif text-[#E8F0E8]"
          style={{
            fontSize: "clamp(42px, 5vw, 70px)",
            letterSpacing: "-2px",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Расположение
        </h2>

        <p
          className="font-sans text-[#E8F0E8]"
          style={{
            fontSize: "16px",
            lineHeight: 1.6,
            marginTop: "20px",
            maxWidth: "640px",
            opacity: 0.8,
          }}
        >
          Поселок имеет великолепную транспортную доступность из любого района
          Москвы! Близость к трассе М-12 позволяет быстро и комфортно добраться
          до поселка, избегая пробок.
        </p>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "60px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span
              className="font-serif text-[#E8F0E8]"
              style={{ fontSize: "48px", lineHeight: 1 }}
            >
              45
            </span>
            <span
              className="font-serif text-[#E8F0E8]"
              style={{ fontSize: "18px" }}
            >
              мин
            </span>
            <span
              className="font-sans text-[#E8F0E8]"
              style={{
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "1px",
                opacity: 0.65,
                marginLeft: "4px",
                alignSelf: "center",
              }}
            >
              от МКАД по трассе М-12
            </span>
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: "36px" }}>
          <a
            href="https://yandex.ru/maps/?rtext=~55.789765,38.880432&rtt=auto"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[#E8F0E8]"
            style={{
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              border: "1px solid #0F1A0E",
              padding: "14px 32px",
              display: "inline-block",
              textDecoration: "none",
              transition: "background-color 0.3s, color 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "#0F1A0E";
              (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = "#0F1A0E";
            }}
          >
            Построить маршрут
          </a>
        </div>
      </div>

      {/* Animated route map GIF */}
      <div style={{ width: "100%", lineHeight: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/location-map.gif"
          alt="Маршрут от МКАД до поселка Озеро Нажицы — 45 минут по М-12"
          style={{
            width: "100%",
            display: "block",
          }}
        />
      </div>
    </section>
  );
}
