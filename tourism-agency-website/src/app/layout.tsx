import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Turismo Agency - Tu Aventura Comienza Aquí",
  description: "Descubre y reserva tours y paquetes turísticos a los mejores destinos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        <main className="pt-20 bg-gray-50">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
