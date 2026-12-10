import re
import time
import unicodedata
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher

import httpx
from bs4 import BeautifulSoup
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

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

TZ_PERU = timezone(timedelta(hours=-5))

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

# Ciudad -> palabras con las que se busca su puerto/capitanía en los datos de DICAPI
ALIAS_CIUDAD_PUERTO = {
    "chimbote": ["chimbote"],
    "nuevo-chimbote": ["chimbote"],
    "coishco": ["coishco"],
    "lima": ["callao"],
    "trujillo": ["salaverry"],
    "chiclayo": ["pimentel"],
    "piura": ["paita"],
    "tumbes": ["zorritos"],
    "ica": ["pisco"],
}

WMO_DESCRIPCION_ES = {
    0: ("cielo despejado", "01d"),
    1: ("mayormente despejado", "02d"),
    2: ("parcialmente nublado", "03d"),
    3: ("nublado", "04d"),
    45: ("neblina", "50d"),
    48: ("neblina densa", "50d"),
    51: ("llovizna ligera", "09d"),
    53: ("llovizna moderada", "09d"),
    55: ("llovizna intensa", "09d"),
    56: ("llovizna helada ligera", "09d"),
    57: ("llovizna helada intensa", "09d"),
    61: ("lluvia ligera", "10d"),
    63: ("lluvia moderada", "10d"),
    65: ("lluvia fuerte", "10d"),
    66: ("lluvia helada ligera", "10d"),
    67: ("lluvia helada fuerte", "10d"),
    80: ("chubascos ligeros", "09d"),
    81: ("chubascos moderados", "09d"),
    82: ("chubascos violentos", "09d"),
    95: ("tormenta eléctrica", "11d"),
    96: ("tormenta con granizo", "11d"),
    99: ("tormenta fuerte con granizo", "11d"),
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


def _flotas_del_mes(mes: int) -> list[dict]:
    """Ajusta el estado de las especies con veda estacional según el mes actual."""
    flotas = [dict(f) for f in DETALLE_FLOTAS_BASE]
    for f in flotas:
        if f["id"] == "perico":
            if 5 <= mes <= 9:
                f["estado"] = "VEDA"
                f["cuota"] = "Veda reproductiva habitual 1 May – 30 Sep"
            else:
                f["estado"] = "ABIERTA"
                f["cuota"] = "Talla mínima vigente (veda habitual 1 May – 30 Sep)"
        elif f["id"] == "bonito":
            if mes == 11:
                f["estado"] = "VEDA"
                f["cuota"] = "Veda reproductiva estacional habitual en noviembre"
            else:
                f["estado"] = "ABIERTA"
                f["cuota"] = "Talla mínima vigente (veda habitual en noviembre)"
    return flotas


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
# UTILIDADES DE TEXTO PARA EL BOT
# ==========================================
class BotConsulta(BaseModel):
    mensaje: str
    ciudad: str | None = None


def _normalizar(t: str) -> str:
    """Minúsculas y sin tildes ni ñ: 'Pronóstico' -> 'pronostico', 'mañana' -> 'manana'."""
    t = unicodedata.normalize("NFD", (t or "").lower())
    return "".join(c for c in t if unicodedata.category(c) != "Mn")


# Abreviaturas y escritura "de chat" -> palabra correcta
ABREVIATURAS = {
    "mnn": "manana", "mnana": "manana", "mana": "manana",
    "temp": "temperatura", "pronost": "pronostico", "prono": "pronostico",
    "pto": "puerto", "ptos": "puertos",
    "nvo": "nuevo", "q": "que", "xq": "porque",
}


def _tokenizar(texto_n: str) -> list[str]:
    tokens = re.findall(r"[a-z0-9]+", texto_n)
    return [ABREVIATURAS.get(t, t) for t in tokens]


def _coincide(tok: str, palabra: str) -> bool:
    """Exacta, o aproximada para palabras de 5+ letras con la misma letra inicial.
    Tolera errores de tipeo como 'pronostco', 'cerrdos', 'chimote'."""
    if tok == palabra:
        return True
    if len(tok) >= 5 and len(palabra) >= 5 and tok[0] == palabra[0]:
        return SequenceMatcher(None, tok, palabra).ratio() >= 0.82
    return False


def _puntaje(tokens: list[str], palabras: tuple[str, ...]) -> int:
    return sum(1 for p in palabras if any(_coincide(t, p) for t in tokens))


KW_PUERTOS = ("puerto", "puertos", "capitania", "capitanias", "dicapi", "caleta", "caletas",
              "abierto", "abiertos", "abierta", "abiertas", "cerrado", "cerrados", "cierre",
              "muelle", "zarpar", "operativo", "operativos")
KW_PESCA = ("temporada", "veda", "vedas", "pesca", "pescar", "pescado", "peces", "pez",
            "especie", "especies", "anchoveta", "pota", "perico", "dorado", "bonito",
            "jurel", "caballa", "produce", "imarpe", "cuota", "capturar")
KW_PRONOSTICO = ("pronostico", "manana", "horas", "proximos", "siguientes", "semana",
                 "llover", "lluvia", "despues")
KW_CLIMA = ("clima", "temperatura", "calor", "frio", "viento", "vientos", "nublado", "sol",
            "mar", "humedad", "tiempo", "soleado", "neblina")

KW_ABIERTOS = ("abierto", "abiertos", "abierta", "abiertas")
KW_CERRADOS = ("cerrado", "cerrados", "cerrada", "cerradas", "cierre", "cierres", "cerrar")

# Palabras del bot: nunca se interpretan como nombre de ciudad
_PALABRAS_BOT = set(KW_PUERTOS + KW_PESCA + KW_PRONOSTICO + KW_CLIMA)


def _ciudad_en_texto(texto_n: str) -> tuple[str | None, str | None]:
    """Devuelve (ciudad, palabra_original_si_se_corrigio).

    1) Busca la ciudad como palabra completa (primero las más largas: 'nuevo chimbote').
    2) Si no hay, busca la MÁS PARECIDA entre todas las palabras (no la primera), ignorando
       palabras del bot y exigiendo la misma letra inicial. Así 'clima' nunca se vuelve 'lima'
       y 'coihsco' / 'chibmte' sí se entienden.
    """
    for clave in sorted(CIUDADES_PERU, key=len, reverse=True):
        nombre = clave.replace("-", " ")
        if re.search(rf"\b{re.escape(nombre)}\b", texto_n):
            return clave, None

    candidatas = [c for c in CIUDADES_PERU if "-" not in c]
    mejor, original, mejor_ratio = None, None, 0.0
    for tok in re.findall(r"[a-z]+", texto_n):
        if len(tok) < 4 or tok in _PALABRAS_BOT:
            continue
        for c in candidatas:
            if tok[0] != c[0]:
                continue
            r = SequenceMatcher(None, tok, c).ratio()
            if r >= 0.8 and r > mejor_ratio:
                mejor, original, mejor_ratio = c, tok, r
    return mejor, original


def _detectar_ciudad(texto_n: str, ciudad_param: str | None) -> tuple[str, str | None]:
    """Prioridad: ciudad escrita en el mensaje > ciudad seleccionada en la página > Chimbote."""
    ciudad, corregida_desde = _ciudad_en_texto(texto_n)
    if ciudad:
        return ciudad, corregida_desde
    if ciudad_param:
        limpia = re.sub(r"\(.*?\)", "", ciudad_param)  # "Chimbote (Centro)" -> "Chimbote"
        desde_param, _ = _ciudad_en_texto(_normalizar(limpia))
        if desde_param:
            return desde_param, None
    return "chimbote", None


# ==========================================
# ENDPOINTS
# ==========================================
@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "¡Backend en Python conectado con éxito!"}


