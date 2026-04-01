import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BizPlan Wizard - 디지플래닛 사업계획서 작성 도우미",
  description: "디지플래닛 PSMT 방식으로 창업 지원사업 사업계획서를 AI와 함께 작성하세요",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
