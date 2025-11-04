"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Inicio" },
    { href: "dashboard/contacts", label: "Contactos" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold color-red.500">📒 Agenda</h1>
        <ul className="flex gap-4">
          {links.map((link) => (
            <li key={link.href} >
              <Link
                href={link.href}
                className={`hover:text-blue-600 ${
                  pathname === link.href ? "text-blue-600 font-medium" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
