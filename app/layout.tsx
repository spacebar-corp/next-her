import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Next Chapter AI — AI와 함께 나의 다음 일을 시작한다",
  description:
    "미국에 사는 한인 엄마를 위한 6주 AI 창업 실행 프로그램. 매일 15분, 내 경험을 작은 비즈니스로 바꿉니다.",
  openGraph: {
    title: "My Next Chapter AI",
    description: "AI와 함께 나의 다음 일을 시작한다 — 6주 실행 프로그램",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
