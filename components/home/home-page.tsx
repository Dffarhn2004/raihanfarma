"use client";

import { useState } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ArticlesTeaser } from "@/components/home/articles-teaser";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HomeLocation } from "@/components/home/home-location";
import { HomeServices } from "@/components/home/home-services";
import { MobileCta } from "@/components/home/mobile-cta";
import { PharmacyJsonLd } from "@/components/home/pharmacy-json-ld";
import { TeamSchedule } from "@/components/home/team-schedule";
import type { ArticleSummary } from "@/lib/article-types";

type HomePageProps = {
  latestArticles: ArticleSummary[];
};

export function HomePage({ latestArticles }: HomePageProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="homepage-redesign">
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        onCloseMenu={() => setMenuOpen(false)}
        homeHref="#beranda"
      />
      <Hero />
      <HomeServices />
      <TeamSchedule />
      <ArticlesTeaser articles={latestArticles} />
      <Faq />
      <HomeLocation />
      <Footer homeHref="#beranda" />
      <MobileCta />
      <PharmacyJsonLd />
    </main>
  );
}
