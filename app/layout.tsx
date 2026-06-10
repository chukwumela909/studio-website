import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const switzer = localFont({
  src: "../public/clone-assets/fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  weight: "100 900",
  display: "swap",
});

const bdo = localFont({
  src: "../public/clone-assets/fonts/BDOGrotesk-Variable.woff2",
  variable: "--font-bdo",
  weight: "100 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arqos® Studio — AI-driven design agency",
  description: "It's not just a studio. It's a design intelligence lab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${switzer.variable} ${bdo.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