@app.get("/api/clima/{ciudad}")
async def obtener_clima_por_ciudad(ciudad: str):
    clave = ciudad.lower().strip()
    info_ciudad = CIUDADES_PERU.get(clave, CIUDADES_PERU["chimbote"])
    lat = info_ciudad["lat"]
    lon = info_ciudad["lon"]

    url = (
        f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}"
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure"
        "&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset"
        "&wind_speed_unit=ms&timezone=America%2FLima"
    )

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(url)
            if response.status_code != 200:
                return {"error": "No se pudo obtener el clima para esta localidad"}
            data = response.json()
    except Exception:
        return {"error": "No se pudo obtener el clima para esta localidad"}

    cur = data.get("current", {})
    daily = data.get("daily", {})
    code = cur.get("weather_code", 0)
    desc, icon = WMO_DESCRIPCION_ES.get(code, ("despejado", "01d"))

    temp_max = (daily.get("temperature_2m_max") or [cur.get("temperature_2m")])[0]
    temp_min = (daily.get("temperature_2m_min") or [cur.get("temperature_2m")])[0]

    return {
        "name": clave.replace("-", " ").title(),
        "coord": {"lat": lat, "lon": lon},
        "weather": [{"id": code, "description": desc, "icon": icon}],
        "main": {
            "temp": round(cur.get("temperature_2m", 0), 1),
            "feels_like": round(cur.get("apparent_temperature", 0), 1),
            "temp_min": round(temp_min, 1),
            "temp_max": round(temp_max, 1),
            "pressure": round(cur.get("surface_pressure", 1013)),
            "humidity": cur.get("relative_humidity_2m", 0),
        },
        "visibility": 10000,
        "wind": {"speed": round(cur.get("wind_speed_10m", 0), 1)},
        "sys": {"country": "PE"},
    }


