import React, { useState, useEffect, useMemo } from "react";
import Layout from "../components/Layout";
import MapaLitoral from "../components/MapaLitoral";
const API_URL = import.meta.env.VITE_API_URL ?? "";

const ZONAS = [
  "Todas",
  "Centro",
  "Norte",
  "Sur",
  "Centro Oriente",
  "Oriente",
];

const HERO_IMG_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBhBOlIXPsfbDg6e_rUAJZ6XMvXigKOW4fnsSTMU7CWtHIfFkyQ0-2IQfZsB9O30k2IsZk2geL7u6GNfiH7Q4u5Amjmf0-9nsPXpPxY-8aXrFzgunsI-F7cIu2sKOk3YGAdpbZW1UFMZTOVLnVOdxYc85QiHyn2XqPZlRls41cbWLKQLqdsNdwtwmBV6mAJcDnG2ERQRItU9t3UaxoJ4SsHLboMX7N9mS-dMogv-z_razdyshbfmIX7dErP";

const COORDS_CAPITANIAS = {
  Zorritos: { lat: -3.68, lon: -80.68 },
  Talara: { lat: -4.58, lon: -81.27 },
  Paita: { lat: -5.09, lon: -81.11 },
  Pimentel: { lat: -6.84, lon: -79.93 },
  Salaverry: { lat: -8.22, lon: -78.98 },
  Chimbote: { lat: -9.08, lon: -78.59 },
  Supe: { lat: -10.8, lon: -77.74 },
  Huacho: { lat: -11.11, lon: -77.61 },
  Chancay: { lat: -11.57, lon: -77.27 },
  Callao: { lat: -12.06, lon: -77.15 },
  Pisco: { lat: -13.71, lon: -76.22 },
  "San Juan": { lat: -15.36, lon: -75.16 },
  Mollendo: { lat: -17.02, lon: -72.01 },
  Ilo: { lat: -17.64, lon: -71.34 },
};

function proyectarPeru(lat, lon) {
  const minLon = -82.2;
  const maxLon = -68.2;
  const maxLat = 0.3;
  const minLat = -18.7;

  const x = ((lon - minLon) / (maxLon - minLon)) * 100;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 100;

  return {
    x: Math.max(6, Math.min(94, x)),
    y: Math.max(5, Math.min(95, y)),
  };
}

