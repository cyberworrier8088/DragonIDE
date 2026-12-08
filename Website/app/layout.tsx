import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "./components/Preloader";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DragonIDE - Lightweight Rust & Tauri code editor",
  description: "A small desktop code editor built with Rust and Tauri 2. 1.2 MB Windows installer, built-in terminal, git, phone mode, and AI autocomplete",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>

      <body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100">

        <CustomCursor/>
        <Preloader/>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}