import type { Metadata } from "next";
import { Cairo, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammad Al Ghareeb — Full Stack Developer",
  description:
    "Full Stack Developer with 4+ years of experience building scalable web applications with Next.js, Nest.js and the MERN stack.",
  keywords: [
    "Mohammad Al Ghareeb",
    "Full Stack Developer",
    "Next.js",
    "Nest.js",
    "MERN",
    "React",
    "Node.js",
  ],
  authors: [{ name: "Mohammad Al Ghareeb" }],
  openGraph: {
    title: "Mohammad Al Ghareeb — Full Stack Developer",
    description:
      "Full Stack Developer with 4+ years of experience building scalable web applications with Next.js, Nest.js and the MERN stack.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${grotesk.variable} ${cairo.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
