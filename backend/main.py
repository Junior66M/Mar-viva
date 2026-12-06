from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from bs4 import BeautifulSoup
import httpx
import time
from datetime import datetime

app = FastAPI()

# CORS (permite localhost y túneles durante pruebas)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://thch94p9-5173.brs.devtunnels.ms",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = "41072735286524400f50090e7b529f02"

CIUDADES_PERU = {
    "chimbote": {"lat": -9.0853, "lon": -78.5783},
    "coishco": {"lat": -9.0061, "lon": -78.6186},
    "nuevo-chimbote": {"lat": -9.1458, "lon": -78.5278},
    "trujillo": {"lat": -8.1116, "lon": -79.0287},
    "lima": {"lat": -12.04318, "lon": -77.02824},
    "chiclayo": {"lat": -6.7714, "lon": -79.8409},
    "piura": {"lat": -5.1945, "lon": -80.6328},
    "tumbes": {"lat": -3.5670, "lon": -80.4515},
    "ica": {"lat": -14.0678, "lon": -75.7286},
}

# ==========================================
# CONFIGURACIÓN Y CACHÉ DE PUERTOS (DICAPI)
# ==========================================
puertos_cache = {
    "data": None,
    "ultima_actualizacion": None,
    "timestamp": 0,
}
CACHE_TTL = 300  # 5 minutos en caché

ZONAS_CAPITANIAS = {
    "Norte": ["Zorritos", "Talara", "Paita", "Pimentel", "Salaverry"],
    "Centro": ["Chimbote", "Supe", "Huacho", "Chancay", "Callao", "Pisco", "San Juan"],
    "Sur": ["Mollendo", "Ilo", "Puno"],
    "Centro Oriente": ["Pucallpa"],
    "Oriente": ["Iquitos", "Yurimaguas", "Puerto Maldonado"],
}

DATOS_BASE_PUERTOS = [
    {"id": 1, "nombre": "Puerto Chimbote", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 2, "nombre": "Caleta Coishco", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 3, "nombre": "Caleta Santa", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 4, "nombre": "Puerto Samanco", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 5, "nombre": "Caleta Los Chimus", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 6, "nombre": "Caleta Tortugas", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 7, "nombre": "Puerto Casma", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 8, "nombre": "Puerto Huarmey", "capitania": "Chimbote", "zona": "Centro", "nivel": "Nivel III", "estado": "Cierre Parcial"},
    {"id": 9, "nombre": "Puerto Callao", "capitania": "Callao", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 10, "nombre": "Terminal Portuario Chancay", "capitania": "Chancay", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 11, "nombre": "Puerto Huacho", "capitania": "Huacho", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 12, "nombre": "Puerto Supe", "capitania": "Supe", "zona": "Centro", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 13, "nombre": "Puerto General San Martín (Pisco)", "capitania": "Pisco", "zona": "Centro", "nivel": "Nivel III", "estado": "Cierre Parcial"},
    {"id": 14, "nombre": "Puerto San Juan de Marcona", "capitania": "San Juan", "zona": "Centro", "nivel": "Nivel V", "estado": "Cierre Total"},
    {"id": 15, "nombre": "Puerto Salaverry", "capitania": "Salaverry", "zona": "Norte", "nivel": "Nivel III", "estado": "Cierre Parcial"},
    {"id": 16, "nombre": "Caleta Huanchaco", "capitania": "Salaverry", "zona": "Norte", "nivel": "Nivel III", "estado": "Cierre Parcial"},
    {"id": 17, "nombre": "Puerto Pimentel", "capitania": "Pimentel", "zona": "Norte", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 18, "nombre": "Puerto Paita", "capitania": "Paita", "zona": "Norte", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 19, "nombre": "Puerto Talara", "capitania": "Talara", "zona": "Norte", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 20, "nombre": "Caleta Zorritos", "capitania": "Zorritos", "zona": "Norte", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 21, "nombre": "Puerto Matarani (Mollendo)", "capitania": "Mollendo", "zona": "Sur", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 22, "nombre": "Puerto Ilo", "capitania": "Ilo", "zona": "Sur", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 23, "nombre": "Muelle Lacustre Puno", "capitania": "Puno", "zona": "Sur", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 24, "nombre": "Puerto Fluvial Pucallpa", "capitania": "Pucallpa", "zona": "Centro Oriente", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 25, "nombre": "Puerto Fluvial Iquitos", "capitania": "Iquitos", "zona": "Oriente", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 26, "nombre": "Puerto Fluvial Yurimaguas", "capitania": "Yurimaguas", "zona": "Oriente", "nivel": "Nivel I", "estado": "Puerto Abierto"},
    {"id": 27, "nombre": "Puerto Maldonado", "capitania": "Puerto Maldonado", "zona": "Oriente", "nivel": "Nivel I", "estado": "Puerto Abierto"},
]


