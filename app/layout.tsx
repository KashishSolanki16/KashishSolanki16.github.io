import type { Metadata } from "next";
import {
  Space_Grotesk,
  Inter,
  Fraunces,
  DM_Sans,
  Lora,
  Nunito_Sans,
  Playfair_Display,
  Karla,
} from "next/font/google";
import "./globals.css";

// Bold & Colorful: punchy geometric display + clean body
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Warm & Approachable: friendly serif display + soft humanist body
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});
const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
  display: "swap",
});

// Extra pairings selectable in the Warm variant's Customize panel
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});
const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});
const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kashish Solanki · Product Marketing, Strategy & Ops",
  description:
    "Portfolio of Kashish Solanki. Product marketing, strategy, and operations across consumer tech, e-commerce, and B2B: positioning, go-to-market, and the execution behind it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${inter.variable} ${fraunces.variable} ${dmSans.variable} ${lora.variable} ${nunito.variable} ${playfair.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
