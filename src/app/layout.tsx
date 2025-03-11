import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "../providers/providers";
import { Inter } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SolanaLauncher - Create and Manage Solana Tokens",
  description:
    "Launch your own Solana token with ease using SolanaLauncher. Create, mint, and manage tokens on the Solana blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Header />

          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