@app.get("/api/pronostico/{ciudad}")
async def obtener_pronostico_por_ciudad(ciudad: str):
    clave = ciudad.lower().strip()
    info_ciudad = CIUDADES_PERU.get(clave, CIUDADES_PERU["chimbote"])
    lat = info_ciudad["lat"]
    lon = info_ciudad["lon"]

    url = (
        f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}"
        "&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m"
        "&wind_speed_unit=ms&forecast_days=3&timezone=America%2FLima"
    )

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(url)
            if response.status_code != 200:
                return {"error": "No se pudo obtener el pronóstico"}
            data = response.json()
    except Exception:
        return {"error": "No se pudo obtener el pronóstico"}

    hourly = data.get("hourly", {})
    times = hourly.get("time", [])
    temps = hourly.get("temperature_2m", [])
    feels = hourly.get("apparent_temperature", [])
    hums = hourly.get("relative_humidity_2m", [])
    codes = hourly.get("weather_code", [])
    winds = hourly.get("wind_speed_10m", [])

    # Open-Meteo devuelve hora de Lima; comparamos con la hora de Lima (no la del servidor)
    ahora_str = datetime.now(TZ_PERU).strftime("%Y-%m-%dT%H:00")
    lista_pronostico = []

    for i, t_str in enumerate(times):
        if t_str < ahora_str:
            continue
        code = codes[i] if i < len(codes) else 0
        desc, icon = WMO_DESCRIPCION_ES.get(code, ("despejado", "01d"))
        lista_pronostico.append({
            "dt_txt": t_str.replace("T", " ") + ":00",
            "main": {
                "temp": round(temps[i], 1),
                "feels_like": round(feels[i], 1),
                "humidity": hums[i],
            },
            "weather": [{"id": code, "description": desc, "icon": icon}],
            "wind": {"speed": round(winds[i], 1)},
        })
        if len(lista_pronostico) >= 48:
            break

    return {
        "city": {"name": clave.replace("-", " ").title(), "country": "PE"},
        "list": lista_pronostico,
    }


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

    hora_actual = datetime.now(TZ_PERU).strftime("%d/%m/%Y %H:%M:%S")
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
    mes_actual = datetime.now(TZ_PERU).month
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
    hora_actual = datetime.now(TZ_PERU).strftime("%d/%m/%Y %H:%M:%S")

    payload = {
        "fuente": "PRODUCE / IMARPE (gob.pe)",
        "ultima_actualizacion": hora_actual,
        "modo": modo,
        "seccion_referencial": seccion_referencial,
        "seccion_tiempo_real": {
            "estado_por_flota": _flotas_del_mes(mes_actual),
            "ultimas_normas_produce": normas_vivo,
        },
    }

    temporada_cache["data"] = payload
    temporada_cache["timestamp"] = ahora
    return payload


# ==========================================
# RESPUESTAS DEL BOT (todas salen de los datos de tu página)
# ==========================================
ESPECIES_ALIAS = {
    "anchoveta": ["anchoveta", "anchovetas"],
    "pota": ["pota", "calamar"],
    "perico": ["perico", "dorado"],
    "bonito": ["bonito"],
    "jurel": ["jurel"],
    "caballa": ["caballa"],
}
ESPECIES_IDS = {
    "anchoveta": ["anchoveta-ind", "anchoveta-chd"],
    "pota": ["pota"],
    "perico": ["perico"],
    "bonito": ["bonito"],
    "jurel": ["jurel-caballa"],
    "caballa": ["jurel-caballa"],
}


def _recortar(texto: str, n: int) -> str:
    return texto if len(texto) <= n else texto[: n - 3] + "..."


