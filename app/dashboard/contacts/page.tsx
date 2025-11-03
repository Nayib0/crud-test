"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AuthGuard from "@/app/components/authGuard";
import { ContactCard } from "@/app/components/contactCard";

const API_URL = "http://localhost:4000/contacts";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
}


export default function ContactsPage() {
  const [contact, setContact] = useState< Contact []>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await axios.get(API_URL);
        setContact(response.data);
      } catch (error) {
        console.error("Error loading contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading contacts...</p>;

  return (
    <AuthGuard>
      <div className="p-8 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          My Contacts
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contact.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}
