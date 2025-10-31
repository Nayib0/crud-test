import type { Metadata } from "next";
import "./globals.css";
import Navbarfooter from "@/Navbar-footer" 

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
        <Navbarfooter>{children}</Navbarfooter>
      </body>
    </html>
  );
}
