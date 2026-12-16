import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/providers/TransitionProvider";
import { HashScroll } from "@/components/HashScroll";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elvis Mboya",
  description: "Your website description",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <TransitionProvider>
          <HashScroll />
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}