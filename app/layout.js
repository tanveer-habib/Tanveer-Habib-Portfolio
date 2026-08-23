import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://tanveerhabib.dev"; // TODO: replace with your real domain once deployed

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tanveer Habib | Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in Next.js, React, Node.js, and modern web applications. Explore my projects and services.",
  keywords: [
    "Tanveer Habib",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer",
    "Web Developer Pakistan",
  ],
  authors: [{ name: "Tanveer Habib" }],
  openGraph: {
    title: "Tanveer Habib | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Next.js, React, Node.js, and modern web applications. Explore my projects and services.",
    url: siteUrl,
    siteName: "Tanveer Habib",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1024,
        height: 1024,
        alt: "Tanveer Habib, Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanveer Habib | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Next.js, React, Node.js, and modern web applications.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body bg-bg text-ink antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-accent focus:text-bg focus:px-4 focus:py-2 focus:rounded-md focus:font-medium">
          Skip to content
        </a>
        <Toaster />
        {children}
      </body>
    </html>
  );
}