export default function EstadoMar() {
  const [puertos, setPuertos] = useState([]);
  const [ultimaActualizacion, setUltimaActualizacion] = useState("");
  const [zonaActiva, setZonaActiva] = useState("Todas");
  const [capitaniaFiltro, setCapitaniaFiltro] = useState("Todas");
  const [nivelFiltro, setNivelFiltro] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [puertoEnfocado, setPuertoEnfocado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const cargarPuertos = async () => {
      try {
        setErrorMsg("");
        const res = await fetch(`${API_URL}/api/puertos`);
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        const data = await res.json();
        setPuertos(Array.isArray(data.puertos) ? data.puertos : []);
        setUltimaActualizacion(data.ultima_actualizacion || "");
      } catch (error) {
        console.error("Error al obtener estado de puertos:", error);
        setErrorMsg("No se pudo conectar con el servicio de puertos.");
      } finally {
        setCargando(false);
      }
    };

    cargarPuertos();
  }, []);

  const capitaniasDisponibles = useMemo(() => {
    const filtradosPorZona =
      zonaActiva === "Todas"
        ? puertos
        : puertos.filter((p) => p.zona === zonaActiva);

    const unicas = [
      ...new Set(
        filtradosPorZona
          .map((p) => (p.capitania || "").trim())
          .filter(Boolean)
      ),
    ];
    return ["Todas", ...unicas];
  }, [puertos, zonaActiva]);

  const handleCambiarZona = (zona) => {
    setZonaActiva(zona);
    setCapitaniaFiltro("Todas");
    setPuertoEnfocado(null);
  };

  const handleToggleNivel = (nivel) => {
    setNivelFiltro((prev) => (prev === nivel ? "Todos" : nivel));
  };

  const puertosContexto = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return puertos.filter((puerto) => {
      const nombre = (puerto.nombre || "").toLowerCase();
      const capitania = (puerto.capitania || "").toLowerCase();
      const estado = (puerto.estado || "").toLowerCase();

      const coincideZona = zonaActiva === "Todas" || puerto.zona === zonaActiva;
      const coincideCapitania =
        capitaniaFiltro === "Todas" || puerto.capitania === capitaniaFiltro;
      const coincideTexto =
        !q ||
        nombre.includes(q) ||
        capitania.includes(q) ||
        estado.includes(q);

      return coincideZona && coincideCapitania && coincideTexto;
    });
  }, [puertos, zonaActiva, capitaniaFiltro, busqueda]);

  const puertosFiltrados = useMemo(() => {
    if (nivelFiltro === "Todos") return puertosContexto;
    return puertosContexto.filter((p) => p.nivel === nivelFiltro);
  }, [puertosContexto, nivelFiltro]);

  const resumenNiveles = useMemo(() => {
    return {
      abiertos: puertosContexto.filter((p) => p.nivel === "Nivel I").length,
      parciales: puertosContexto.filter((p) => p.nivel === "Nivel III").length,
      cerrados: puertosContexto.filter((p) => p.nivel === "Nivel V").length,
    };
  }, [puertosContexto]);

  const marcadoresMapa = useMemo(() => {
    const agrupados = new Map();

    puertosFiltrados.forEach((p) => {
      const cap = (p.capitania || "").trim();
      const coords =
        typeof p.lat === "number" && typeof p.lon === "number"
          ? { lat: p.lat, lon: p.lon }
          : COORDS_CAPITANIAS[cap];

      if (!coords) return;

      const existente = agrupados.get(cap);
      const prioridad = { "Nivel V": 3, "Nivel III": 2, "Nivel I": 1 };
      const pActual = prioridad[p.nivel] || 0;
      const pPrev = existente ? prioridad[existente.nivel] || 0 : -1;

      if (!existente || pActual > pPrev) {
        agrupados.set(cap, {
          ...p,
          coords,
          pos: proyectarPeru(coords.lat, coords.lon),
        });
      }
    });

    return Array.from(agrupados.values());
  }, [puertosFiltrados]);

  const obtenerEstiloEstado = (puerto) => {
    const nivel = puerto.nivel || "Nivel I";
    const estadoRaw = (puerto.estado || "").trim();

    switch (nivel) {
      case "Nivel I":
        return {
          badge: "bg-emerald-50 text-emerald-900 border-emerald-600",
          dot: "bg-emerald-600",
          iconColor: "text-sky-700",
          iconName: "anchor",
          texto: estadoRaw ? `Nivel I · ${estadoRaw}` : "Nivel I · Puerto Abierto",
        };
      case "Nivel III":
        return {
          badge: "bg-amber-50 text-amber-900 border-amber-600",
          dot: "bg-amber-600",
          iconColor: "text-amber-600",
          iconName: "warning",
          texto: estadoRaw ? `Nivel III · ${estadoRaw}` : "Nivel III · Cierre Parcial",
        };
      case "Nivel V":
        return {
          badge: "bg-red-50 text-red-900 border-red-600",
          dot: "bg-red-600",
          iconColor: "text-red-600",
          iconName: "block",
          texto: estadoRaw ? `Nivel V · ${estadoRaw}` : "Nivel V · Cierre Total",
        };
      default:
        return {
          badge: "bg-slate-100 text-slate-800 border-slate-400",
          dot: "bg-slate-500",
          iconColor: "text-slate-600",
          iconName: "anchor",
          texto: estadoRaw || nivel,
        };
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
        {/* Hero Banner Marítimo */}
        <section className="relative bg-[#071A30] text-slate-50 overflow-hidden">
          <img
            src={HERO_IMG_URL}
            alt="Vista costera de la bahía de Chimbote"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Monitoreo Portuario Oficial · MarViva
                </span>
                {resumenNiveles.parciales + resumenNiveles.cerrados > 0 && (
                  <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-amber-50 text-amber-600 text-xl font-bold">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      ⚠️
                    </span>
                    {resumenNiveles.parciales + resumenNiveles.cerrados} puertos con restricción
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Estado del Mar y Puertos (DICAPI)
              </h1>
              <p className="text-sm text-slate-300">
                Condición operativa de puertos, caletas y terminales por zonas
              </p>
            </div>

            <div className="bg-[#0B2545]/95 border border-sky-700/70 rounded-xl px-4 py-3 shrink-0 self-start lg:self-end">
              <div className="flex items-center gap-2 text-sky-400 mb-1">
                <a
                  href="https://www.dicapi.mil.pe/estado-de-puertos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wide hover:underline"
                >
                  Fuente: DICAPI Perú
                </a>
              </div>
              <p className="font-mono text-xs text-slate-100 tabular-nums">
                {ultimaActualizacion
                  ? `Actualizado: ${ultimaActualizacion}`
                  : "Actualizado: Sincronizando..."}
              </p>
            </div>
          </div>
        </section>

        {/* Contenido Principal */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
          {/* Panel de Filtros */}
          <section
            aria-label="Filtros de búsqueda"
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                Zona JEDICAP:
              </span>
              {ZONAS.map((zona) => {
                const activa = zonaActiva === zona;
                return (
                  <button
                    key={zona}
                    type="button"
                    aria-pressed={activa}
                    onClick={() => handleCambiarZona(zona)}
                    className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      activa
                        ? "bg-sky-700 text-white shadow-sm"
                        : "bg-white border border-slate-300 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {zona === "Todas" ? "Todas las zonas" : zona}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="capitania-select"
                  className="text-xs font-semibold text-slate-900"
                >
                  Filtrar por Capitanía de Puerto
                </label>
                <select
                  id="capitania-select"
                  value={capitaniaFiltro}
                  onChange={(e) => setCapitaniaFiltro(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-600 focus:outline-none"
                >
                  {capitaniasDisponibles.map((cap) => (
                    <option key={cap} value={cap}>
                      {cap === "Todas"
                        ? `Todas las capitanías (${
                            zonaActiva === "Todas" ? "Todas las zonas" : zonaActiva
                          })`
                        : `Capitanía de Puerto de ${cap}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="port-search"
                  className="text-xs font-semibold text-slate-900"
                >
                  Buscar puerto o caleta
                </label>
                <div className="relative">
                  <input
                    id="port-search"
                    type="text"
                    placeholder="Ej. Chimbote, Coishco, Samanco, Callao..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:border-sky-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          <section
            aria-label="Resumen de niveles operativos"
            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch"
          >
            <button
              type="button"
              onClick={() => handleToggleNivel("Nivel I")}
              className={`text-left h-full bg-emerald-50 border rounded-xl p-4 shadow-sm flex items-center justify-between gap-4 transition-all ${
                nivelFiltro === "Nivel I"
                  ? "border-emerald-700 ring-2 ring-emerald-600/30"
                  : "border-emerald-500 hover:opacity-95"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-white text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200">
                  <span className="text-3xl" aria-hidden="true">
                    ✅
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-emerald-900">
                    Nivel I · Puerto Abierto
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Operaciones normales
                  </p>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-emerald-900 tabular-nums">
                {resumenNiveles.abiertos}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleNivel("Nivel III")}
              className={`text-left h-full bg-amber-50 border rounded-xl p-4 shadow-sm flex items-center justify-between gap-4 transition-all ${
                nivelFiltro === "Nivel III"
                  ? "border-amber-700 ring-2 ring-amber-600/30"
                  : "border-amber-500 hover:opacity-95"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-white text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200">
                  <span className="text-3xl" aria-hidden="true">
                    ⚠️
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-amber-900">
                    Nivel III · Cierre Parcial
                  </p>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Restricción pesca artesanal / recreo
                  </p>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-amber-900 tabular-nums">
                {resumenNiveles.parciales}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleNivel("Nivel V")}
              className={`text-left h-full bg-red-50 border rounded-xl p-4 shadow-sm flex items-center justify-between gap-4 transition-all ${
                nivelFiltro === "Nivel V"
                  ? "border-red-700 ring-2 ring-red-600/30"
                  : "border-red-500 hover:opacity-95"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-white text-red-800 flex items-center justify-center shrink-0 border border-red-200">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    🚨
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-red-900">
                    Nivel V · Cierre Total
                  </p>
                  <p className="text-xs text-red-800 mt-0.5">
                    Suspensión total de actividades
                  </p>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-red-900 tabular-nums">
                {resumenNiveles.cerrados}
              </span>
            </button>
          </section>

          {/* Workspace Dividido: Tabla + Mapa del Litoral Peruano */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  Listado de Puertos y Caletas ({puertosFiltrados.length})
                </h2>
                {(nivelFiltro !== "Todos" || capitaniaFiltro !== "Todas") && (
                  <button
                    type="button"
                    onClick={() => {
                      setNivelFiltro("Todos");
                      setCapitaniaFiltro("Todas");
                      setPuertoEnfocado(null);
                    }}
                    className="text-xs font-bold text-sky-700 hover:underline"
                  >
                    Limpiar filtros activos
                  </button>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-x-auto">
                {cargando ? (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    Cargando estado oficial de puertos...
                  </div>
                ) : errorMsg ? (
                  <div className="p-8 text-center text-red-600 text-sm">{errorMsg}</div>
                ) : puertosFiltrados.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    No se encontraron puertos con los filtros seleccionados.
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
                        <th scope="col" className="px-4 py-3">
                          Puerto / Caleta
                        </th>
                        <th scope="col" className="px-4 py-3">
                          Capitanía
                        </th>
                        <th scope="col" className="px-4 py-3">
                          Ubicación / Zona
                        </th>
                        <th scope="col" className="px-4 py-3">
                          Estado Operativo
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {puertosFiltrados.map((puerto, index) => {
                        const estilo = obtenerEstiloEstado(puerto);
                        const esLocal =
                          (puerto.capitania || "").toLowerCase() === "chimbote";
                        const tieneCoords =
                          typeof puerto.lat === "number" &&
                          typeof puerto.lon === "number";

                        return (
                          <tr
                            key={`${puerto.id ?? "p"}-${index}`}
                            onClick={() => setPuertoEnfocado(puerto)}
                            className={`cursor-pointer hover:bg-slate-50 transition-colors ${
                              esLocal ? "bg-sky-50/35" : ""
                            }`}
                          >
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`material-symbols-outlined text-lg ${estilo.iconColor}`}
                                  aria-hidden="true"
                                >
                                  {estilo.iconName}
                                </span>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-900">
                                      {puerto.nombre}
                                    </span>
                                    {esLocal && (
                                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                                        Local
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-500">
                                    Zona {puerto.zona}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-4 py-3.5 text-slate-600">
                              Capitanía de {puerto.capitania}
                            </td>

                            <td className="px-4 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                              {tieneCoords
                                ? `${puerto.lat.toFixed(2)}°, ${puerto.lon.toFixed(2)}°`
                                : puerto.zona}
                            </td>

                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${estilo.badge}`}
                              >
                                <span
                                  className={`w-2 h-2 rounded-full ${estilo.dot}`}
                                  aria-hidden="true"
                                />
                                {estilo.texto}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* Mapa del Litoral Peruano */}
            <MapaLitoral
              puertos={puertosFiltrados}
              capitaniaFiltro={capitaniaFiltro}
              onSelectCapitania={(cap) =>
                setCapitaniaFiltro((prev) => (prev === cap ? "Todas" : cap))
              }
              onSelectPuerto={(puerto) => setPuertoEnfocado(puerto)}
            />
          </section>
        </main>
      </div>
    </Layout>
  );
}
