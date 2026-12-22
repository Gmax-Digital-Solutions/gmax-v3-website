import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./immersive.css";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Cursor } from "@/components/site/Cursor";
import { MobileMenu } from "@/components/site/MobileMenu";
import { QuickNav } from "@/components/site/QuickNav";
import { SmoothScroll } from "@/components/site/SmoothScroll";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: "500", variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "GMAX Digital", template: "%s · GMAX Digital" },
  description:
    "Gmax Digital is a web development and lead generation agency. We create predictable revenue engines that take your business to the next level.",
};

export const viewport: Viewport = { themeColor: "#090A13" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <noscript>
          <style>{`.fx-root [data-load],.fx-root [data-reveal],.fx-root .wk{opacity:1!important;transform:none!important}.fx-root .w>span{transform:none!important}.fx-root .hero-media,.fx-root .hero-clip,.fx-root .hdr-clip{clip-path:none!important}.gx-curtain{display:none}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        {children}
        <QuickNav />
        <MobileMenu />
        <CookieBanner />
        <Cursor />
      </body>
    </html>
  );
}
