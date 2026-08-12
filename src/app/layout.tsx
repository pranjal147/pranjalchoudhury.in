import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { FluidCursor } from "@/components/FluidCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pranjal Choudhury — AI Engineer, ML Engineer, Forward Deployed Engineer",
  description:
    "I build agentic platforms and self-healing ML infrastructure that ship code, catch failures, and explain themselves — with no human in the loop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <SmoothScroll />
        <FluidCursor />
        {children}
      </body>
    </html>
  );
}
