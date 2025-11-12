import React from "react";
import { PenSquare, LogIn, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Home = () => {
  const { user, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async () => {
    await signInWithGoogle();
    navigate("/notepad");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white relative overflow-hidden">
      {/* Floating Gradient Circles */}
      <div className="absolute w-72 h-72 bg-pink-400 opacity-30 blur-3xl top-10 left-10 rounded-full animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-yellow-300 opacity-20 blur-3xl bottom-10 right-10 rounded-full animate-pulse"></div>

      {/* Hero Section */}
      <header className="z-10 text-center space-y-4 px-6">
        <div className="flex justify-center items-center gap-3">
          <PenSquare className="w-12 h-12 text-yellow-300 drop-shadow-lg animate-bounce" />
          <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-lg">
            Smart Notes
          </h1>
        </div>

        <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Your personal offline & online notebook — simple, secure, and
          lightning fast. Take notes, sync automatically, and never lose an idea.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-5">
          {!user ? (
            <>
              <button
                onClick={handleAuth}
                className="bg-white text-purple-700 font-semibold px-8 py-3 rounded-2xl shadow-lg hover:scale-105 hover:bg-gray-100 transition-transform flex items-center gap-2"
              >
                <LogIn size={20} /> Login
              </button>

              <button
                onClick={handleAuth}
                className="bg-yellow-300 text-purple-900 font-semibold px-8 py-3 rounded-2xl shadow-lg hover:scale-105 hover:bg-yellow-400 transition-transform flex items-center gap-2"
              >
                <UserPlus size={20} /> Sign Up
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/notepad")}
              className="bg-emerald-400 text-white font-semibold px-8 py-3 rounded-2xl shadow-lg hover:bg-emerald-500 hover:scale-105 transition-transform"
            >
              Go to Notes →
            </button>
          )}
        </div>
      </header>

      {/* Features Section */}
      <section className="z-10 mt-20 grid sm:grid-cols-3 gap-6 max-w-5xl px-6">
        {[
          {
            title: "📝 Offline Ready",
            desc: "Take notes anywhere — even without internet. Automatically syncs later.",
          },
          {
            title: "🔐 Secure Login",
            desc: "Protected with Google authentication for your privacy & data safety.",
          },
          {
            title: "🎨 Sleek UI",
            desc: "A smooth, modern interface built with TailwindCSS and animations.",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/20 hover:scale-105 transition-transform"
          >
            <h3 className="text-2xl font-bold text-yellow-300 mb-2">
              {f.title}
            </h3>
            <p className="text-white/90">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="z-10 mt-16 text-sm text-white/80">
        Built with 💜 by <span className="font-semibold">Detz Global Pvt Ltd</span>
      </footer>
    </div>
  );
};

export default Home;
