
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://form-studio-official-homepage.vercel.app"),

  title: {
    default: "FORM STUDIO｜札幌のホームページ制作・Webデザイン",
    template: "%s | FORM STUDIO",
  },

  description:
    "札幌を拠点に全国対応。個人事業主・小規模事業者向けのホームページ制作ならFORM STUDIO。事業の魅力が伝わるデザインと、スマートフォン対応・SEOを考慮したサイトを制作します。",

  applicationName: "FORM STUDIO",

  openGraph: {
    title: "FORM STUDIO｜札幌のホームページ制作",
    description:
      "札幌を拠点に全国対応。事業の魅力を伝えるホームページを制作します。",
    url: "https://form-studio-official-homepage.vercel.app",
    siteName: "FORM STUDIO",
    locale: "ja_JP",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
