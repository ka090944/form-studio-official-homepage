
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://form-studio-official-homepage.vercel.app"),

  title: {
    default: "FORM STUDIO｜札幌のホームページ制作・Webデザイン",
    template: "%s | FORM STUDIO",
  },

  description:
    "札幌を拠点に全国対応。個人事業主・中小企業向けに、事業の魅力や想いが伝わるホームページを制作するFORM STUDIOです。",

  applicationName: "FORM STUDIO",

  verification: {
    google: "AARHFJS9knDxQnMGvf5joNzVK6EP-nmgBB2RqSYkheo",
  },

  openGraph: {
    title: "FORM STUDIO｜札幌のホームページ制作",
    description:
      "事業の魅力や想いが伝わるホームページを。札幌を拠点に全国対応。",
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
