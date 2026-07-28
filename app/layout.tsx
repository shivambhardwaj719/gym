import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "APEX ELITE | Luxury Cinematic Fitness & High-Performance Club",
  description:
    "Forge your strongest self at APEX ELITE. Luxury athletic training, 3D equipment showroom, interactive muscle anatomy analytics, and private high-performance coaching.",
  keywords: [
    "luxury gym",
    "personal training",
    "3d fitness app",
    "bodybuilding",
    "crossfit arena",
    "apex elite",
    "fitness club",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable} dark scroll-smooth scroll-pt-28`} suppressHydrationWarning>
      <body className="bg-[#09090B] text-gray-100 min-h-screen antialiased selection:bg-[#C1121F] selection:text-white" suppressHydrationWarning>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

