import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Teddy Anangwe | Full Stack Software Developer",
  description:
    "Full-Stack Software Developer specializing in front-end development, REST APIs, and database management. Building high-quality, scalable solutions with modern technologies.",
  keywords: [
    "Teddy Anangwe",
    "Full Stack Developer",
    "Software Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Java",
    "SpringBoot",
    "Nairobi",
    "Kenya",
  ],
  authors: [{ name: "Teddy Anangwe", url: "https://teddyanangwe.netlify.app" }],
  creator: "Teddy Anangwe",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://teddyanangwe.netlify.app",
    siteName: "Teddy Anangwe Portfolio",
    title: "Teddy Anangwe | Full Stack Software Developer",
    description:
      "Full-Stack Software Developer specializing in front-end development, REST APIs, and database management.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teddy Anangwe | Full Stack Software Developer",
    description:
      "Full-Stack Software Developer specializing in front-end development, REST APIs, and database management.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
