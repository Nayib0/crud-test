"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaBox, FaSignOutAlt } from "react-icons/fa";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    if (!token) {
      router.push("/login");
    } else {
      setTimeout(()=>setUser(username || "Usuario"));
      setTimeout(()=> setIsLoading(false));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    router.push("/login");
  };

  if (isLoading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Bienvenido, {user} 👋
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            <FaSignOutAlt /> Cerrar sesión
          </button>
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <FaUser className="text-4xl text-blue-500 mb-2" />
            <h2 className="text-xl font-semibold">Usuarios</h2>
            <p className="text-gray-600">Registered user management</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <FaBox className="text-4xl text-green-500 mb-2" />
            <h2 className="text-xl font-semibold">Products</h2>
            <p className="text-gray-600">Inventory management</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <FaUser className="text-4xl text-purple-500 mb-2" />
            <h2 className="text-xl font-semibold">Profile</h2>
            <p className="text-gray-600">User configuration</p>
          </div>
        </div>
      </div>
    </div>
  );
}
