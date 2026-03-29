"use client";

const cards = [
  { image: "/images/premium-bath.jpg", label: "Собственный пляж" },
  { image: "/images/premium-hotels.jpg", label: "Зона отдыха" },
  { image: "/images/premium-spa.jpg", label: "SPA, Банный комплекс" },
  { image: "/images/premium-restaurants.jpg", label: "Прогулочные маршруты" },
  { image: "/images/premium-beach.jpg", label: "Лодочная станция" },
  { image: "/images/premium-yacht.jpg", label: "Зона рыбалки" },
  { image: "/images/premium-equestrian.jpg", label: "Детский городок" },
  { image: "/images/premium-ski.jpg", label: "Фестивальная площадка" },
  { image: "/images/premium-sports.jpg", label: "Универсальная спортивная площадка" },
  { image: "/images/premium-kids.jpg", label: "Мини-кафе и детский развлекательный центр" },
];

export default function PremiumSection() {
  return (
    <section className="w-full bg-[#0A0F0A]" style={{ padding: "80px 40px" }}>
      {/* Title */}
      <div className="mb-12">
        <h2
          className="font-serif"
          style={{
            fontSize: "70px",
            color: "#E8F0E8",
            letterSpacing: "-2px",
            lineHeight: 1.05,
          }}
        >
          Инфраструктура поселка
        </h2>
        <p
          className="mt-2.5 font-sans"
          style={{
            fontSize: "16px",
            color: "#E8F0E8",
            lineHeight: 1.6,
          }}
        >
          Идеальный баланс загородного уединения и развитой инфраструктуры
        </p>
      </div>

      {/* Image Grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="group relative overflow-hidden"
            style={{
              height: "300px",
              backgroundImage: `url(${card.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)",
              }}
            />
            {/* Label */}
            <span
              className="absolute bottom-0 left-0 font-sans uppercase text-white"
              style={{
                fontSize: "14px",
                letterSpacing: "1px",
                padding: "20px",
              }}
            >
              {card.label}
            </span>
          </div>
        ))}
      </div>

      {/* Video about the project */}
      <div className="mt-16">
        <h3
          className="font-serif mb-6"
          style={{
            fontSize: "32px",
            color: "#E8F0E8",
            letterSpacing: "-1px",
          }}
        >
          Видео о поселке
        </h3>
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingBottom: "56.25%",
            borderRadius: "8px",
            overflow: "hidden",
            backgroundColor: "#000",
          }}
        >
          <iframe
            src="https://vkvideo.ru/video_ext.php?oid=-218325510&id=456239247&hd=2"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
            allowFullScreen
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
          />
        </div>
      </div>
    </section>
  );
}
