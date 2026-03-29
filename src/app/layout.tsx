import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const wermut = localFont({
  src: [
    { path: "../../public/fonts/Wermut-Regular.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-wermut",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Озеро Нажицы — уникальный клубный поселок бизнес-класса в 50 метрах от воды",
  description: "Клубный поселок бизнес-класса Озеро Нажицы — дома у воды и леса от 13,1 млн \u20BD. 45 минут от МКАД по М-12.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${montserrat.variable} ${wermut.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
