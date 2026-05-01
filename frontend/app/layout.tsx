import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Loader from "@/components/layout/loader";
import FloatingActions from "@/components/layout/floating-actions";
import { ConsultationProvider } from "@/components/providers/consultation-provider";
import ScrollToTop from "@/components/layout/scroll-to-top";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dhyana Vihari | Premium Spiritual Travel & Sacred Journeys",
  description: "Experience ultra-premium spiritual journeys, sacred pilgrimages, and divine meditation retreats with Dhyana Vihari Tours & Travel.",
  keywords: ["spiritual travel", "sacred pilgrimage", "meditation retreats", "luxury temple tours", "India spiritual tours"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <Loader />
        <ConsultationProvider>
          <ScrollToTop />
          <SmoothScrollProvider>
            <Navbar />
            <main>{children}</main>
            <FloatingActions />
            <Footer />
          </SmoothScrollProvider>
        </ConsultationProvider>
      </body>
    </html>
  );
}
