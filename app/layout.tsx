import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORM STUDIO｜ホームページ制作",
  description:
    "札幌を拠点に全国対応。事業の魅力や想いが伝わるホームページを制作するFORM STUDIOです。",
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
