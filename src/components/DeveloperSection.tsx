"use client";

export default function DeveloperSection() {

  return (
    <section
      id="developer"
      className="w-full"
      style={{ background: "#1C2B1A", padding: "80px 56px" }}
    >
      <div
        style={{
          display: "flex",
          gap: "80px",
          alignItems: "center",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* Left: image */}
        <div style={{ flex: "0 0 420px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/developer-bg.png"
            alt="Застройщик — Русский Запад"
            style={{
              width: "100%",
              borderRadius: "16px",
              display: "block",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Right: content */}
        <div style={{ flex: 1 }}>
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(22px, 2.5vw, 36px)",
              lineHeight: 1.3,
              color: "#CAA45B",
              letterSpacing: "1px",
              textTransform: "uppercase",
              margin: "0 0 40px",
              fontWeight: 400,
            }}
          >
            Застройщик поселка строительная компания&nbsp;«Русский Запад»,
            признанный лидер на рынке производства клееного бруса
          </h2>

          {/* Feature list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "44px" }}>
            {[
              "22-летняя история и безупречная репутация в сфере строительства",
              "Тысячи построенных домов в посёлках элитного, бизнес-класса Подмосковья и по всей России",
              "Собственное производство домов из клееного бруса на заводе полного цикла",
            ].map((text, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                <div
                  style={{
                    flexShrink: 0,
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "1px solid #CAA45B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#CAA45B",
                    fontSize: "18px",
                  }}
                >
                  ✓
                </div>
                <p
                  className="font-sans text-[#E8F0E8]"
                  style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingTop: "8px" }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://disk.360.yandex.ru/i/Hd5AWkIPTrueeA"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans"
            style={{
              display: "inline-block",
              background: "none",
              border: "1px solid #CAA45B",
              color: "#CAA45B",
              padding: "14px 36px",
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              cursor: "pointer",
              transition: "all 0.2s",
              borderRadius: "0",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#CAA45B";
              (e.currentTarget as HTMLAnchorElement).style.color = "#0F1A0E";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "none";
              (e.currentTarget as HTMLAnchorElement).style.color = "#CAA45B";
            }}
          >
            Скачать презентацию
          </a>
        </div>
      </div>

    </section>
  );
}
