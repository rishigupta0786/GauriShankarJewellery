import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
const allura = Allura({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-allura",
});

export const metadata: Metadata = {
  title: {
    default: "Gauri Shankar Jewellers — Fine Jewellery Since 1951",
    template: "%s · Gauri Shankar Jewellers",
  },
  description:
    "Four generations of trust in gold and silver jewellery. Explore handcrafted collections from Gauri Shankar Jewellers, Mahrajganj, Ghazipur.",
};

export const viewport: Viewport = { themeColor: "#0a0807" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${allura.variable}`}
    >
      <body className="bg-night min-h-screen text-ivory antialiased [background-attachment:fixed]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
