import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // AVIF first: noticeably smaller photos than the default WebP.
  images: { formats: ["image/avif", "image/webp"] },
};

export default withNextIntl(nextConfig);
