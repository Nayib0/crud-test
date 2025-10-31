import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";


export const metadata: Metadata = {
  title: "Nayo's",
  description: "Agenda de contactos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
        <Navbar/>
        <main className="flex-grow container mx-auto px-4 py-6"> {children} </main>
        <Footer/>
      </body>
    </html>
  );
}
