import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import BackgroundMusic from "./components/BackgroundMusic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "optional",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "optional",
});


export const metadata: Metadata = {

  metadataBase: new URL("https://dragonide.app"),

  alternates: {
    canonical: "/",
  },

  title: "DragonIDE — Lightweight Code Editor",
  description:
    "DragonIDE is a lightweight desktop code editor built with Rust and Tauri. Write and run code, manage Git, search projects, and use an integrated terminal.",

  applicationName: "DragonIDE",

  keywords: [
    "DragonIDE",
    "code editor",
    "lightweight IDE",
    "Rust",
    "Tauri",
    "developer tools",
  ],

  openGraph: {
    title: "DragonIDE — Code without the weight",
    description:
      "A lightweight desktop editor with Git, terminal, project search, and code execution. Built with Rust and Tauri.",
    siteName: "DragonIDE",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "DragonIDE — Code without the weight",
    description:
      "A lightweight desktop code editor built with Rust and Tauri.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>

      <body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100">

        <Preloader />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
        <BackgroundMusic />
      </body>
    </html>
  );
}