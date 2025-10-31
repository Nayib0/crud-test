"use client";

import { useState } from "react";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("reading data...");
  };
  return (
    <section
      className="min-h-screen flex items-center justify-center .bg-gradient-to-br from-blue-50 to-blue-100 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/foto-gratis/fondo-negro-abstracto-cuadricula-digital_53876-97647.jpg?semt=ais_hybrid&w=740&q=80')",
      }}
    >
      <div className="w-full max-w-sm bg-white/90 backdrop-blur-sm border border-blue-200 p-8 rounded-xl shadow-lg">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full text-xl font-bold">
            📇
          </div>
          <h2 className="text-2xl font-semibold mt-3 text-gray-800">Login</h2>
          <p className="text-sm text-gray-500">Access your contact manager</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="user"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              User
            </label>
            <input
              id="user"
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              placeholder="admin"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              placeholder="••••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </section>
  );
}
