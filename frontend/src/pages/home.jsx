import React from 'react';
import Layout from "../components/Layout";

function Home() {
  return (
    <Layout>
      {/* BEGIN: HeroBanner */}
      <section className="bg-[#0b2035] text-white pt-6 pb-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Saludo e Información Principal */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400 block mb-1">
                Plataforma de Información Costera
              </span>
              <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
                <span>¡Hola!</span>
                <span className="text-2xl">👋</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Información del mar, clima y pesca en un solo lugar.
              </p>
            </div>

            {/* Widget Reloj y Fecha */}
            <div className="bg-[#122b45]/80 border border-slate-700/60 rounded-xl px-5 py-3 shadow-lg flex flex-col items-end">
              <div className="text-[11px] text-slate-300 flex items-center space-x-1.5">
                <svg className="w-3.5 h-3.5 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                </svg>
                <span>lunes, 12 de octubre de 2026</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center space-x-1 mt-0.5">
                <svg className="w-4 h-4 text-sky-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>09:42 p. m.</span>
              </div>
              <div className="flex items-center space-x-1 text-[10px] text-emerald-400 mt-0.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Datos actualizados</span>
              </div>
            </div>

          </div>

          {/* Selector de Localidades y Estado */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <button className="bg-white text-slate-800 text-xs font-bold px-4 py-1.5 rounded-full shadow flex items-center space-x-1.5 cursor-pointer">
                <span className="text-rose-500 font-bold">📍</span>
                <span>Chimbote</span>
              </button>
              <button className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-medium px-4 py-1.5 rounded-full border border-slate-700 transition cursor-pointer">
                Coishco
              </button>
              <button className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-medium px-4 py-1.5 rounded-full border border-slate-700 transition cursor-pointer">
                Nuevo Chimbote
              </button>
            </div>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-950/40 text-emerald-300 border border-emerald-800/50 text-xs px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="font-medium">Sistema en línea</span>
            </div>
          </div>
        </div>
      </section>
      {/* END: HeroBanner */}

      {/* BEGIN: MainContent */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 flex-1 w-full space-y-6">
        
        {/* Fila de Métricas Rápidas (4 Tarjetas) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Card 1: Oleaje */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center space-x-3 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 leading-tight">0.8 m</div>
              <div className="text-[11px] text-slate-500 font-medium">Altura significativa</div>
              <div className="text-[10px] text-slate-400">Oleaje</div>
            </div>
          </div>

          {/* Card 2: Viento */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center space-x-3 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 leading-tight">14 km/h</div>
              <div className="text-[11px] text-slate-500 font-medium">Del sur - SSO</div>
              <div className="text-[10px] text-slate-400">Viento</div>
            </div>
          </div>

          {/* Card 3: Clima / Temperatura */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center space-x-3 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 leading-tight">19 °C</div>
              <div className="text-[11px] text-slate-500 font-medium">Sensación 17 °C</div>
              <div className="text-[10px] text-slate-400">Temperatura</div>
            </div>
          </div>

          {/* Card 4: Lluvia */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center space-x-3 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 leading-tight">10 %</div>
              <div className="text-[11px] text-slate-500 font-medium">Probabilidad hoy</div>
              <div className="text-[10px] text-slate-400">Lluvia</div>
            </div>
          </div>

        </div>

        {/* Tres Columnas Principales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Columna 1: Estado del mar */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#0b2035] text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  <div>
                    <h3 className="font-bold text-sm">Estado del mar</h3>
                    <span className="text-[10px] text-slate-300">📍 Chimbote</span>
                  </div>
                </div>
                <span className="inline-flex items-center space-x-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Favorable</span>
                </span>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                    <span className="text-slate-400 block mb-1">🌊</span>
                    <span className="font-black text-slate-800 text-sm block">0.8 m</span>
                    <span className="text-[10px] text-slate-400 font-medium">Oleaje</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                    <span className="text-slate-400 block mb-1">💨</span>
                    <span className="font-black text-slate-800 text-sm block">14 km/h</span>
                    <span className="text-[10px] text-slate-400 font-medium">Viento</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                    <span className="text-sky-500 block mb-1 text-sm font-bold">ℹ</span>
                    <span className="font-bold text-slate-800 text-xs block">Moderada</span>
                    <span className="text-[10px] text-slate-400 font-medium">Marea</span>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="text-[11px] font-semibold text-slate-500 mb-2 block">Tendencia de oleaje (24 h)</span>
                  <div className="h-28 w-full bg-sky-50/50 rounded-lg p-2 relative flex flex-col justify-end">
                    <svg className="w-full h-20" preserveAspectRatio="none" viewBox="0 0 200 60">
                      <defs>
                        <linearGradient id="waveGradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35"></stop>
                          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0"></stop>
                        </linearGradient>
                      </defs>
                      <path d="M0,35 Q30,15 60,30 T120,25 T160,35 T200,28 L200,60 L0,60 Z" fill="url(#waveGradient)"></path>
                      <path d="M0,35 Q30,15 60,30 T120,25 T160,35 T200,28" fill="none" stroke="#0284c7" strokeWidth="2.5"></path>
                    </svg>
                    <div className="flex justify-between text-[9px] text-slate-400 mt-1 px-1">
                      <span>00h</span><span>03h</span><span>06h</span><span>09h</span><span>12h</span><span>15h</span><span>18h</span><span>21h</span><span>24h</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <a className="block w-full text-center py-2 px-3 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition" href="#">
                Ver información completa <span className="ml-1 text-slate-400">›</span>
              </a>
            </div>
          </div>

          {/* Columna 2: Clima */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#0b2035] text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  <div>
                    <h3 className="font-bold text-sm">Clima</h3>
                    <span className="text-[10px] text-slate-300">📍 Chimbote</span>
                  </div>
                </div>
                <div className="text-amber-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"></path></svg>
                </div>
              </div>

              <div className="p-6 text-center">
                <div className="text-5xl font-black text-slate-800 tracking-tight mb-1">
                  19°
                </div>
                <p className="text-xs text-slate-500 font-medium mb-6">
                  Parcialmente nublado · Sensación 17 °C
                </p>

                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center space-x-2.5">
                    <span className="text-slate-400">💨</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800">14 km/h</div>
                      <div className="text-[10px] text-slate-400">Viento Sur</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center space-x-2.5">
                    <span className="text-cyan-500">🌧</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800">10%</div>
                      <div className="text-[10px] text-slate-400">Prob. lluvia</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center space-x-2.5">
                    <span className="text-sky-500">💧</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800">78 %</div>
                      <div className="text-[10px] text-slate-400">Humedad</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center space-x-2.5">
                    <span className="text-indigo-400">👁</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800">12 km</div>
                      <div className="text-[10px] text-slate-400">Visibilidad</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <a className="block w-full text-center py-2 px-3 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition" href="#">
                Ver pronóstico completo <span className="ml-1 text-slate-400">›</span>
              </a>
            </div>
          </div>

          {/* Columna 3: Temporada de pesca */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#0b2035] text-white p-4 flex items-center space-x-2">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                <div>
                  <h3 className="font-bold text-sm">Temporada de pesca</h3>
                  <span className="text-[10px] text-slate-300">📍 Chimbote · Fuente: PRODUCE</span>
                </div>
              </div>

              <div className="p-6 flex flex-col items-center text-center">
                <div className="w-14 bg-slate-900 p-2.5 rounded-2xl shadow-inner flex flex-col items-center space-y-2 mb-4 border border-slate-700">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981] border border-emerald-300"></div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700"></div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700"></div>
                </div>
                <div className="flex items-center space-x-1.5 text-emerald-600 font-extrabold text-xl tracking-wide uppercase mb-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span>ABIERTA</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed px-4 max-w-xs">
                  Temporada de anchoveta vigente según Resolución PRODUCE N.º 0043-2024. Faenas autorizadas en horario diurno.
                </p>
              </div>
            </div>

            <div className="p-4 pt-0">
              <a className="block w-full text-center py-2 px-3 bg-[#0b2035] hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow transition" href="#">
                Ver detalles <span className="ml-1 text-slate-400">›</span>
              </a>
            </div>
          </div>

        </div>

        {/* Sección: Alertas Importantes */}
        <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <span className="text-amber-500 text-lg">🔔</span>
              <h2 className="font-bold text-slate-900 text-base">Alertas importantes</h2>
              <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                4 activas
              </span>
            </div>
            <a className="text-xs text-sky-600 hover:text-sky-700 font-semibold flex items-center" href="#">
              Ver todas <span className="ml-0.5">›</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            
            {/* Alerta 1 */}
            <div className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between hover:bg-slate-50/70 transition">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-sky-50 text-sky-600 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Oleaje moderado en Bahía El Ferrol</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Se esperan olas de hasta 1.5 m entre las 14:00 y 20:00 horas. Extremar precauciones.
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-md shrink-0 ml-2">
                Moderado
              </span>
            </div>

            {/* Alerta 2 */}
            <div className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between hover:bg-slate-50/70 transition">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Temporada de anchoveta abierta</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    PRODUCE confirma la apertura oficial de la primera temporada de pesca artesanal.
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-md shrink-0 ml-2">
                Informativo
              </span>
            </div>

            {/* Alerta 3 */}
            <div className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between hover:bg-slate-50/70 transition">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-rose-50 text-rose-600 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Vientos fuertes del sur esperados</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Vientos de hasta 28 km/h previstos esta tarde. Evaluar si sus condiciones lo ameritan.
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-md shrink-0 ml-2">
                Precaución
              </span>
            </div>

            {/* Alerta 4 */}
            <div className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between hover:bg-slate-50/70 transition">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414 0z" clipRule="evenodd"></path></svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Corriente cálida de El Niño activa</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    IMARPE reporta corriente cálida que puede afectar distribución de recursos pelágicos.
                  </p>
                </div>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-md shrink-0 ml-2">
                Moderado
              </span>
            </div>

          </div>
        </section>

      </main>
      {/* END: MainContent */}
    </Layout>
  );
}

export default Home;