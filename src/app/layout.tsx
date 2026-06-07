import type { Metadata } from "next";
import { Inter, Zilla_Slab, Bodoni_Moda, Fraunces, Outfit } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Background from "@/components/Background";
import ThemeTransitionWrapper from "@/components/ThemeTransitionWrapper";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const zilla = Zilla_Slab({
  variable: "--font-gonzaga",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-salina",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-gwen",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sharif Md. Arefin — CS Undergrad, University of Dhaka",
  description: "Portfolio of Sharif Md. Arefin — 1st-year Computer Science student at the University of Dhaka, competitive programmer, and eFootball enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${inter.variable} ${zilla.variable} ${bodoni.variable} ${fraunces.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Background />
          <ThemeTransitionWrapper>
            {children}
          </ThemeTransitionWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
