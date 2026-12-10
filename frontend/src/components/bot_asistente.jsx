import React, { useEffect, useRef, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "";

// `ciudad` es opcional: si la página tiene una localidad seleccionada, pásala
// como prop (ej. <BotAsistente ciudad="Chimbote (Centro)" />).
// Si el usuario escribe otra ciudad en el mensaje, el backend usa esa.
export default function BotAsistente({ ciudad }) {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensajes, setMensajes] = useState([
    { de: "bot", texto: "Hola, soy el asistente de MarViva. Pregúntame por clima, pronósticos, puertos o temporada de pesca." }
  ]);
  const finRef = useRef(null);

  // Baja automáticamente al último mensaje
  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [mensajes, cargando, abierto]);

  async function enviarConsulta(e) {
    e.preventDefault();
    const textoLimpio = mensaje.trim();
    if (!textoLimpio || cargando) return;

    setMensajes((prev) => [...prev, { de: "usuario", texto: textoLimpio }]);
    setMensaje("");
    setCargando(true);

    try {
      const res = await fetch(`${API_URL}/api/bot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensaje: textoLimpio, ciudad }),
      });
      const data = await res.json();
      setMensajes((prev) => [...prev, { de: "bot", texto: data.respuesta || "No pude procesar tu consulta." }]);
    } catch {
      setMensajes((prev) => [...prev, { de: "bot", texto: "No se pudo conectar con el servidor de FastAPI." }]);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {abierto && (
        <div className="mb-3 w-[26rem] max-w-[calc(100vw-2rem)] rounded-xl border bg-white p-4 shadow-lg text-slate-800">
          <div className="mb-3 flex items-center justify-between border-b pb-2 text-base font-semibold">
            <span>Asistente MarViva</span>
            <button type="button" onClick={() => setAbierto(false)} className="text-base text-slate-500">✕</button>
          </div>
          <div className="mb-3 max-h-96 space-y-2.5 overflow-y-auto text-base">
            {mensajes.map((m, i) => (
              <div key={i} className={m.de === "usuario" ? "text-right font-medium" : "text-left text-slate-700"}>
                <span className="inline-block whitespace-pre-line rounded-lg bg-slate-100 px-3 py-2">{m.texto}</span>
              </div>
            ))}
            {cargando && <p className="text-sm text-slate-400">Consultando...</p>}
            <div ref={finRef} />
          </div>
          <form onSubmit={enviarConsulta} className="flex gap-2">
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Ej. clima en Coishco..."
              className="flex-1 rounded-lg border px-3 py-2.5 text-base outline-none"
            />
            <button type="submit" className="rounded-lg bg-sky-600 px-4 py-2.5 text-base font-medium text-white">
              Enviar
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        className={`flex items-center gap-2 rounded-full bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-xl ring-4 ring-orange-200 transition hover:scale-105 hover:bg-orange-600 ${
          !abierto ? "animate-bounce" : ""
        }`}
      >
        <span className="text-2xl">🤖</span>
        {abierto ? "Cerrar bot" : "Bot MarViva"}
      </button>
    </div>
  );
}
