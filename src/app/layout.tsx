import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/carousel/styles.css';
import 'react-toastify/dist/ReactToastify.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../../public/developments.css'


import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { ToastContainer } from 'react-toastify';
import Header from "@/components/Header";
import CTA from "@/components/CTA";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});


export const metadata: Metadata = {
  title: "Farmers' Konnect - Transforming Farming through Contract Farming for Oil Crops",
  description: "Explore the world of contract farming, sustainable investments, and the future of canola farming with Farmers' Konnect. Secure your future with premium farming opportunities.",
  keywords: "contract farming, oil crops, canola farming, sustainable farming, agriculture investment, Farmers' Konnect, agricultural opportunities, canola oil, farming future"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <MantineProvider >
          <ModalsProvider>
            <Header />
            <CTA />
            {children}
          </ModalsProvider>
        </MantineProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
