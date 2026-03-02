import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import Header from '@/components/Header';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'], 
  weight: ['300', '400', '500', '700', '900'], 
  display: 'swap',
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: "Scalable – The Best Website Ever",
  description: "Fast blockchain security and unlimited speeds.",
  openGraph: {
    title: "Scalable Blockchain",
    description: "120K TPS and security.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
