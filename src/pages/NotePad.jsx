import React from "react";
import { LogOut, StickyNote } from "lucide-react";
import useAuth from "../hooks/useAuth";

const NotePad = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-400 to-pink-600 text-white text-center">
        <p className="text-xl mb-4">You must log in to access your notes.</p>
        <a
          href="/"
          className="bg-white text-red-600 px-5 py-2 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          Go to Home
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <StickyNote className="w-8 h-8 text-yellow-300" />
          My Notes
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition flex items-center gap-2"
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      <textarea
        placeholder="Start typing your thoughts..."
        className="w-full min-h-[60vh] p-6 rounded-2xl text-gray-800 text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-300 bg-white/90"
      ></textarea>
    </div>
  );
};

export default NotePad;
