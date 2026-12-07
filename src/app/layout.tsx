import type { Metadata } from "next";
import { DemoProvider } from "@/components/DemoProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEDION — 한국어 비대면 진료 시연 웹 앱",
  description:
    "Google Stitch 디자인 기반 MEDION 한국어 비대면 진료 반응형 웹 애플리케이션 (학교 과제 시연용)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@400;600;700&family=Instrument+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;600;700&family=Source+Code+Pro:wght@500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface-container-low text-light-on-surface antialiased min-h-screen">
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
