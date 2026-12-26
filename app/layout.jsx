import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

export const metadata = {
  title: {
    default: "Ravi Raushan Kumar · Data Scientist & ML Engineer",
    template: "%s · Ravi Raushan Kumar",
  },
  description:
    "Portfolio of Ravi Raushan Kumar—applied AI researcher and ML engineer working across agentic systems, forecasting, NLP, quantitative finance, and MLOps.",
  keywords: [
    "Ravi Raushan Kumar",
    "data scientist",
    "machine learning engineer",
    "AI portfolio",
    "MLOps",
  ],
  authors: [{ name: "Ravi Raushan Kumar" }],
  creator: "Ravi Raushan Kumar",
  robots: { index: true, follow: true },
};

// Load Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
  <html lang="en">
    <body
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
    {children}
    </body>
  </html>
  );
}
