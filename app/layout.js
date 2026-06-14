import {
  Playfair_Display,
  Inter,
  Noto_Serif_Telugu,
  Noto_Sans_Telugu,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const teluguSerif = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu-serif",
  display: "swap",
});

const teluguSans = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    "https://manikantabaliji.github.io/baliji-family-legacy"
  ),
  title: "Baliji Family Legacy — A Story of Service, Tradition, Love and Family",
  description:
    "A premium tribute to Sri Baliji Sriramurthy & Smt. Baliji Ammaji, the heart of Balijipalem — a story of service, tradition, faith, farming and family.",
  keywords: [
    "Baliji Family",
    "Balijipalem",
    "Baliji Sriramurthy",
    "Baliji Ammaji",
    "Andhra Pradesh village",
    "family legacy",
    "village heritage",
  ],
  authors: [{ name: "Baliji Manikanta" }],
  openGraph: {
    title: "Baliji Family Legacy",
    description:
      "A Story of Service, Tradition, Love and Family — the heart of Balijipalem.",
    images: [
      "https://manikantabaliji.github.io/baliji-family-legacy/images/family.jpeg",
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baliji Family Legacy",
    description: "A Story of Service, Tradition, Love and Family.",
    images: [
      "https://manikantabaliji.github.io/baliji-family-legacy/images/family.jpeg",
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#1B5E20",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${teluguSerif.variable} ${teluguSans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
