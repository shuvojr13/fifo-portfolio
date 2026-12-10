import type { Metadata } from "next";
import { Inter, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  PreferencesProvider,
  preferencesBootScript,
} from "@/lib/preferences";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DESH BANGLA SOLUTIONS — সফটওয়্যার ও ডিজাইন স্টুডিও",
  description:
    "প্রোডাক্ট ইঞ্জিনিয়ারিং, UX/UI, ব্র্যান্ড সিস্টেম ও ইলাস্ট্রেশন। DESH BANGLA SOLUTIONS এমন সফটওয়্যার ও ডিজাইন তৈরি করে যা বিশ্বাস অর্জন করে।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${inter.variable} ${notoBengali.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesBootScript }} />
      </head>
      <body
        className="bg-surface text-body-md text-on-surface flex min-h-full flex-col"
        suppressHydrationWarning
      >
        <PreferencesProvider>
          <SiteHeader />
          <main
            id="main"
            className="bg-surface min-h-[calc(100vh-160px)] w-full flex-1 pt-20"
          >
            {children}
          </main>
          <SiteFooter />
          <BackToTop />
        </PreferencesProvider>
      </body>
    </html>
  );
}
