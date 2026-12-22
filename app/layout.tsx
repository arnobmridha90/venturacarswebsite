import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./styles/site.css";
import "./styles/splide.css";
import "./styles/image-gallery.css";
import "./styles/extra.css";
import Navbar from "@/components/Navbar";
import ScrollTop from "@/components/ScrollTop";
import Analytics from "@/components/Analytics";
import { Analytics as VisitCounter } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";
import { BookingProvider } from "@/components/BookingContext";
import { SITE_URL } from "@/lib/site";
import organization from "@/content/live/_organization.json";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-poppins antialiased`}>
        <JsonLd data={organization} />
        <Analytics />
        {/* Counts every visit without cookies, so it does not wait for the cookie banner. Needs Web Analytics turned on in the Vercel project. */}
        <VisitCounter />
        <BookingProvider>
          <Navbar />
          {children}
          <ScrollTop />
        </BookingProvider>
      </body>
    </html>
  );
}
