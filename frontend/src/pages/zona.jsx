import React, { useState } from 'react';
import Layout from "../components/Layout";
import { Link } from "react-router-dom";
function ZoneSelector() {
  const [selectedZone, setSelectedZone] = useState("chimbote");

  const handleZoneChange = (zone) => {
    setSelectedZone(zone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Zona seleccionada:", selectedZone);
    // TODO: Redirigir a la siguiente pantalla o guardar preferencia
  };

  const zones = [
    {
      id: "nuevo_chimbote",
      name: "Nuevo Chimbote",
      description: "Zona sur • Muelle Villa María",
      icon: "🏭",
    },
    {
      id: "chimbote",
      name: "Chimbote",
      description: "Puerto principal • Bahía El Ferrol",
      icon: "🚢",
    },
    {
      id: "coishco",
      name: "Coishco",
      description: "Caleta artesanal • Punta Coishco",
      icon: "⚓",
    },
    
    {
      id: "santa",
      name: "Santa",
      description: "Zona Norte • Puerto de Santa",
      icon: "🏭",
    },
  ];

  // Mapeo amigable para el nombre de la zona en el banner
  const zoneNames = {
    chimbote: "Chimbote",
    coishco: "Coishco",
    nuevo_chimbote: "Nuevo Chimbote",
    santa: "Santa"
  };

  return (
    <Layout>
      <main className="flex-grow flex items-center justify-center px-4 py-12 bg-[#f0f4f9]">
        <div className="w-full max-w-xl">
          
          {/* Encabezado de la sección */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#0c2447] tracking-tight">Selecciona tu zona</h2>
            <p className="text-xs text-slate-500 font-medium mt-1.5">
              Recibirás información personalizada para tu área costera
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Lista de tarjetas de zona */}
            <div className="space-y-3.5 mb-5">
              {zones.map((zone) => {
                const isSelected = selectedZone === zone.id;
                return (
                  <label
                    key={zone.id}
                    onClick={() => handleZoneChange(zone.id)}
                    className={`relative flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm cursor-pointer transition ${
                      isSelected
                        ? "border-2 border-[#1c64d2]"
                        : "border border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 text-lg shadow-inner">
                        {zone.icon}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-800">{zone.name}</div>
                        <div className="text-[11px] text-slate-500">{zone.description}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3.5 pr-1">
                      {/* Botón de favorito */}
                      <button
                        aria-label="Marcar favorito"
                        className={`text-xl leading-none focus:outline-none transition ${
                          isSelected ? "text-amber-400" : "text-slate-300 hover:text-amber-400"
                        }`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleZoneChange(zone.id);
                        }}
                      >
                        {isSelected ? "★" : "☆"}
                      </button>

                      {/* Radio custom */}
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? "border-[#1c64d2]" : "border-slate-300"
                        }`}
                      >
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#1c64d2]"></div>}
                      </div>

                      <input
                        checked={isSelected}
                        onChange={() => handleZoneChange(zone.id)}
                        className="sr-only"
                        name="coastal_zone"
                        type="radio"
                        value={zone.id}
                      />
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Banner de confirmación de zona favorita */}
            <div className="w-full bg-[#fdf8e6] border border-[#f5e396] rounded-xl py-2.5 px-4 text-center mb-4 flex items-center justify-center space-x-2">
              <span className="text-amber-500 text-sm">☆</span>
              <span className="text-xs font-semibold text-[#8a6813]">
                Zona favorita marcada: <span className="font-bold">{zoneNames[selectedZone]}</span>
              </span>
            </div>

            {/* Botón de acción */}
                        <Link
            to="/inicio"
            className="w-full bg-[#1b62cc] hover:bg-[#154fa8] text-white font-semibold py-3 px-6 rounded-xl transition duration-150 shadow-md shadow-blue-500/20 flex items-center justify-center space-x-2 text-sm cursor-pointer"
            >
            <span>Continuar al inicio</span>
            <span className="text-base leading-none">→</span>
            </Link>
          </form>

        </div>
      </main>
    </Layout>
  );
}

export default ZoneSelector;