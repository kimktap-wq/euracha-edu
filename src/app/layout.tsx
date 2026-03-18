import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "우라차 에듀 | 온라인 수능 영어 정시 전문 학원",
  description: "녹화 강의 + 변형문제 + 1:1 피드백으로 수능 영어 1등급을 완성합니다. 언제 어디서든, 나만의 속도로.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKr.variable} font-sans antialiased text-gray-900 bg-white`}
      >
        {children}
      </body>
    </html>
  );
}
