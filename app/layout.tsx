import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from 'next/font/google';
import "./globals.css";
import "./material-overrides.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "二手交易平台 - 安全可靠的闲置物品交易",
  description: "专业的二手交易平台，提供安全担保交易、实名认证、7天退换货服务。买卖二手商品，让闲置物品找到新主人。",
  keywords: "二手交易,闲置物品,二手市场,买卖平台,安全交易",
  authors: [{ name: "SecondHand Platform Team" }],
  openGraph: {
    title: "二手交易平台 - 安全可靠的闲置物品交易",
    description: "让闲置物品找到新主人，买卖更放心",
    type: "website",
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#FF6B35',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
