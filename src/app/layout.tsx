import type { Metadata } from "next";
import { Outfit, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/content";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rs2000tax.com"),
  title: {
    default: "Tax Planning | Tax Preparation | RS2000 Tax Consultants",
    template: "%s | RS2000 Tax Consultants",
  },
  description: site.description,
  keywords: [
    "Trucking Industry",
    "Business Industry",
    "Farming Industry",
    "Tax Planning",
    "Tax Preparation",
    "Full Service Accounting",
    "Personal Insurance",
    "Southern Ontario Tax Consultants",
    "London Tax Consultants",
    "Hamilton Tax Consultants",
    "Toronto Tax Consultants",
    "Ottawa Tax Consultants",
    "Niagara Tax Consultants",
    "HST Credits",
    "Partnership Tax",
    "Incorporation Tax",
    "In-Home Service Tax Consulting",
    "On-Location Tax Services",
  ],
  openGraph: {
    title: "RS2000 Tax Consultants",
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_CA",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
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
      className={`${outfit.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
