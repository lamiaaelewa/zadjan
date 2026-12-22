import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { Lora, Playfair_Display, Saira_Semi_Condensed, Tajawal } from "next/font/google";
import { isLocale, localeInfo, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

const lora = Lora({ variable: "--font-lora", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "700"] });
const saira = Saira_Semi_Condensed({ variable: "--font-saira", subsets: ["latin"], weight: ["500", "700"] });

const arabic = Tajawal({ variable: "--font-arabic", subsets: ["arabic", "latin"], weight: ["400", "500", "700"], preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: { default: dict.meta.title, template: `%s | ${dict.meta.siteName}` },
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={localeInfo[lang].dir}
      data-scroll-behavior="smooth"
      className={`${lora.variable} ${playfair.variable} ${saira.variable} ${lang === "ar" ? arabic.variable : ""} antialiased`}
    >
      <body>
        <ViewTransition default="page">{children}</ViewTransition>
      </body>
    </html>
  );
}
