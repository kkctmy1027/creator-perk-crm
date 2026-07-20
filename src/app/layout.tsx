import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creator Perk CRM",
  description:
    "個人クリエイター向けの歌推し特典管理CRM。noteリンク、配布状況、個別メッセージを管理します。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

