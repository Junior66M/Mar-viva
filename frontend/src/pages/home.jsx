import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from "../components/Layout";

export default function Portada({ onEnter }) {
  const [isLifted, setIsLifted] = useState(false);

  const handleEnter = () => {
    setIsLifted(true);
    if (onEnter) onEnter(); // Función opcional para redirigir/cambiar de vista
  };

  return (
    <div className="relative min-h-screen bg-[#040d1a] text-slate-100 font-sans antialiased overflow-hidden select-none">
      {/* Estilos dinámicos para animaciones */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.08); }
        }
        @keyframes subtleDrift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .wave-bg {
          background: radial-gradient(circle at 50% 30%, #0d2847 0%, #071526 60%, #030a14 100%);
        }
        .hero-glow {
          position: absolute;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(37, 99, 235, 0.08) 50%, transparent 70%);
          filter: blur(40px);
          animation: pulseGlow 6s ease-in-out infinite;
          pointer-events: none;
        }
        .shimmer-badge {
          background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.18), rgba(255,255,255,0.06));
          background-size: 200% 100%;
          animation: subtleDrift 4s ease infinite;
        }
        .cover-curtain {
          transition: transform 0.85s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.6s ease;
          will-change: transform, opacity;
        }
        .curtain-lifted {
          transform: translateY(-100%);
          opacity: 0.95;
          pointer-events: none;
        }
      `}</style>

      {/* PANTALLA DE PORTADA PRINCIPAL */}
      <section
        id="cover-overlay"
        className={`cover-curtain fixed inset-0 z-50 wave-bg flex flex-col justify-between items-center px-6 py-8 cursor-pointer overflow-hidden ${
          isLifted ? 'curtain-lifted' : ''
        }`}
        onClick={handleEnter}
        title="Haz clic para ingresar"
      >
        {/* Efectos luminosos de fondo */}
        <div className="hero-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Indicadores / Badges superiores (Sin cabecera de navegación) */}
        <div className="w-full max-w-6xl flex justify-between items-center relative z-10 pt-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#07172b] rounded-[14px] flex items-center justify-center text-cyan-400 text-xl">
                <i className="fa-solid fa-water"></i>
              </div>
            </div>
            <div>
              <span class="text-lg font-black tracking-wider text-white">MARVIVA</span>
              <span className="text-xs font-semibold text-cyan-400 block -mt-1 tracking-widest uppercase">Chimbote</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-sky-200/80">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <i className="fa-solid fa-location-dot text-cyan-400"></i> Bahía El Ferrol · Coishco · Nuevo Chimbote
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[11px] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> V.2026
            </span>
          </div>
        </div>

        {/* Contenido Central Hero */}
        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center my-auto py-6">
          <div className="shimmer-badge px-4 py-1.5 rounded-full border border-cyan-400/30 text-cyan-300 text-xs font-medium tracking-wide flex items-center gap-2 mb-6 backdrop-blur-md shadow-lg shadow-cyan-950/50">
            <i className="fa-solid fa-compass text-cyan-400 animate-spin" style={{ animationDuration: '12s' }}></i>
            <span>Tu portal náutico y meteorológico en tiempo real</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-5 text-white">
            El pulso del mar en tus manos, <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              antes de zarpar.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed mb-8 font-light">
            Monitorea el oleaje, vientos, pronóstico del clima y el estado oficial de la temporada de pesca con datos validados de{' '}
            <span className="text-cyan-300 font-medium">IMARPE</span> y <span className="text-cyan-300 font-medium">PRODUCE</span>.
          </p>

                
        <div className="group relative inline-flex items-center">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 opacity-75 blur-md group-hover:opacity-100 transition duration-300 group-hover:scale-105"></div>

        <Link
            to="/inicio"
            className="relative px-8 py-4 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-blue-500 text-white text-base font-bold shadow-2xl flex items-center gap-3.5 border border-sky-300/40 transform active:scale-95 transition-all"
        >
            <span>Ingresar a la Plataforma</span>

            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs group-hover:translate-x-1 transition-transform">
            <i className="fa-solid fa-arrow-up text-white"></i>
            </div>
        </Link>
        </div>
          <div className="mt-8 flex flex-col items-center text-slate-400 text-xs gap-2">
            <span className="tracking-wider uppercase text-[10px] text-slate-400/80 font-medium">
              Toca o haz clic para deslizar hacia arriba
            </span>
            <div className="w-5 h-8 border-2 border-slate-500/50 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>

        {/* Tarjetas de datos rápidos */}
        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-2">
          <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-400/40 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-lg">
              <i className="fa-solid fa-water"></i>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block">Oleaje Bahía El Ferrol</span>
              <span className="text-sm font-bold text-white flex items-center gap-2">
                0.8 m · Normal
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono">Favorable</span>
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-400/40 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 text-lg">
              <i className="fa-solid fa-fish"></i>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block">Temporada de Pesca</span>
              <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Faena de Anchoveta Abierta
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-400/40 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-lg">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block">Avisos a Capitanía</span>
              <span className="text-sm font-bold text-white">Puerto abierto a navegación menor</span>
            </div>
          </div>
        </div>

        {/* Footer sutil */}
        <div className="text-[11px] text-slate-500 text-center relative z-10 pt-2">
          © 2026 MarViva Chimbote · Desarrollado para la comunidad pesquera artesanal e industrial de la costa ancashina.
        </div>
      </section>
    </div>
  );
}