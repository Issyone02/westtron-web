import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "WESTTRON Engineering Services Ltd | Oil & Gas Engineering Nigeria",
  description: "Premier indigenous oil and gas service provider in Nigeria. Electrical instrumentation, procurement, HV systems, and general contracting.",
  keywords: "oil and gas engineering Nigeria, electrical instrumentation, WESTTRON, NMDPRA certified, NUPRC permit",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-neutral-light text-neutral-dark">
        {children}
      </body>
    </html>
  );
}