def obtener_zona_por_capitania(capitania: str) -> str:
    for zona, lista in ZONAS_CAPITANIAS.items():
        if any(c.lower() in capitania.lower() for c in lista):
            return zona
    return "Centro"


async def consultar_dicapi():
    url = "https://www.dicapi.mil.pe/api/ports"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": "application/json",
        "Referer": "https://www.dicapi.mil.pe/estado-de-puertos",
    }
    try:
        async with httpx.AsyncClient(verify=False, timeout=10.0) as client:
            response = await client.get(url, headers=headers)
            if response.status_code == 200:
                payload = response.json()
                items = payload.get("data") if isinstance(payload, dict) else payload

                if isinstance(items, list) and len(items) > 0:
                    resultados = []
                    for idx, item in enumerate(items, start=1):
                        if not isinstance(item, dict):
                            continue

                        capitania = str(item.get("captaincy") or "").strip()
                        nombre = str(item.get("port") or "").strip()
                        estado = str(item.get("levelName") or "Sin estado").strip()
                        nivel = str(item.get("level") or "Nivel I").strip()
                        coords = item.get("coordinates") or {}

                        if not nombre:
                            continue

                        resultados.append({
                            "id": item.get("portId", idx),
                            "nombre": nombre,
                            "capitania": capitania,
                            "zona": obtener_zona_por_capitania(capitania),
                            "nivel": nivel,
                            "estado": estado,
                            "lat": coords.get("lat"),
                            "lon": coords.get("long"),
                        })

                    if resultados:
                        return resultados
    except Exception as e:
        print(f"Aviso: No se pudo consultar la API de DICAPI ({e}). Usando respaldo.")
    return None


# ==========================================
# CONFIGURACIÓN Y CACHÉ DE TEMPORADA (PRODUCE)
# ==========================================
temporada_cache = {
    "data": None,
    "timestamp": 0,
}
TEMPORADA_CACHE_TTL = 300

MESES_ES = {
    1: "Enero", 2: "Febrero", 3: "Marzo", 4: "Abril",
    5: "Mayo", 6: "Junio", 7: "Julio", 8: "Agosto",
    9: "Septiembre", 10: "Octubre", 11: "Noviembre", 12: "Diciembre",
}

CICLO_REFERENCIAL_MES = {
    1: {"habituales": ["Pota", "Jurel", "Caballa", "Perico", "Anchoveta*"], "nota": "Anchoveta sujeta a cierre/cuota de 2da temporada; pota y pelágicos activos en litoral."},
    2: {"habituales": ["Pota", "Jurel", "Caballa", "Perico"], "nota": "Periodo estival con alta presencia de pota y especies costeras; anchoveta usualmente en veda/pausa."},
    3: {"habituales": ["Pota", "Jurel", "Caballa", "Perico"], "nota": "Transición de verano a otoño con pesca artesanal activa y evaluaciones previas de biomasa."},
    4: {"habituales": ["Anchoveta*", "Pota", "Jurel", "Caballa", "Perico"], "nota": "Suele iniciar la 1ra temporada de anchoveta en la zona Norte-Centro según IMARPE/PRODUCE."},
    5: {"habituales": ["Anchoveta*", "Pota", "Jurel", "Caballa"], "nota": "Anchoveta en temporada (sujeta a cuota); inicia veda reproductiva habitual del perico."},
    6: {"habituales": ["Anchoveta*", "Pota", "Jurel", "Caballa"], "nota": "Actividad pesquera en la zona Norte-Centro sujeta a avance de cuota y tallas mínimas."},
    7: {"habituales": ["Anchoveta*", "Pota", "Jurel", "Caballa"], "nota": "Cierre o tramo final de 1ra temporada de anchoveta según cumplimiento de cuota."},
    8: {"habituales": ["Pota", "Jurel", "Caballa", "Bonito*"], "nota": "Pausa/veda habitual de anchoveta industrial y veda del perico; pesca artesanal enfocada en pota y pelágicos."},
    9: {"habituales": ["Pota", "Jurel", "Caballa", "Bonito*"], "nota": "Perico en veda reproductiva habitual hasta el 30 de septiembre; pota y jurel/caballa activos."},
    10: {"habituales": ["Pota", "Jurel", "Caballa", "Perico", "Bonito"], "nota": "Reinicia disponibilidad del perico (desde octubre) y se realizan operaciones/evaluaciones previas."},
    11: {"habituales": ["Perico", "Pota", "Jurel", "Caballa", "Anchoveta*"], "nota": "*Anchoveta depende de cuota IMARPE. Bonito suele tener veda reproductiva en noviembre."},
    12: {"habituales": ["Anchoveta*", "Perico", "Pota", "Jurel", "Caballa"], "nota": "Suele desarrollarse la 2da temporada de anchoveta Norte-Centro y campaña de verano para consumo humano."},
}

