import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Teddy Amalemba Anangwe | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer in Nairobi building React and Next.js interfaces, Java and Spring Boot services, REST API integrations, data-driven enterprise applications, and AI-enabled products.",
  keywords: [
    "Teddy Amalemba Anangwe",
    "Full-Stack Software Engineer",
    "Java",
    "Spring Boot",
    "REST APIs",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "AI applications",
    "Nairobi",
    "Kenya",
  ],
  authors: [{ name: "Teddy Anangwe", url: "https://teddyanangwe.netlify.app" }],
  creator: "Teddy Anangwe",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://teddyanangwe.netlify.app",
    siteName: "Teddy Anangwe Portfolio",
    title: "Teddy Amalemba Anangwe | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building enterprise applications, REST API integrations, data-driven systems, and AI-enabled products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teddy Amalemba Anangwe | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building enterprise applications, REST API integrations, data-driven systems, and AI-enabled products.",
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
      className={`${jakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
