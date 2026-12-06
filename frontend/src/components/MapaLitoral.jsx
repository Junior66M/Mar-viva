import React, { useEffect, useRef, useMemo } from "react";
import L from "leaflet";

const COORDS_CAPITANIAS = {
  Zorritos: { lat: -3.6805, lon: -80.6808 },
  Talara: { lat: -4.5772, lon: -81.2719 },
  Paita: { lat: -5.0892, lon: -81.1144 },
  Pimentel: { lat: -6.8367, lon: -79.9342 },
  Salaverry: { lat: -8.2256, lon: -78.9781 },
  Chimbote: { lat: -9.0745, lon: -78.5936 },
  Supe: { lat: -10.7975, lon: -77.7419 },
  Huacho: { lat: -11.1067, lon: -77.605 },
  Chancay: { lat: -11.5714, lon: -77.2672 },
  Callao: { lat: -12.06, lon: -77.15 },
  Pisco: { lat: -13.7103, lon: -76.2211 },
  "San Juan": { lat: -15.3578, lon: -75.1578 },
  Mollendo: { lat: -17.0231, lon: -72.0147 },
  Ilo: { lat: -17.6394, lon: -71.3375 },
};

function getColorByNivel(nivel) {
  if (nivel === "Nivel I") return "#16A34A";
  if (nivel === "Nivel III") return "#EAB308";
  if (nivel === "Nivel V") return "#DC2626";
  return "#0284C7";
}

function extraerCoords(puerto, idx = 0) {
  if (!puerto) return null;
  const cap = (puerto.capitania || "").trim();
  const latNum = Number(puerto.lat ?? puerto.latitude ?? puerto.latitud);
  const lonNum = Number(puerto.lon ?? puerto.lng ?? puerto.longitude ?? puerto.longitud);
  const tieneCoords =
    Number.isFinite(latNum) &&
    Number.isFinite(lonNum) &&
    latNum !== 0 &&
    lonNum !== 0;

  const base = tieneCoords ? { lat: latNum, lon: lonNum } : COORDS_CAPITANIAS[cap];
  if (!base) return null;

  const angle = idx * 137.5 * (Math.PI / 180);
  const spread = tieneCoords ? 0 : 0.025;

  return {
    lat: base.lat + Math.sin(angle) * spread,
    lon: base.lon + Math.cos(angle) * spread,
  };
}

