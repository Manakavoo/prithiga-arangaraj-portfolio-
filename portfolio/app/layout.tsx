import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingScreen } from "@/components/loading-screen";
import { CustomCursor } from "@/components/cursor";
import { BackToTop } from "@/components/back-to-top";
import { portfolioData } from "@/data/portfolio";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const { name, role, subtitle, siteUrl, seoKeywords } = portfolioData;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${name} — ${role}`,
    template: `%s — ${name}`,
  },
  description: subtitle,
  keywords: seoKeywords,
  authors: [{ name }],
  creator: name,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
  type: "website",
  url: siteUrl,
  title: `${name} — ${role}`,
  description: subtitle,
  siteName: `${name} Portfolio`,
  },

  twitter: {
    card: "summary",
    title: `${name} — ${role}`,
    description: subtitle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LoadingScreen />
          <CustomCursor />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