async def _resp_pesca(tokens: list[str]) -> dict:
    temp = await obtener_temporada_pesca()
    ref = temp["seccion_referencial"]
    flotas = temp["seccion_tiempo_real"]["estado_por_flota"]
    normas = temp["seccion_tiempo_real"]["ultimas_normas_produce"]
    mes = ref["mes_nombre"]

    # ¿Preguntó por una especie concreta? (ej. "¿puedo pescar perico?")
    mencionadas = [
        esp for esp, alias in ESPECIES_ALIAS.items()
        if any(_coincide(t, a) for t in tokens for a in alias)
    ]

    if mencionadas:
        ids, vistos = [], set()
        for esp in mencionadas:
            for i in ESPECIES_IDS[esp]:
                if i not in vistos:
                    vistos.add(i)
                    ids.append(i)
        elegidas = [f for f in flotas if f["id"] in ids]
        lineas = [f"Estado en {mes} según PRODUCE/IMARPE:"]
        for f in elegidas:
            lineas.append(f"• {f['especie']} ({f['flota']}): {f['estado']}. {f['cuota']}.")
        for esp in mencionadas:
            norma = next((n for n in normas if esp in _normalizar(n["titulo"])), None)
            if norma:
                lineas.append(f"Última norma en PRODUCE: {_recortar(norma['titulo'], 140)}")
                break
        return {"tipo": "pesca", "respuesta": "\n".join(lineas), "datos": elegidas}

    # ¿Preguntó por vedas?
    if any(_coincide(t, "veda") or _coincide(t, "vedas") for t in tokens):
        en_veda = [f for f in flotas if f["estado"] == "VEDA"]
        lineas = []
        if en_veda:
            lineas.append(f"Especies en veda en {mes}:")
            lineas += [f"• {f['especie']}: {f['cuota']}" for f in en_veda]
        else:
            lineas.append(f"En {mes} no hay especies en veda registradas en la página.")
        normas_veda = [n for n in normas if n["estado"] == "VEDA / CIERRE"][:3]
        if normas_veda:
            lineas.append("Últimas normas de PRODUCE:")
            lineas += [f"• {_recortar(n['titulo'], 120)}" for n in normas_veda]
        return {"tipo": "pesca", "respuesta": "\n".join(lineas), "datos": en_veda}

    # Pregunta general: "¿qué peces puedo pescar ahora?"
    abiertas = [f for f in flotas if f["estado"] == "ABIERTA"]
    normativa = [f for f in flotas if f["estado"] not in ("ABIERTA", "VEDA")]
    en_veda = [f for f in flotas if f["estado"] == "VEDA"]

    lineas = [f"En {mes} (PRODUCE/IMARPE) esto es lo que hay:"]
    if abiertas:
        lineas.append("✅ Puedes pescar:")
        lineas += [f"• {f['especie']} – {f['flota']}" for f in abiertas]
    if normativa:
        lineas.append("⚠️ Sujetas a cuota/normativa:")
        lineas += [f"• {f['especie']} – {f['flota']}" for f in normativa]
    if en_veda:
        lineas.append("⛔ En veda:")
        lineas += [f"• {f['especie']}" for f in en_veda]
    lineas.append(ref["nota"])
    return {"tipo": "pesca", "respuesta": "\n".join(lineas), "datos": flotas}


STOP_NOMBRE_PUERTO = {"puerto", "caleta", "terminal", "portuario", "general", "muelle",
                      "lacustre", "fluvial", "san", "juan", "martin", "del", "los", "las"}


def _tokens_puerto(p: dict) -> set[str]:
    t = _normalizar(f"{p.get('nombre', '')} {p.get('capitania', '')}")
    return {w for w in re.findall(r"[a-z]+", t) if len(w) >= 3 and w not in STOP_NOMBRE_PUERTO}


def _buscar_puertos_por_lugar(lista: list[dict], tokens: list[str], texto_n: str):
    """Devuelve (puertos, etiqueta) si el usuario mencionó una ciudad o puerto concreto."""
    ciudad, _ = _ciudad_en_texto(texto_n)
    if ciudad:
        terminos = ALIAS_CIUDAD_PUERTO.get(ciudad, [ciudad])
        res = [p for p in lista if any(t in _tokens_puerto(p) for t in terminos)]
        if res:
            return res, ciudad.replace("-", " ").title()

    encontrados = []
    for p in lista:
        tp = _tokens_puerto(p)
        if any(len(t) >= 3 and t not in _PALABRAS_BOT and any(_coincide(t, w) for w in tp) for t in tokens):
            encontrados.append(p)
    if encontrados:
        return encontrados, None
    return [], None


