import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CallSpark - AI Phone Answering for Home Service Contractors",
  description: "Never miss a lead again. 24/7 AI receptionist that answers calls, qualifies leads, and instantly notifies you. Perfect for HVAC, plumbing, and electrical contractors.",
  keywords: ["AI phone answering", "HVAC answering service", "plumber answering service", "contractor phone service", "24/7 call answering"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
