import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Emilie Sofie Fosmo | Portfolio",
  description:
    "Emilie Sofie Fosmo's portfolio showcasing frontend projects, skills, and experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${poppins.className} bg-background text-text`}>
        <Header />
        {children}
        <Footer />
        <Script
          src="https://kit.fontawesome.com/309152690f.js"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