async def _resp_puertos(tokens: list[str], texto_n: str) -> dict:
    data = await obtener_estado_puertos()
    lista = data["puertos"]
    actualizado = data["ultima_actualizacion"]

    zona = None
    if "norte" in tokens:
        zona = "Norte"
    elif "sur" in tokens:
        zona = "Sur"
    elif "centro" in tokens:
        zona = "Centro"
    elif "oriente" in tokens:
        zona = "Oriente"

    quiere_abiertos = any(_coincide(t, k) for t in tokens for k in KW_ABIERTOS)
    quiere_cerrados = any(_coincide(t, k) for t in tokens for k in KW_CERRADOS)

    def es_abierto(p):
        return "abierto" in _normalizar(p.get("estado", ""))

    # Puerto o ciudad concreta
    lugar, etiqueta = _buscar_puertos_por_lugar(lista, tokens, texto_n)
    if lugar:
        if quiere_abiertos:
            lugar = [p for p in lugar if es_abierto(p)] or lugar
        elif quiere_cerrados:
            lugar = [p for p in lugar if not es_abierto(p)] or lugar
        titulo = f" en {etiqueta}" if etiqueta else ""
        lineas = [f"Estado de puertos{titulo} (DICAPI, act. {actualizado}):"]
        lineas += [f"• {p['nombre']}: {p['estado']} ({p['nivel']})" for p in lugar[:10]]
        if len(lugar) > 10:
            lineas.append(f"... y {len(lugar) - 10} más.")
        return {"tipo": "puertos", "respuesta": "\n".join(lineas), "datos": lugar[:10]}

    # Consulta general (todo el litoral o una zona)
    if zona in ("Norte", "Centro", "Sur"):
        base = [p for p in lista if p.get("zona") == zona]
    elif zona:
        base = [p for p in lista if zona in p.get("zona", "")]
    else:
        base = lista
    ambito = f" zona {zona}" if zona else ""
    abiertos = [p for p in base if es_abierto(p)]
    restringidos = [p for p in base if not es_abierto(p)]

    def agrupar(puertos):
        por_zona: dict[str, list[str]] = {}
        for p in puertos:
            por_zona.setdefault(p.get("zona", "Otros"), []).append(p["nombre"])
        return [f"• {z}: " + ", ".join(nombres) for z, nombres in por_zona.items()]

    if quiere_abiertos and not quiere_cerrados:
        lineas = [f"Puertos abiertos{ambito} ({len(abiertos)} de {len(base)}, DICAPI act. {actualizado}):"]
        lineas += agrupar(abiertos) if abiertos else ["• No hay puertos abiertos registrados."]
        datos = abiertos
    elif quiere_cerrados:
        lineas = [f"Puertos con restricciones{ambito} ({len(restringidos)} de {len(base)}, DICAPI act. {actualizado}):"]
        if restringidos:
            lineas += [f"• {p['nombre']}: {p['estado']} ({p['nivel']})" for p in restringidos]
        else:
            lineas.append("• Todos los puertos están abiertos.")
        datos = restringidos
    else:
        lineas = [f"Resumen de puertos{ambito} (DICAPI act. {actualizado}): "
                  f"{len(abiertos)} abiertos y {len(restringidos)} con restricción."]
        if restringidos:
            lineas.append("Con restricción:")
            lineas += [f"• {p['nombre']}: {p['estado']} ({p['nivel']})" for p in restringidos]
        lineas.append("Pídeme 'puertos abiertos' para ver cuáles están operativos.")
        datos = restringidos

    return {"tipo": "puertos", "respuesta": "\n".join(lineas), "datos": datos}


def _linea_pronostico(item: dict) -> str:
    txt = str(item.get("dt_txt", ""))[:16]
    try:
        txt = datetime.strptime(txt, "%Y-%m-%d %H:%M").strftime("%d/%m %H:%M")
    except ValueError:
        pass
    temp_c = item.get("main", {}).get("temp")
    desc = (item.get("weather") or [{}])[0].get("description", "")
    temp_txt = f"{temp_c:.0f}°C" if isinstance(temp_c, (int, float)) else "s/d"
    return f"• {txt}: {temp_txt}, {desc}"


