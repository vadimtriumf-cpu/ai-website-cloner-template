"use client";

import Image from "next/image";

const installmentRows = [
  { term: "до 1 года", rate: "0%" },
  { term: "до 2 лет", rate: "10%" },
];

const mortgageRows = [
  { name: "Семейная ипотека", rate: "6%", amount: "до 12 млн" },
  { name: "Рыночная ипотека", rate: "22%", amount: "до 18 млн" },
  {
    name: "Комбо ипотека (семейная + рыночная)",
    rate: "Средневзвешенная",
    amount: "до 30 млн",
  },
];

export default function TermsSection() {
  return (
    <section
      id="home__terms"
      className="w-full"
      style={{ backgroundColor: "#0F1A0E", padding: "80px 40px" }}
    >
      {/* Title */}
      <h2
        className="font-serif"
        style={{
          fontSize: "90px",
          color: "#CAA45B",
          letterSpacing: "-3px",
          lineHeight: 1.05,
          marginBottom: "60px",
        }}
      >
        Условия покупки
      </h2>

      {/* Two sub-sections */}
      <div className="flex gap-10">
        {/* Left: Рассрочка */}
        <div className="flex flex-1 gap-8">
          {/* Image */}
          <div className="relative w-1/2 overflow-hidden" style={{ minHeight: "360px" }}>
            <Image
              src="/images/lvc-arch1.png"
              alt="Рассрочка"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex w-1/2 flex-col justify-center">
            <h3
              className="font-serif text-white"
              style={{ fontSize: "35px", lineHeight: 1.2, marginBottom: "12px" }}
            >
              Рассрочка
            </h3>
            <p
              className="font-sans"
              style={{
                fontSize: "14px",
                color: "#CAA45B",
                marginBottom: "24px",
              }}
            >
              Первоначальный взнос 50%
            </p>

            {/* Installment table */}
            <div>
              {installmentRows.map((row, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between font-sans text-white"
                  style={{
                    fontSize: "14px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  <span>{row.term}</span>
                  <span>{row.rate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Ипотека */}
        <div className="flex flex-1 flex-col justify-center">
          <h3
            className="font-serif text-white"
            style={{ fontSize: "35px", lineHeight: 1.2, marginBottom: "12px" }}
          >
            Ипотека
          </h3>
          <p
            className="font-sans"
            style={{
              fontSize: "14px",
              color: "#CAA45B",
              marginBottom: "24px",
            }}
          >
            Первоначальный взнос 20%
          </p>

          {/* Table header */}
          <div
            className="flex font-sans uppercase"
            style={{
              fontSize: "12px",
              color: "#CAA45B",
              letterSpacing: "1px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <span className="flex-1" />
            <span style={{ width: "140px", textAlign: "right" }}>Ставка</span>
            <span style={{ width: "160px", textAlign: "right" }}>
              Сумма кредита, &#8381;
            </span>
          </div>

          {/* Mortgage rows */}
          {mortgageRows.map((row, index) => (
            <div
              key={index}
              className="flex items-center font-sans text-white"
              style={{
                fontSize: "14px",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <span className="flex-1">{row.name}</span>
              <span style={{ width: "140px", textAlign: "right" }}>
                {row.rate}
              </span>
              <span style={{ width: "160px", textAlign: "right" }}>
                {row.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
