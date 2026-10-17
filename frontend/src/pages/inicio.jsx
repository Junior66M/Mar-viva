import React from 'react';
import Layout from "../components/Layout";

export default function Inicio() {
  return (
    <Layout>
      <div className="bg-[#eef3f8] text-slate-800 antialiased min-h-screen flex flex-col justify-between font-['Plus_Jakarta_Sans',sans-serif]">
        
        {/* 1. HERO / BARRA DE LOCALIDADES */}
        <section className="bg-[#0b2035] text-white pt-6 pb-12 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400 block mb-1">
                  Plataforma de Información Costera
                </span>
                <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
                  <span>¡Hola, Bienvenido!</span>
                  <span className="text-2xl">👋</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Selecciona una zona o visualiza el reporte general en tiempo real.
                </p>
              </div>

              {/* Widget de Fecha / Hora / Estado API */}
              <div className="bg-[#122b45]/80 border border-slate-700/60 rounded-xl px-5 py-3 shadow-lg flex flex-col items-end">
                <div className="text-xs text-slate-300">Zona horaria: Perú (UTC-5)</div>
              </div>
            </div>

            {/* Selector de Localidades */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex items-center space-x-2">
                <button className="bg-white text-slate-900 font-bold text-xs px-4 py-1.5 rounded-full shadow flex items-center space-x-1.5">
                  <span className="text-rose-500 font-bold">📍</span>
                  <span>Chimbote</span>
                </button>
                <button className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-medium px-4 py-1.5 rounded-full border border-slate-700 transition">
                  Coishco
                </button>
                <button className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-medium px-4 py-1.5 rounded-full border border-slate-700 transition">
                  Nuevo Chimbote
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CONTENIDO PRINCIPAL (CASCARÓN PARA TUS MÓDULOS DE API) */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 flex-1 w-full space-y-6">
          
          {/* Contenedor de Métricas Rápidas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 min-h-[90px] flex flex-col justify-center">
              <span className="text-xs text-slate-400 font-semibold uppercase">Oleaje (API)</span>
              <div className="text-xl font-bold text-slate-800 mt-1">-- m</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 min-h-[90px] flex flex-col justify-center">
              <span className="text-xs text-slate-400 font-semibold uppercase">Viento (API)</span>
              <div className="text-xl font-bold text-slate-800 mt-1">-- km/h</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 min-h-[90px] flex flex-col justify-center">
              <span className="text-xs text-slate-400 font-semibold uppercase">Temperatura (API)</span>
              <div className="text-xl font-bold text-slate-800 mt-1">-- °C</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 min-h-[90px] flex flex-col justify-center">
              <span className="text-xs text-slate-400 font-semibold uppercase">Temporada (API)</span>
              <div className="text-xl font-bold text-emerald-600 mt-1">--</div>
            </div>
          </div>

          {/* Columnas Principales */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between min-h-[300px]">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Estado del Mar</h3>
                <p className="text-xs text-slate-400 italic">Espacio listo para integrar tu componente o llamada API de mareas.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between min-h-[300px]">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Clima en Tiempo Real</h3>
                <p className="text-xs text-slate-400 italic">Espacio listo para integrar tu componente del clima.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between min-h-[300px]">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Temporada / PRODUCE</h3>
                <p className="text-xs text-slate-400 italic">Espacio listo para conectar el estado de pesca del backend.</p>
              </div>
            </div>

          </div>

        </main>

      </div>
    </Layout>
  );
}