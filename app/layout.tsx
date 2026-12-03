import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import PageTransition from "@/components/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
  // Load weight range for the variable font
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abeerabujraiban.netlify.app"), // TODO: replace with your domain
  title: {
    default: "Abeer Abujraiban - Software Engineer & UI/UX Designer",
    template: "%s | Abeer Abujraiban",
  },
  description:
    "Portfolio of Abeer Abujraiban - a Software Engineering student at JUST (graduating June 2026) specialising in web development, Flutter/mobile apps, and UI/UX design. Based in Amman, Jordan.",
  keywords: [
    "Abeer Abujraiban",
    "Software Engineer",
    "UI/UX Designer",
    "Flutter Developer",
    "Frontend Developer",
    "Jordan",
    "JUST",
    "Portfolio",
  ],
  authors: [{ name: "Abeer Abujraiban", url: "mailto:Abeerfozan0@gmail.com" }],
  creator: "Abeer Abujraiban",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abeerabujraiban.netlify.app/",
    title: "Abeer Abujraiban - Software Engineer & UI/UX Designer",
    description:
      "Building digital experiences at the intersection of code and design.",
    siteName: "Abeer Abujraiban",
    // TODO: Add /public/og.png (1200×630 px) for rich link previews
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abeer Abujraiban Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abeer Abujraiban - Software Engineer & UI/UX Designer",
    description: "Building digital experiences at the intersection of code and design.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    // TODO: replace with a real favicon - drop favicon.ico + apple-touch-icon.png in /public/
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={`${inter.variable} ${fraunces.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