DETALLE_FLOTAS_BASE = [
    {
        "id": "anchoveta-ind",
        "especie": "Anchoveta (Zona Norte-Centro)",
        "flota": "Embarcaciones Industriales (Mayor Escala)",
        "tipo_flota": "industrial",
        "estado": "SUJETO A NORMATIVA",
        "cuota": "Cuota y fecha según R.M. de PRODUCE",
        "detalle": "Regulado por Límite Máximo Total de Captura Permisible (LMTCP) y reportes IMARPE.",
        "norma": "PRODUCE / IMARPE",
        "fuente_dato": "Base normativa + gob.pe",
    },
    {
        "id": "anchoveta-chd",
        "especie": "Anchoveta (CHD)",
        "flota": "Embarcaciones Artesanales y Menor Escala",
        "tipo_flota": "artesanal",
        "estado": "ABIERTA",
        "cuota": "Consumo Humano Directo (sujeta a talla mínima 12 cm)",
        "detalle": "Operación para consumo humano directo bajo control de desembarque y tallas mínimas.",
        "norma": "PRODUCE",
        "fuente_dato": "Base normativa + gob.pe",
    },
    {
        "id": "pota",
        "especie": "Pota (Dosidicus gigas)",
        "flota": "Flota Artesanal",
        "tipo_flota": "artesanal",
        "estado": "ABIERTA",
        "cuota": "Límite de captura anual vigente PRODUCE",
        "detalle": "Recurso clave de la pesca artesanal en Áncash y el litoral peruano.",
        "norma": "PRODUCE",
        "fuente_dato": "Base normativa + gob.pe",
    },
    {
        "id": "perico",
        "especie": "Perico o Dorado",
        "flota": "Flota Artesanal",
        "tipo_flota": "artesanal",
        "estado": "ABIERTA",
        "cuota": "Veda habitual 1 May – 30 Sep / Talla mínima",
        "detalle": "Habilitado fuera del periodo de veda reproductiva de otoño-invierno.",
        "norma": "R.M. PRODUCE",
        "fuente_dato": "Base normativa + gob.pe",
    },
    {
        "id": "bonito",
        "especie": "Bonito",
        "flota": "Flota Artesanal y Menor Escala",
        "tipo_flota": "artesanal",
        "estado": "VEDA",
        "cuota": "Veda reproductiva estacional habitual en noviembre",
        "detalle": "Sujeto a veda reproductiva anual dispuesta por PRODUCE.",
        "norma": "R.M. PRODUCE",
        "fuente_dato": "Base normativa + gob.pe",
    },
    {
        "id": "jurel-caballa",
        "especie": "Jurel y Caballa",
        "flota": "Flota Artesanal e Industrial",
        "tipo_flota": "ambas",
        "estado": "ABIERTA",
        "cuota": "Cuota anual por especie y flota",
        "detalle": "Sujeto a límites de captura y control de juveniles.",
        "norma": "PRODUCE",
        "fuente_dato": "Base normativa + gob.pe",
    },
]


def _clasificar_norma_produce(titulo: str) -> dict:
    t_lower = titulo.lower()
    estado = "NORMATIVA"
    if "veda" in t_lower or "suspenden" in t_lower or "concluyen" in t_lower or "conclusión" in t_lower:
        estado = "VEDA / CIERRE"
    elif "temporada de pesca" in t_lower or "inician" in t_lower or "autorizan" in t_lower:
        estado = "ABIERTA"
    elif "exploratoria" in t_lower:
        estado = "EXPLORATORIA"

    flota = "Artesanal e Industrial"
    if "artesanal" in t_lower or "menor escala" in t_lower:
        flota = "Artesanal / Menor Escala"
    elif "industrial" in t_lower or "lmtcp" in t_lower:
        flota = "Industrial (Mayor Escala)"

    return {
        "titulo": titulo,
        "estado": estado,
        "flota": flota,
        "cuota": "Ver detalle en resolución",
        "url": "https://www.gob.pe/institucion/produce/colecciones/1918-vedas",
    }


