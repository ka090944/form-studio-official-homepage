import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORM STUDIO | Ideas into Form.",
  description:
    "札幌を拠点に全国対応。個人事業主・小規模店舗向けのホームページ企画、デザイン、制作を行うFORM STUDIO。",
  metadataBase: new URL("https://form-studio-official-homepage.vercel.app"),
  openGraph: {
    title: "FORM STUDIO | Ideas into Form.",
    description: "想いを、伝わるカタチへ。",
    type: "website",
    locale: "ja_JP",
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