async def _resp_pronostico(ciudad_key: str, ciudad_label: str, tokens: list[str], nota: str) -> dict:
    pron = await obtener_pronostico_por_ciudad(ciudad_key)
    lista = pron.get("list") if isinstance(pron, dict) else None
    if not lista:
        return {
            "tipo": "pronostico",
            "ciudad": ciudad_label,
            "respuesta": f"No pude obtener el pronóstico para {ciudad_label} en este momento.",
        }

    etiqueta = ""
    sel = lista[::3][:4]  # próximas horas, cada 3 h
    if any(_coincide(t, "manana") for t in tokens):
        fecha = (datetime.now(TZ_PERU) + timedelta(days=1)).strftime("%Y-%m-%d")
        manana = [i for i in lista if str(i.get("dt_txt", "")).startswith(fecha)]
        clave = [i for i in manana if str(i["dt_txt"])[11:13] in ("06", "12", "18")]
        if clave or manana:
            sel = clave or manana[:3]
            etiqueta = " de mañana"

    return {
        "tipo": "pronostico",
        "ciudad": ciudad_label,
        "respuesta": f"Pronóstico{etiqueta} para {ciudad_label}:\n" + "\n".join(_linea_pronostico(i) for i in sel) + nota,
        "datos": sel,
    }


async def _resp_clima(ciudad_key: str, ciudad_label: str, nota: str) -> dict:
    clima = await obtener_clima_por_ciudad(ciudad_key)
    if "error" in clima:
        return {
            "tipo": "clima",
            "ciudad": ciudad_label,
            "respuesta": f"No pude consultar el clima actual de {ciudad_label}.",
        }
    main = clima.get("main", {})
    desc = (clima.get("weather") or [{}])[0].get("description", "")
    viento_ms = clima.get("wind", {}).get("speed")
    viento_txt = f"{viento_ms} m/s ({viento_ms * 3.6:.0f} km/h)" if isinstance(viento_ms, (int, float)) else "s/d"
    return {
        "tipo": "clima",
        "ciudad": ciudad_label,
        "respuesta": (
            f"Clima actual en {ciudad_label}: {main.get('temp')}°C (sensación {main.get('feels_like')}°C), "
            f"{desc}, humedad {main.get('humidity')}% y viento {viento_txt}.{nota}"
        ),
        "datos": clima,
    }


@app.post("/api/bot")
async def responder_bot(payload: BotConsulta):
    texto_n = _normalizar(payload.mensaje.strip())
    tokens = _tokenizar(texto_n)

    ciudad_key, corregida_desde = _detectar_ciudad(texto_n, payload.ciudad)
    ciudad_label = ciudad_key.replace("-", " ").title()
    nota = f" (Entendí '{corregida_desde}' como {ciudad_label})" if corregida_desde else ""

    s_puertos = _puntaje(tokens, KW_PUERTOS)
    s_pesca = _puntaje(tokens, KW_PESCA)
    s_pron = _puntaje(tokens, KW_PRONOSTICO)
    s_clima = _puntaje(tokens, KW_CLIMA)

    # Pregunta mixta: "¿qué peces puedo pescar y qué puertos están abiertos?"
    if s_puertos and s_pesca:
        r_pesca = await _resp_pesca(tokens)
        r_puertos = await _resp_puertos(tokens, texto_n)
        return {
            "tipo": "pesca+puertos",
            "respuesta": r_pesca["respuesta"] + "\n\n" + r_puertos["respuesta"],
            "datos": {"pesca": r_pesca["datos"], "puertos": r_puertos["datos"]},
        }

    if s_puertos:
        return await _resp_puertos(tokens, texto_n)

    if s_pesca:
        return await _resp_pesca(tokens)

    if s_pron:
        return await _resp_pronostico(ciudad_key, ciudad_label, tokens, nota)

    if s_clima:
        return await _resp_clima(ciudad_key, ciudad_label, nota)

    return {
        "tipo": "ayuda",
        "respuesta": (
            "Puedo ayudarte con:\n"
            "• Clima actual: 'clima en Coishco'\n"
            "• Pronóstico: 'pronóstico de mañana en Chimbote'\n"
            "• Puertos (DICAPI): 'puertos abiertos', 'puertos en Chimbote', 'puertos cerrados'\n"
            "• Pesca (PRODUCE): '¿qué peces puedo pescar ahora?', '¿puedo pescar perico?', '¿qué está en veda?'"
        ),
    }