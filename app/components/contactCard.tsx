import { FaUserAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

interface ContactCardProps {
  contact: {
    id: number;
    name: string;
    email: string;
    phone: string;
  };
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
      <div className="flex items-center mb-4">
        <FaUserAlt className="text-blue-500 mr-3" />
        <h2 className="text-xl font-semibold text-gray-800">{contact.name}</h2>
      </div>

      <p className="flex items-center text-gray-600 mb-1">
        <FaEnvelope className="text-gray-400 mr-2" /> {contact.email}
      </p>
      <p className="flex items-center text-gray-600">
        <FaPhoneAlt className="text-gray-400 mr-2" /> {contact.phone}
      </p>
    </div>
  );
}
