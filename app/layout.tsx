
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORM STUDIO | Web Design & Creative Studio",
  description:
    "想いを、伝わるカタチに。FORM STUDIOは個人事業主様や小規模店舗様を中心に、事業の魅力を引き出すホームページを制作します。",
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