async def consultar_produce_vedas() -> tuple[list[dict], str]:
    url = "https://www.gob.pe/institucion/produce/colecciones/1918-vedas"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    }
    try:
        async with httpx.AsyncClient(verify=False, timeout=10.0, follow_redirects=True) as client:
            resp = await client.get(url, headers=headers)
            if resp.status_code == 200:
                soup = BeautifulSoup(resp.text, "html.parser")
                normas = []
                vistos = set()

                for enlace in soup.select("a[href]"):
                    texto = " ".join(enlace.get_text(" ", strip=True).split())
                    href = enlace.get("href", "")
                    if len(texto) < 25:
                        continue
                    palabras_clave = ("anchoveta", "veda", "temporada", "cuota", "perico", "bonito", "pota", "jurel", "caballa")
                    if not any(k in texto.lower() for k in palabras_clave):
                        continue
                    if texto in vistos:
                        continue
                    vistos.add(texto)

                    full_url = href if href.startswith("http") else f"https://www.gob.pe{href}"
                    item = _clasificar_norma_produce(texto)
                    item["url"] = full_url
                    normas.append(item)

                    if len(normas) >= 8:
                        break

                if normas:
                    return normas, "EN_VIVO"
    except Exception as e:
        print(f"Aviso: No se pudo consultar PRODUCE en vivo ({e}). Usando respaldo.")
    return [], "RESPALDO"


# ==========================================
# ENDPOINTS
# ==========================================
@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "¡Backend en Python conectado con éxito!"}


@app.get("/api/clima/{ciudad}")
async def obtener_clima_por_ciudad(ciudad: str):
    info_ciudad = CIUDADES_PERU.get(ciudad.lower().strip(), CIUDADES_PERU["chimbote"])
    lat = info_ciudad["lat"]
    lon = info_ciudad["lon"]

    url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&units=metric&lang=es&appid={API_KEY}"

    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        if response.status_code != 200:
            return {"error": "No se pudo obtener el clima para esta localidad"}
        return response.json()


@app.get("/api/pronostico/{ciudad}")
async def obtener_pronostico_por_ciudad(ciudad: str):
    info_ciudad = CIUDADES_PERU.get(ciudad.lower().strip(), CIUDADES_PERU["chimbote"])
    lat = info_ciudad["lat"]
    lon = info_ciudad["lon"]

    url = f"https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&units=metric&lang=es&appid={API_KEY}"

    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        if response.status_code != 200:
            return {"error": "No se pudo obtener el pronóstico"}
        return response.json()


@app.get("/api/puertos")
async def obtener_estado_puertos():
    ahora = time.time()

    if puertos_cache["data"] and (ahora - puertos_cache["timestamp"]) < CACHE_TTL:
        return {
            "fuente": "DICAPI - Dirección General de Capitanías y Guardacostas",
            "ultima_actualizacion": puertos_cache["ultima_actualizacion"],
            "puertos": puertos_cache["data"],
        }

    datos_frescos = await consultar_dicapi()
    datos_finales = datos_frescos if datos_frescos else DATOS_BASE_PUERTOS

    hora_actual = datetime.now().strftime("%d/%m/%Y %H:%M:%S")
    puertos_cache["data"] = datos_finales
    puertos_cache["ultima_actualizacion"] = hora_actual
    puertos_cache["timestamp"] = ahora

    return {
        "fuente": "DICAPI - Dirección General de Capitanías y Guardacostas",
        "ultima_actualizacion": hora_actual,
        "puertos": datos_finales,
    }


@app.get("/api/temporada-pesca")
async def obtener_temporada_pesca():
    ahora = time.time()
    mes_actual = datetime.now().month
    ref_mes = CICLO_REFERENCIAL_MES.get(mes_actual, CICLO_REFERENCIAL_MES[11])

    seccion_referencial = {
        "mes": mes_actual,
        "mes_nombre": MESES_ES.get(mes_actual, "Mes actual"),
        "habituales": ref_mes["habituales"],
        "nota": ref_mes["nota"],
    }

    if temporada_cache["data"] and (ahora - temporada_cache["timestamp"]) < TEMPORADA_CACHE_TTL:
        cached = dict(temporada_cache["data"])
        cached["seccion_referencial"] = seccion_referencial
        return cached

    normas_vivo, modo = await consultar_produce_vedas()
    hora_actual = datetime.now().strftime("%d/%m/%Y %H:%M:%S")

    payload = {
        "fuente": "PRODUCE / IMARPE (gob.pe)",
        "ultima_actualizacion": hora_actual,
        "modo": modo,
        "seccion_referencial": seccion_referencial,
        "seccion_tiempo_real": {
            "estado_por_flota": DETALLE_FLOTAS_BASE,
            "ultimas_normas_produce": normas_vivo,
        },
    }

    temporada_cache["data"] = payload
    temporada_cache["timestamp"] = ahora
    return payload