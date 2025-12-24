import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { InitialLoader } from "@/components/initial-loader";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Phan Duy Tam - Software Engineer | React & Next.js Portfolio",
  description:
    "Phan Duy Tam is a product-focused Software Engineer in Ho Chi Minh City specializing in React, Next.js, and TypeScript. Building scalable monorepo architectures and high-performance web applications.",
  keywords: [
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Full Stack Developer",
    "Monorepo",
    "Turborepo",
    "Frontend Engineer",
    "Vietnam",
    "Phan Duy Tam",
  ],
  authors: [{ name: "Phan Duy Tam" }],
  creator: "Phan Duy Tam",
  publisher: "Phan Duy Tam",
  generator: "Next.js",
  openGraph: {
    title: "Phan Duy Tam - Software Engineer | React & Next.js Portfolio",
    description:
      "Portfolio of Phan Duy Tam, a Software Engineer specializing in React, Next.js, and TypeScript. Explore case studies, experience, and technical skills.",
    url: "https://example.com",
    siteName: "Phan Duy Tam Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Phan Duy Tam - Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phan Duy Tam - Software Engineer | React & Next.js Portfolio",
    description:
      "Product-focused Software Engineer specializing in React ecosystem and scalable monorepo architectures.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://example.com",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <SmoothScrollProvider>
          <InitialLoader>{children}</InitialLoader>
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