export default function MapaLitoral({
  puertos = [],
  capitaniaFiltro = "Todas",
  puertoEnfocado = null,
  onSelectCapitania,
  onSelectPuerto,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const markersByIdRef = useRef(new Map());

  const puntosConCoords = useMemo(() => {
    return puertos
      .map((p, idx) => {
        const coords = extraerCoords(p, idx);
        if (!coords) return null;
        return {
          ...p,
          lat: coords.lat,
          lon: coords.lon,
        };
      })
      .filter(Boolean);
  }, [puertos]);

  // 1. Inicializar mapa y forzar recálculo de tamaño para evitar cortes
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-9.5, -76.5],
      zoom: 6,
      zoomControl: true,
    });

    // Mapa base limpio sin API key (Esri World Ocean)
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri",
        maxZoom: 16,
      }
    ).addTo(map);

    // Referencias geográficas y nombres costeros de Esri
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 16,
      }
    ).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    // Evita que el mapa salga entrecortado o gris en una esquina
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      markersByIdRef.current.clear();
    };
  }, []);

  // 2. Dibujar marcadores de puertos y caletas
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    markersByIdRef.current.clear();

    const mostrarEtiquetas = puntosConCoords.length <= 35;

    puntosConCoords.forEach((puerto, idx) => {
      const color = getColorByNivel(puerto.nivel);
      const esActivo =
        capitaniaFiltro !== "Todas" && puerto.capitania === capitaniaFiltro;
      const esEnfocado =
        puertoEnfocado &&
        (puertoEnfocado.id === puerto.id || puertoEnfocado.nombre === puerto.nombre);

      const marker = L.circleMarker([puerto.lat, puerto.lon], {
        radius: esEnfocado ? 9 : esActivo ? 7.5 : 5.5,
        fillColor: color,
        color: esEnfocado ? "#071A30" : "#1E293B",
        weight: esEnfocado ? 3 : esActivo ? 2 : 1.2,
        opacity: 1,
        fillOpacity: 0.95,
      });

      marker.bindPopup(`
        <div style="font-family: sans-serif; min-width: 175px;">
          <div style="font-weight: 700; color: #0F172A; font-size: 13px;">
            ${puerto.nombre}
          </div>
          <div style="color: #475569; font-size: 11px; margin-top: 2px;">
            Capitanía de ${puerto.capitania}
          </div>
          <div style="color: #64748B; font-size: 11px;">
            Zona ${puerto.zona}
          </div>
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px solid #E2E8F0; font-weight: 700; font-size: 11px; color: ${color};">
            ${puerto.nivel || ""} · ${puerto.estado || ""}
          </div>
        </div>
      `);

      if (mostrarEtiquetas) {
        marker.bindTooltip(puerto.nombre, {
          permanent: true,
          direction: "right",
          offset: [7, 0],
          className: "dicapi-port-label",
        });
      } else {
        marker.bindTooltip(`${puerto.nombre} (${puerto.nivel || ""})`, {
          direction: "top",
        });
      }

      marker.on("click", () => {
        if (onSelectPuerto) onSelectPuerto(puerto);
        if (onSelectCapitania && puerto.capitania) {
          onSelectCapitania(puerto.capitania);
        }
      });

      marker.addTo(layerGroup);
      const key = puerto.id ?? `${puerto.nombre}-${idx}`;
      markersByIdRef.current.set(key, marker);
      markersByIdRef.current.set(puerto.nombre, marker);
    });

    if (
      !puertoEnfocado &&
      puntosConCoords.length > 0 &&
      puntosConCoords.length <= 35
    ) {
      const bounds = L.latLngBounds(
        puntosConCoords.map((p) => [p.lat, p.lon])
      );
      map.fitBounds(bounds.pad(0.25), { maxZoom: 11 });
    }
  }, [puntosConCoords, capitaniaFiltro, puertoEnfocado, onSelectCapitania, onSelectPuerto]);

  // 3. Redireccionar / acercar el mapa cuando presionas un puerto o caleta en la tabla
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !puertoEnfocado) return;

    const coords = extraerCoords(puertoEnfocado);
    if (!coords) return;

    map.invalidateSize();
    map.flyTo([coords.lat, coords.lon], 12, {
      duration: 0.8,
    });

    const marker =
      markersByIdRef.current.get(puertoEnfocado.id) ||
      markersByIdRef.current.get(puertoEnfocado.nombre);

    if (marker) {
      setTimeout(() => {
        marker.openPopup();
      }, 300);
    }
  }, [puertoEnfocado]);

  return (
    <aside className="lg:col-span-4 flex flex-col gap-2.5 sticky top-20">
      <style>{`
        .leaflet-tooltip.dicapi-port-label {
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #CBD5E1;
          border-radius: 4px;
          color: #0F172A;
          font-size: 10px;
          font-weight: 700;
          padding: 1px 5px;
          box-shadow: 0 1px 2px rgba(0,0,0,0.08);
        }
        .leaflet-tooltip.dicapi-port-label::before {
          display: none;
        }
      `}</style>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Mapa de Estado de Puertos
        </h2>
        <span className="text-[11px] font-mono text-slate-500">
          {puntosConCoords.length} puertos
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div
          ref={mapContainerRef}
          className="h-[470px] w-full z-0"
          aria-label="Mapa oficial estilo DICAPI"
        />

        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-700">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-green-600" />
            Nivel I · Abierto
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            Nivel III · Parcial
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
            Nivel V · Cerrado
          </span>
        </div>
      </div>
    </aside>
  );
}