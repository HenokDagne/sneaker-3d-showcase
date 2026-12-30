import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StoreProvider } from "@/context/StoreContext";
import { ThemeProvider } from "@/context/ThemeContext";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SOLEX // Premium 3D Sneaker Store & AERIS Archive",
  description:
    "Unleash your sole power. Step into a world of style, comfort, and innovation with interactive Three.js 3D sneakers and Lenis smooth scroll.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[var(--bg-page)] text-[var(--text-primary)]">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Suspense fallback={null}>
              <StoreProvider>{children}</StoreProvider>
            </Suspense>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
