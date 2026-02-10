import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import NavBar from "@/components/navbar";
import { Geist } from "next/font/google";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orizon Robotics — Autonomous Mobile Robots & AI Robotic Arms",
  description:
    "Orizon Robotics delivers modular AMR platforms and AI-powered robotic arms for logistics, manufacturing, healthcare, airports, and facility management. Enterprise-grade automation, built to scale.",
  keywords: [
    "AMR",
    "autonomous mobile robot",
    "robotic arm",
    "warehouse automation",
    "logistics robot",
    "industrial robot",
    "AI robotics",
    "fleet management",
    "RaaS",
  ],
  openGraph: {
    title: "Orizon Robotics — Autonomous Mobile Robots & AI Robotic Arms",
    description:
      "Modular AMR platforms and AI-powered robotic arms for enterprise automation at scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} antialiased`}>
        <Providers>
          <NavBar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
