import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Flame,
  Wine,
  Clock,
  MapPin,
  Instagram,
  Facebook,
} from "lucide-react";
import Footer from "./components/Footer";

const ShotBarWebsite = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [glitchText, setGlitchText] = useState("SHOT BAR");

  useEffect(() => {
    const interval = setInterval(() => {
      const chars = "!<>-_\\/[]{}—=+*^?#________";
      const glitch = "LEVIP SHOT BAR"
        .split("")
        .map((char, i) =>
          Math.random() > 0.9
            ? chars[Math.floor(Math.random() * chars.length)]
            : char
        )
        .join("");
      setGlitchText(glitch);
      setTimeout(() => setGlitchText("SHOT BAR"), 1000);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const shots = [
    {
      name: "Toxic Waste",
      price: "4€",
      desc: "Vodka, Midori, succo lime",
      color: "lime",
    },
    {
      name: "Purple Haze",
      price: "5€",
      desc: "Gin, liquore viola, limone",
      color: "purple",
    },
    {
      name: "Black Death",
      price: "6€",
      desc: "Rum nero, sambuca, caffè",
      color: "black",
    },
    {
      name: "Punk's Not Dead",
      price: "5€",
      desc: "Tequila, chartreuse, agave",
      color: "lime",
    },
    {
      name: "Anarchy Shot",
      price: "4€",
      desc: "Jäger, energy drink, lime",
      color: "black",
    },
    {
      name: "Violet Riot",
      price: "5€",
      desc: "Vodka, liquore violetta, lampone",
      color: "purple",
    },
  ];

  const events = [
    { day: "Lunedì", event: "PUNK NIGHT - DJ Set", time: "22:00" },
    { day: "Mercoledì", event: "LADIES NIGHT - Shot gratis", time: "21:00" },
    { day: "Venerdì", event: "ROCK KARAOKE", time: "23:00" },
    { day: "Sabato", event: "UNDERGROUND PARTY", time: "22:00" },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-mono overflow-x-hidden">
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        
        @keyframes neon-flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
            text-shadow: 0 0 10px #0f0, 0 0 20px #0f0, 0 0 30px #0f0, 0 0 40px #0f0;
          }
          20%, 24%, 55% {
            text-shadow: none;
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .glitch {
          animation: glitch 0.6s infinite;
        }
        
        .neon-green {
          color: #0f0;
          text-shadow: 0 0 10px #0f0, 0 0 20px #0f0, 0 0 30px #0f0;
          animation: neon-flicker 3s infinite;
        }
        
        .neon-purple {
          color: #a020f0;
          text-shadow: 0 0 10px #a020f0, 0 0 20px #a020f0, 0 0 30px #a020f0;
        }
        
        .scan-lines {
          background: linear-gradient(
            transparent 50%,
            rgba(0, 255, 0, 0.03) 50%
          );
          background-size: 100% 4px;
          pointer-events: none;
        }

        .punk-border {
          border: 2px solid #0f0;
          box-shadow: 0 0 20px rgba(0, 255, 0, 0.5), inset 0 0 20px rgba(0, 255, 0, 0.1);
        }

        .shot-card {
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .shot-card:hover {
          transform: rotate(-2deg) scale(1.05);
          border-color: #a020f0;
          box-shadow: 0 0 30px rgba(160, 32, 240, 0.6);
        }

        .floating {
          animation: float 3s ease-in-out infinite;
        }

        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* Scan Lines Effect */}
      <div className="fixed inset-0 scan-lines pointer-events-none z-50"></div>
      <div className="fixed inset-0 bg-noise pointer-events-none z-40"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black bg-opacity-90 backdrop-blur-sm border-b-2 border-green-500 z-40 punk-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold neon-green tracking-wider">
            {glitchText}
          </h1>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-green-500"
          >
            {menuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>

          <div className="hidden md:flex gap-8">
            {["Home", "Menu", "Eventi", "Contatti"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item.toLowerCase())}
                className={`text-lg font-bold transition-all hover:text-purple-500 ${
                  activeSection === item.toLowerCase()
                    ? "neon-purple"
                    : "text-green-500"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t-2 border-green-500">
            {["Home", "Menu", "Eventi", "Contatti"].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveSection(item.toLowerCase());
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-green-500 hover:bg-purple-900 hover:text-purple-300 border-b border-green-900"
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-purple-900 via-black to-black opacity-50"></div>

        <div className="relative text-center z-10">
          <div className="floating">
            <Flame size={80} className="mx-auto text-green-500 mb-8" />
          </div>

          <h2 className="text-5xl md:text-8xl font-black mb-6 glitch">
            <span className="neon-green">LEVIP SHOT</span>{" "}
            <span className="neon-purple">BAR</span>
          </h2>

          <p className="text-xl md:text-3xl text-green-400 mb-8 font-bold">
            /// DOVE LA NOTTE DIVENTA LEGGENDA \\\
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => setActiveSection("menu")}
              className="px-8 py-4 bg-green-500 text-black font-bold text-xl hover:bg-purple-600 hover:text-white transition-all transform hover:scale-105 punk-border"
            >
              SCOPRI GLI SHOT
            </button>
            <button
              onClick={() => setActiveSection("eventi")}
              className="px-8 py-4 bg-purple-600 text-white font-bold text-xl hover:bg-green-500 hover:text-black transition-all transform hover:scale-105 punk-border"
            >
              EVENTI LIVE
            </button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-4 bg-linear-to-b from-black to-purple-950">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl md:text-6xl font-black text-center mb-16 neon-purple">
            /// SHOT MENU \\\
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shots.map((shot, idx) => (
              <div
                key={idx}
                className={`shot-card bg-black p-6 ${
                  shot.color === "lime"
                    ? "border-green-500"
                    : shot.color === "purple"
                    ? "border-purple-500"
                    : "border-white"
                }`}
              >
                <Wine
                  className={`mb-4 ${
                    shot.color === "lime"
                      ? "text-green-500"
                      : shot.color === "purple"
                      ? "text-purple-500"
                      : "text-white"
                  }`}
                  size={40}
                />

                <h4 className="text-2xl font-bold mb-2 text-white">
                  {shot.name}
                </h4>

                <p
                  className={`text-sm mb-3 ${
                    shot.color === "lime"
                      ? "text-green-400"
                      : shot.color === "purple"
                      ? "text-purple-400"
                      : "text-gray-400"
                  }`}
                >
                  {shot.desc}
                </p>

                <p className="text-3xl font-black neon-green">{shot.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-2xl text-purple-400 font-bold">
              + OLTRE 100 SHOT DISPONIBILI AL BAR +
            </p>
          </div>
        </div>
      </section>

      {/* Eventi Section */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-4xl md:text-6xl font-black text-center mb-16 neon-green">
            /// EVENTI SETTIMANALI \\\
          </h3>

          <div className="space-y-6">
            {events.map((event, idx) => (
              <div
                key={idx}
                className="punk-border bg-linear-to-r from-purple-950 to-black p-6 hover:from-purple-900 hover:to-black transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <Clock className="text-green-500" size={32} />
                    <div>
                      <h4 className="text-2xl font-bold text-purple-400">
                        {event.day.toUpperCase()}
                      </h4>
                      <p className="text-white text-lg">{event.event}</p>
                    </div>
                  </div>
                  <div className="text-3xl font-black neon-green">
                    {event.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contatti Section */}
      <section className="py-20 px-4 bg-linear-to-b from-black to-purple-950">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-6xl font-black mb-12 neon-purple">
            /// DOVE SIAMO \\\
          </h3>

          <div className="space-y-8">
            <div className="flex items-center justify-center gap-4 text-xl">
              <MapPin className="text-green-500" size={32} />
              <p className="text-white">Vicolo Pescatori 8, 31100 Treviso TV</p>
            </div>

            <div className="flex items-center justify-center gap-4 text-xl">
              <Clock className="text-purple-500" size={32} />
              <p className="text-white">Lun-Dom: 18:00 - 02:00</p>
            </div>

            <div className="flex justify-center gap-8 mt-12">
              <a
                href="https://www.instagram.com/levipshotbartreviso/"
                target="_blank"
                className="text-green-500 hover:text-purple-500 transition-colors"
              >
                <Instagram size={48} />
              </a>
              <a
                href="https://www.facebook.com/levipshotbartreviso"
                target="_blank"
                className="text-green-500 hover:text-purple-500 transition-colors"
              >
                <Facebook size={48} />
              </a>
            </div>

            <div className="mt-12 punk-border bg-black p-8">
              <p className="text-3xl font-black neon-green mb-4">PRENOTA ORA</p>
              <p className="text-xl text-white">📞 +39 333 123 4567</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ShotBarWebsite;
