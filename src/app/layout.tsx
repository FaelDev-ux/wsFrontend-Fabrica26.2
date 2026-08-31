import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ominipedia",
  description: "Projeto de estudo com Next.js e TypeScript.",
  icons: {
    icon: "/images/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={geistSans.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
