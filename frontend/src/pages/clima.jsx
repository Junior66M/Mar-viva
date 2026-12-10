import React, { useState, useEffect, useMemo } from 'react';
import Layout from "../components/Layout";
const API_URL = import.meta.env.VITE_API_URL ?? "";

const ZONAS_CLIMA = ["Todas las zonas", "Centro", "Norte", "Sur"];

const CIUDADES_DISPONIBLES = [
  { id: 'chimbote', label: 'Chimbote', zona: 'Centro' },
  { id: 'coishco', label: 'Coishco', zona: 'Centro' },
  { id: 'nuevo-chimbote', label: 'Nuevo Chimbote', zona: 'Centro' },
  { id: 'lima', label: 'Lima', zona: 'Centro' },
  { id: 'ica', label: 'Ica', zona: 'Centro' },
  { id: 'trujillo', label: 'Trujillo', zona: 'Norte' },
  { id: 'chiclayo', label: 'Chiclayo', zona: 'Norte' },
  { id: 'piura', label: 'Piura', zona: 'Norte' },
  { id: 'tumbes', label: 'Tumbes', zona: 'Norte' },
];

export default function Clima() {
  const [clima, setClima] = useState(null);
  const [pronostico, setPronostico] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState('chimbote');
  const [zonaActiva, setZonaActiva] = useState('Centro');
  const [busqueda, setBusqueda] = useState('');

  const ciudadesFiltradas = useMemo(() => {
    return CIUDADES_DISPONIBLES.filter((c) => {
      const coincideZona =
        zonaActiva === "Todas las zonas" || c.zona === zonaActiva;
      const coincideTexto = c.label
        .toLowerCase()
        .includes(busqueda.toLowerCase().trim());
      return coincideZona && coincideTexto;
    });
  }, [zonaActiva, busqueda]);

  const handleCambiarZona = (nuevaZona) => {
    setZonaActiva(nuevaZona);
    setBusqueda('');
    const ciudadesEnZona =
      nuevaZona === "Todas las zonas"
        ? CIUDADES_DISPONIBLES
        : CIUDADES_DISPONIBLES.filter((c) => c.zona === nuevaZona);

    if (ciudadesEnZona.length > 0) {
      setCiudadSeleccionada(ciudadesEnZona[0].id);
    }
  };

  useEffect(() => {
    async function cargarDatosMeteorologicos() {
      setCargando(true);
      try {
        const [resClima, resPronostico] = await Promise.all([
         fetch(`${API_URL}/api/clima/${ciudadSeleccionada}`),
        fetch(`${API_URL}/api/pronostico/${ciudadSeleccionada}`)
        ]);

        if (!resClima.ok || !resPronostico.ok) {
          throw new Error('Error al obtener datos meteorológicos');
        }

        const dataClima = await resClima.json();
        const dataPronostico = await resPronostico.json();

        if (!dataClima || dataClima.error || !dataClima.main) {
          setClima(null);
        } else {
          setClima(dataClima);
        }

        setPronostico(Array.isArray(dataPronostico?.list) ? dataPronostico.list : []);
      } catch (error) {
        console.error('Error conectando con la API:', error);
        setClima(null);
        setPronostico([]);
      } finally {
        setCargando(false);
      }
    }

    cargarDatosMeteorologicos();
  }, [ciudadSeleccionada]);

  const obtenerFondoClima = () => {
    const primerClima = clima?.weather?.[0];
    if (!primerClima) {
      return {
        url: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?q=80&w=1920&auto=format&fit=crop",
        overlay: "linear-gradient(rgba(180, 83, 9, 0.45), rgba(30, 41, 59, 0.80))",
        colorTexto: "text-amber-300"
      };
    }

    const estadoClima = String(primerClima.main || "").toLowerCase();
    const descripcion = String(primerClima.description || "").toLowerCase();

    if (estadoClima.includes('rain') || estadoClima.includes('drizzle') || descripcion.includes('lluvia')) {
      return {
        url: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1920&auto=format&fit=crop",
        overlay: "linear-gradient(rgba(15, 23, 42, 0.65), rgba(30, 58, 138, 0.85))",
        colorTexto: "text-sky-300"
      };
    }

    if (estadoClima.includes('cloud') || descripcion.includes('nubes') || descripcion.includes('nublado') || estadoClima.includes('mist')) {
      return {
        url: "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?q=80&w=1920&auto=format&fit=crop",
        overlay: "linear-gradient(rgba(51, 65, 85, 0.55), rgba(15, 23, 42, 0.80))",
        colorTexto: "text-slate-300"
      };
    }

    if (estadoClima.includes('clear') && (descripcion.includes('cielo claro') || descripcion.includes('despejado'))) {
      return {
        url: "https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1920&auto=format&fit=crop",
        overlay: "linear-gradient(rgba(14, 165, 233, 0.35), rgba(3, 105, 161, 0.75))",
        colorTexto: "text-sky-200"
      };
    }

    return {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop",
      overlay: "linear-gradient(rgba(217, 119, 6, 0.40), rgba(15, 23, 42, 0.75))",
      colorTexto: "text-amber-300"
    };
  };

  const fondoActual = obtenerFondoClima();

  const obtenerTemp = (valor) => (valor !== undefined && valor !== null ? `${Math.round(valor)}°C` : "--");
  const obtenerSensacion = (valor) => (valor !== undefined && valor !== null ? `${Math.round(valor)} °C` : "--");
  const obtenerViento = (valor) => (valor !== undefined && valor !== null ? `${Math.round(valor * 3.6)} km/h` : "--");

  return (
    <Layout>
      <div 
        className="text-slate-800 antialiased min-h-screen flex flex-col justify-between font-['Plus_Jakarta_Sans',sans-serif] bg-cover bg-center bg-fixed relative transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `${fondoActual.overlay}, url('${fondoActual.url}')`
        }}
      >
        <section className="text-white pt-6 pb-12 border-b border-white/20 backdrop-blur-[2px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <span className={`text-[11px] font-bold uppercase tracking-widest block mb-1 ${fondoActual.colorTexto}`}>
                  Reporte Meteorológico en Tiempo Real
                </span>
                <div className="flex items-baseline gap-3">
                  <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
                    {cargando ? "--" : obtenerTemp(clima?.main?.temp)}
                  </h1>
                </div>
                <p className="text-base font-medium text-white/90 mt-1 capitalize drop-shadow">
                  {cargando ? "Cargando clima..." : (clima?.weather?.[0]?.description || "Información no disponible")}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-white/80 mt-2">
                  <span className="text-rose-400 font-bold">📍</span>
                  <span className="capitalize">{clima?.name || ciudadSeleccionada}</span>
                  <span className="mx-1">•</span>
                  <span>Sensación: {cargando ? "--" : obtenerSensacion(clima?.main?.feels_like)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 w-full md:w-auto min-w-[240px]">
                <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-[10px] text-white/70 uppercase font-light">Viento</span>
                  <span className="text-sm font-bold text-white mt-0.5">
                    {cargando ? "--" : obtenerViento(clima?.wind?.speed)}
                  </span>
                </div>
                <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-[10px] text-white/70 uppercase font-light">Humedad</span>
                  <span className="text-sm font-bold text-white mt-0.5">
                    {cargando || !clima?.main?.humidity ? "--" : `${clima.main.humidity}%`}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-white/80 uppercase mr-1">
                  Zona Costera:
                </span>
                {ZONAS_CLIMA.map((zona) => (
                  <button
                    key={zona}
                    onClick={() => handleCambiarZona(zona)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      zonaActiva === zona
                        ? "bg-white text-slate-900 shadow-md"
                        : "bg-black/30 hover:bg-black/50 text-white border border-white/20 backdrop-blur-sm"
                    }`}
                  >
                    {zona}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-black/30 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/80 mb-1">
                    Seleccionar Localidad / Puerto
                  </label>
                  <select
                    value={ciudadSeleccionada}
                    onChange={(e) => setCiudadSeleccionada(e.target.value)}
                    className="w-full rounded-lg border border-white/25 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    {ciudadesFiltradas.length === 0 ? (
                      <option value={ciudadSeleccionada}>
                        Sin coincidencias en {zonaActiva}
                      </option>
                    ) : (
                      ciudadesFiltradas.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.label} ({loc.zona})
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/80 mb-1">
                    Buscar localidad
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Chimbote, Coishco, Trujillo, Piura..."
                    value={busqueda}
                    onChange={(e) => {
                      const texto = e.target.value;
                      setBusqueda(texto);
                      const coincidencia = CIUDADES_DISPONIBLES.find(
                        (c) =>
                          (zonaActiva === "Todas las zonas" || c.zona === zonaActiva) &&
                          c.label.toLowerCase().includes(texto.toLowerCase().trim())
                      );
                      if (coincidencia) {
                        setCiudadSeleccionada(coincidencia.id);
                      }
                    }}
                    className="w-full rounded-lg border border-white/25 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-white/50 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 flex-1 w-full space-y-6 z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/40 flex flex-col justify-center">
              <span className="text-xs text-slate-500 font-semibold uppercase">Presión Atmosférica</span>
              <div className="text-xl font-bold text-slate-800 mt-1">
                {cargando || !clima?.main?.pressure ? "--" : `${clima.main.pressure} hPa`}
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/40 flex flex-col justify-center">
              <span className="text-xs text-slate-500 font-semibold uppercase">Visibilidad</span>
              <div className="text-xl font-bold text-slate-800 mt-1">
                {cargando || clima?.visibility === undefined ? "--" : `${(clima.visibility / 1000).toFixed(1)} km`}
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/40 flex flex-col justify-center">
              <span className="text-xs text-slate-500 font-semibold uppercase">Temperatura Máx / Mín</span>
              <div className="text-lg font-bold text-slate-800 mt-1">
                {cargando || !clima?.main ? "--" : `${Math.round(clima.main.temp_max)}° / ${Math.round(clima.main.temp_min)}°`}
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl p-6">
            <h3 className="font-bold text-base text-slate-800 mb-4 border-b pb-2">Pronóstico por Horas (Próximas 24h)</h3>
            
            {cargando ? (
              <p className="text-xs text-slate-500 text-center py-4">Cargando pronóstico...</p>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                {pronostico.slice(0, 8).map((item, index) => {
                  const horaTexto = item?.dt_txt?.split(' ')?.[1]?.substring(0, 5) || "--:--";
                  const icono = item?.weather?.[0]?.icon || "01d";
                  const descItem = item?.weather?.[0]?.description || "";
                  return (
                    <div key={index} className="bg-white/80 border border-slate-200 rounded-xl p-3 min-w-[90px] flex flex-col items-center justify-center text-center shadow-sm">
                      <span className="text-xs font-semibold text-slate-500">{horaTexto}</span>
                      <img 
                        src={`https://openweathermap.org/img/wn/${icono}@2x.png`} 
                        alt="icono clima" 
                        className="w-12 h-12 my-1"
                      />
                      <span className="text-sm font-extrabold text-slate-800">{obtenerTemp(item?.main?.temp)}</span>
                      <span className="text-[10px] text-slate-500 capitalize mt-1 truncate max-w-[80px]">{descItem}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Amanecer y Atardecer</h3>
                <div className="mt-3 space-y-2 text-xs text-slate-600">
                  <p className="flex justify-between">
                    <span>🌅 Amanecer:</span> 
                    <strong className="text-slate-800">
                      {clima?.sys?.sunrise ? new Date(clima.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}
                    </strong>
                  </p>
                  <p className="flex justify-between">
                    <span>🌇 Atardecer:</span> 
                    <strong className="text-slate-800">
                      {clima?.sys?.sunset ? new Date(clima.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}
                    </strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Condiciones del Viento</h3>
                <p className="text-xs text-slate-600 mt-3">
                  Velocidad actual de las corrientes de aire en la zona costera registradas por la estación meteorológica.
                </p>
                <div className="mt-4 text-2xl font-black text-sky-600">
                  {cargando ? "--" : obtenerViento(clima?.wind?.speed)}
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-800 mb-2 border-b pb-2">Fuente de Datos</h3>
                <p className="text-xl text-slate-600 mt-6 leading-relaxed">
                  Open-Meteo
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
