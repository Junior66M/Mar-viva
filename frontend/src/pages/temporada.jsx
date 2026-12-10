import React, { useEffect, useState, useMemo } from "react";
import Layout from "../components/Layout";

const MESES_CORTOS = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];

const CRONOGRAMA_REFERENCIAL = [
  {
    especie: "Anchoveta (Norte-Centro)",
    enfoque: "Industrial / CHD",
    activos: [1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1],
    veda: [0, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0],
    nota: "1ra temp. (abr-jul) y 2da temp. (nov-ene) sujetas a evaluación IMARPE.",
  },
  {
    especie: "Perico o Dorado",
    enfoque: "Artesanal",
    activos: [1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1],
    veda: [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    nota: "Veda reproductiva fija del 1 de mayo al 30 de septiembre.",
  },
  {
    especie: "Pota (Calamar Gigante)",
    enfoque: "Artesanal",
    activos: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    veda: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nota: "Disponible todo el año bajo cuotas y control de tallas mínimas.",
  },
  {
    especie: "Bonito",
    enfoque: "Artesanal / CHD",
    activos: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    veda: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    nota: "Suele presentar veda reproductiva anual en noviembre.",
  },
  {
    especie: "Jurel y Caballa",
    enfoque: "Artesanal / Industrial",
    activos: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    veda: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nota: "Regulado por límites de captura anuales y tallas mínimas.",
  },
];

function badgeEstadoClasses(estado = "") {
  const e = estado.toUpperCase();
  if (e.includes("ABIERTA")) {
    return "bg-emerald-500/15 text-emerald-500 border-emerald-800/30";
  }
  if (e.includes("EXPLORATORIA")) {
    return "bg-amber-500/15 text-amber-300 border-amber-500/30";
  }
  if (e.includes("VEDA") || e.includes("CERRADA")) {
    return "bg-rose-500/15 text-rose-300 border-rose-500/30";
  }
  return "bg-sky-500/15 text-sky-300 border-sky-500/30";
}

export default function TemporadaPesca({ apiUrl = import.meta.env.VITE_API_URL ?? "" }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroFlota, setFiltroFlota] = useState("todos");

  const cargarTemporada = async (forzar = false) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(
        `${apiUrl}/api/temporada-pesca${forzar ? `?t=${Date.now()}` : ""}`
      );
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message || "No se pudo cargar la información de temporada.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarTemporada(false);
  }, [apiUrl]);

  const flotas = data?.seccion_tiempo_real?.estado_por_flota || [];
  const normas = data?.seccion_tiempo_real?.ultimas_normas_produce || [];
  const referencial = data?.seccion_referencial || null;
  const mesActualIdx = (referencial?.mes || new Date().getMonth() + 1) - 1;

  const flotasFiltradas = useMemo(() => {
    if (filtroFlota === "todos") return flotas;
    return flotas.filter(
      (item) => item.tipo_flota === filtroFlota || item.tipo_flota === "ambas"
    );
  }, [flotas, filtroFlota]);

  const resumenContadores = useMemo(() => {
    let abiertas = 0;
    let vedasCerradas = 0;
    let exploratorias = 0;

    for (const item of flotas) {
      const est = (item.estado || "").toUpperCase();
      if (est.includes("ABIERTA")) abiertas += 1;
      else if (est.includes("EXPLORATORIA")) exploratorias += 1;
      else if (est.includes("VEDA") || est.includes("CERRADA")) vedasCerradas += 1;
    }

    return {
      total: flotas.length,
      abiertas,
      vedasCerradas,
      exploratorias,
      pctAbiertas: flotas.length ? Math.round((abiertas / flotas.length) * 100) : 0,
    };
  }, [flotas]);

  return (
    <Layout>
      <div className="min-h-screen flex flex-col bg-slate-200 text-slate-100">
        <main className="flex-1 pb-14">
          {/* HERO / CABECERA DE SECCIÓN */}
          <div className="bg-gradient-to-br from-slate-750 via-[#3873c7] to-slate-400 border-b border-slate-400/80">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-sky-500/10 text-sky-300 border border-sky-500/25">
                    <span className="w-2 h-2 rounded-full bg-emerald-900 animate-pulse" />
                    Regulación Pesquera y Biomasa Marina · PRODUCE &amp; IMARPE
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
                    Calendario y Estado Oficial de{" "}
                    <span className="text-sky-400">Temporadas de Pesca</span>
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Ciclo estacional habitual del litoral de Áncash y monitoreo en tiempo real de vedas,
                    temporadas y cuotas por tipo de embarcación según resoluciones de PRODUCE.
                  </p>
                </div>

                {/* CAJA DE SINCRONIZACIÓN */}
                <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 min-w-[260px] flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Sincronización
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        data?.modo === "EN_VIVO"
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                          : "bg-amber-500/15 text-amber-300 border-amber-500/30"
                      }`}
                    >
                      {data?.modo === "EN_VIVO" ? "EN VIVO (GOB.PE)" : "RESPALDO ACTIVO"}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-white">
                    {data?.ultima_actualizacion || "Consultando..."}
                  </div>

                  <button
                    type="button"
                    onClick={() => cargarTemporada(true)}
                    disabled={loading}
                    className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 transition cursor-pointer"
                  >
                    {loading ? "Actualizando..." : "Actualizar ahora"}
                  </button>
                </div>
              </div>

              {/* SECCIÓN CORTA 1: CICLO HABITUAL DEL MES ACTUAL */}
              {referencial && (
                <div className="mt-8 bg-slate-900/75 border border-sky-500/25 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                      Temporada habitual en {referencial.mes_nombre} (Referencia estacional)
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300">{referencial.nota}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {(referencial.habituales || []).map((pez) => (
                      <span
                        key={pez}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/15 text-sky-200 border border-sky-400/30"
                      >
                        {pez}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CONTENIDO PRINCIPAL */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
            {error && (
              <div className="bg-rose-950/50 border border-rose-500/40 text-rose-200 rounded-2xl p-4 text-sm">
                No se pudo conectar con el backend ({error}). Verifica que{" "}
                <code className="text-rose-100">uvicorn main:app --reload</code> esté corriendo.
              </div>
            )}

            {/* FILTROS POR TIPO DE EMBARCACIÓN + RESUMEN */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="inline-flex flex-wrap items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                {[
                  { id: "todos", label: "Todas las flotas" },
                  { id: "artesanal", label: "Artesanal / Menor Escala" },
                  { id: "industrial", label: "Industrial (Mayor Escala)" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFiltroFlota(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                      filtroFlota === tab.id
                        ? "bg-sky-500 text-slate-950 font-semibold"
                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-900">
                <span>
                  Abiertas: <strong className="text-emerald-400">{resumenContadores.abiertas}</strong>
                </span>
                <span>
                  Exploratorias:{" "}
                  <strong className="text-amber-400">{resumenContadores.exploratorias}</strong>
                </span>
                <span>
                  Veda / Cerrada:{" "}
                  <strong className="text-rose-400">{resumenContadores.vedasCerradas}</strong>
                </span>
              </div>
            </div>

            {/* BARRA DE PROGRESO / RESUMEN NORMATIVO */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    Disponibilidad Operativa Registrada por Especie y Flota
                  </h2>
                  <p className="text-xs text-slate-900s">
                    Estado actualizado combinando resoluciones vigentes de PRODUCE y monitoreo en vivo.
                  </p>
                </div>
                <span className="text-sm font-bold text-sky-400">
                  {resumenContadores.abiertas} de {resumenContadores.total} habilitadas ({resumenContadores.pctAbiertas}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${resumenContadores.pctAbiertas}%` }}
                />
              </div>
            </div>

            {/* SECCIÓN TIEMPO REAL: TARJETAS POR ESPECIE, FLOTA Y CUOTA */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-bold text-black">
                  Estado Vigente, Cuotas y Restricciones por Embarcación
                </h2>
                <span className="text-xs text-slate-900">
                  Mostrando {flotasFiltradas.length} registros
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {flotasFiltradas.map((item) => (
                  <article
                    key={item.id || `${item.especie}-${item.flota}`}
                    className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 flex flex-col justify-between gap-4 transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                            {item.flota}
                          </span>
                          <h3 className="text-base font-bold text-white mt-0.5">{item.especie}</h3>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${badgeEstadoClasses(
                            item.estado
                          )}`}
                        >
                          {item.estado}
                        </span>
                      </div>

                      <div className="bg-slate-900/80 border border-slate-800/90 rounded-xl px-3.5 py-2.5">
                        <div className="text-[11px] uppercase tracking-wider text-slate-400">
                          Cuota / Límite / Regla
                        </div>
                        <div className="text-sm font-semibold text-slate-100 mt-0.5">
                          {item.cuota}
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">{item.detalle}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-medium text-slate-300">{item.norma}</span>
                      <span>{item.fuente_dato || "PRODUCE"}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* ÚLTIMAS RESOLUCIONES DETECTADAS EN VIVO DESDE GOB.PE */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Resoluciones Recientes en PRODUCE (gob.pe)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Avisos y normativas detectadas automáticamente en tiempo real.
                  </p>
                </div>
                <a
                  href="https://www.gob.pe/institucion/produce/colecciones/1918-vedas"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 underline"
                >
                  Ver colección oficial en gob.pe →
                </a>
              </div>

              {normas.length > 0 ? (
                <div className="divide-y divide-slate-800">
                  {normas.map((n, idx) => (
                    <div
                      key={`${n.url}-${idx}`}
                      className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div className="space-y-1 pr-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeEstadoClasses(
                              n.estado
                            )}`}
                          >
                            {n.estado}
                          </span>
                          <span className="text-[11px] text-slate-400">{n.flota}</span>
                          {n.cuota && n.cuota !== "Ver detalle en resolución" && (
                            <span className="text-[11px] font-semibold text-sky-300">
                              · {n.cuota}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200">{n.titulo}</p>
                      </div>

                      {n.url && (
                        <a
                          href={n.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-sky-400 hover:text-sky-300 shrink-0"
                        >
                          Abrir norma ↗
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  No se obtuvieron resoluciones nuevas en la consulta directa; se muestran las tarjetas
                  normativas vigentes arriba.
                </p>
              )}
            </div>

            {/* CRONOGRAMA ANUAL REFERENCIAL (ENE - DIC) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Cronograma Estacional Referencial del Litoral (Ene – Dic)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Comportamiento habitual de pesca y periodos de veda reproductiva en la zona Norte-Centro.
                  </p>
                </div>

                <div className="flex items-center gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/70" /> Temporada habitual
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-rose-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/70" /> Veda / pausa habitual
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                      <th className="py-2.5 pr-4">Especie</th>
                      {MESES_CORTOS.map((mes, idx) => (
                        <th
                          key={mes}
                          className={`py-2.5 px-1.5 text-center ${
                            idx === mesActualIdx
                              ? "text-sky-300 font-extrabold bg-sky-500/10 rounded-t-lg"
                              : ""
                          }`}
                        >
                          {mes}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-xs">
                    {CRONOGRAMA_REFERENCIAL.map((fila) => (
                      <tr key={fila.especie}>
                        <td className="py-2.5 pr-4">
                          <div className="font-semibold text-slate-100">{fila.especie}</div>
                          <div className="text-[11px] text-slate-400">{fila.nota}</div>
                        </td>
                        {MESES_CORTOS.map((mes, idx) => {
                          const esVeda = fila.veda[idx] === 1;
                          const esActivo = fila.activos[idx] === 1 && !esVeda;
                          const esMesActual = idx === mesActualIdx;

                          return (
                            <td
                              key={`${fila.especie}-${mes}`}
                              className={`py-2 px-1 text-center ${
                                esMesActual ? "bg-sky-500/5" : ""
                              }`}
                            >
                              <span
                                title={`${fila.especie} — ${mes}: ${
                                  esVeda ? "Veda habitual" : esActivo ? "Temporada habitual" : "Baja / variable"
                                }`}
                                className={`inline-block w-6 h-6 rounded-md leading-6 text-[10px] font-bold ${
                                  esVeda
                                    ? "bg-rose-500/25 text-rose-200 border border-rose-500/40"
                                    : esActivo
                                    ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/40"
                                    : "bg-slate-800 text-slate-500"
                                } ${esMesActual ? "ring-2 ring-sky-400" : ""}`}
                              >
                                {esVeda ? "V" : esActivo ? "●" : "·"}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
