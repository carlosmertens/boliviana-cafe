import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { HomeHero } from "@/components/HomeHero";
import { HomeSections } from "@/components/HomeSections";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: "", namespace: "metadata" });
}

export default function Home() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        <HomeHero />
        <HomeSections />
      </main>
    </>
  );
}
