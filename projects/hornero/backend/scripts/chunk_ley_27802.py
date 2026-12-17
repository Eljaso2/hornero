#!/usr/bin/env python3
"""Chunk Ley 27.802 (Modernización Laboral) con texto completo y formato RAG.

Uso: python3 chunk_ley_27802.py

Genera:
  - biblioteca/rag/fuentes-primarias/leyes-laborales/Ley-27.802-Modernizacion/ley-27802-modernizacion-laboral.chunks.json
  - backend/rag_chunks/fuentes-primarias/leyes-laborales/Ley-27.802-Modernizacion/ley-27802-modernizacion-laboral.chunks.json
"""
import json, os, re, html, urllib.request, sys

# ── Config ──────────────────────────────────────────────────────────────
NORMA_ID = "LEY_27802_MODERNIZACION"
NORMA = "Ley 27.802"
NORMA_CORTA = "Ley 27.802 (Modernización Laboral)"
URL = "https://servicios.infoleg.gob.ar/infolegInternet/anexos/420000-424999/423680/norma.htm"
MAX_ART = 218  # La ley tiene 218 artículos

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BIB_DIR = os.path.join(BASE_DIR, "biblioteca", "rag", "fuentes-primarias", "leyes-laborales", "Ley-27.802-Modernizacion")
BCK_DIR = os.path.join(BASE_DIR, "backend", "rag_chunks", "fuentes-primarias", "leyes-laborales", "Ley-27.802-Modernizacion")
OUTFILE = "ley-27802-modernizacion-laboral.chunks.json"

# ── Tags por título ────────────────────────────────────────────────────
TITULO_TAGS = {
    1: "modificacion-LCT",
    2: "FAL",
    3: "justicia-trabajo",
    4: "honorarios",
    5: "ley-empleo",
    6: "jornada",
    7: "conflictos-colectivos",
    8: "negociacion-colectiva",
    9: "asociaciones-sindicales",
    10: "riesgos-trabajo",
    11: "empleo",
    12: "PyME",
    13: "inversiones",
    14: "RIMI",
    15: "incentivo-formalizacion",
    16: "promocion-empleo",
    17: "capacitacion",
    18: "seguridad-social",
    19: "obras-sociales",
    20: "previsional",
    21: "vivienda",
    22: "consumo",
    23: "turismo",
    24: "impositivo",
    25: "carga-tributaria",
    26: "derogaciones",
}

# Rango de artículos por título (aproximado, para tagging)
TITULO_RANGOS = [
    (1, 57, 1),     # Título I: Modif. LCT
    (58, 77, 2),    # Título II: FAL
    (78, 94, 3),    # Título III: Justicia del Trabajo
    (95, 97, 4),    # Título IV: Honorarios
    (98, 99, 5),    # Título V: Ley Empleo
    (100, 100, 6),  # Título VI: Jornada
    (101, 101, 7),  # Título VII: Conflictos Colectivos
    (102, 130, 8),  # Título VIII: Negociación Colectiva
    (131, 140, 9),  # Título IX: Asociaciones Sindicales
    (141, 148, 10), # Título X: Riesgos del Trabajo
    (149, 155, 11), # Título XI: Empleo
    (156, 160, 12), # Título XII: PyME
    (161, 170, 13), # Título XIII: Inversiones
    (171, 180, 14), # Título XIV: RIMI
    (181, 185, 15), # Título XV: Incentivo Formalización
    (186, 188, 16), # Título XVI: Promoción Empleo
    (189, 192, 17), # Título XVII: Capacitación
    (193, 194, 18), # Título XVIII: Seguridad Social (approx)
    (195, 196, 25), # Título XXV: Carga Tributaria
    (197, 216, 26), # Título XXVI: Derogaciones
    (217, 218, 0),  # Disposiciones finales
]

def titulo_for_art(art_num):
    for lo, hi, t in TITULO_RANGOS:
        if lo <= art_num <= hi:
            return t
    return 0

# ── Fetch + parse ──────────────────────────────────────────────────────
def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (HorneroLibrary)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        raw = r.read()
        charset = r.headers.get_content_charset()
    if charset:
        try: return raw.decode(charset, "ignore")
        except: pass
    try: return raw.decode("utf-8")
    except: return raw.decode("cp1252", "ignore")

def html_to_text(h):
    h = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", h)
    t = re.sub(r"<[^>]+>", " ", h)
    t = html.unescape(t)
    return re.sub(r"[ \t\r]+", " ", t)

# ── Chunking ───────────────────────────────────────────────────────────
PAT_ABBR = re.compile(r"\bArt\.\s*(\d+)\s*(bis|ter|qu[aá]ter)?\s*[°ºª]?\.?")
PAT_FULL = re.compile(r"\b(?:ART[IÍ]CULO|Art[ií]culo)\s+(\d+)\s*(bis|ter|qu[aá]ter)?\s*[°ºª]?")

def blocks(text, pat):
    ms = list(pat.finditer(text))
    best = {}
    for i, m in enumerate(ms):
        art = m.group(1) + (" " + m.group(2).lower() if m.group(2) else "")
        art_num = int(m.group(1))
        if art_num > MAX_ART:
            continue  # skip cross-references to other laws
        s = m.end()
        e = ms[i + 1].start() if i + 1 < len(ms) else len(text)
        body = text[s:e].strip(" .-\n—– ")
        if len(body) < 15:
            continue
        if art not in best or len(body) > len(best[art]):
            best[art] = body
    return best

def chunk_27802(text):
    abbr = blocks(text, PAT_ABBR)
    full = blocks(text, PAT_FULL)
    best = abbr if len(abbr) >= len(full) else full

    chunks = []
    for art, body in best.items():
        art_num = int(art.split()[0])
        titulo_n = titulo_for_art(art_num)
        tag_titulo = TITULO_TAGS.get(titulo_n, "")
        titulo_text = re.split(r"\.\s", body, 1)[0].strip()[:120]

        chunks.append({
            "id": f"ley-27802-modernizacion-art-{art.replace(' ', '-')}",
            "title": f"{NORMA_CORTA} — Art. {art}",
            "text": body,  # SIN truncar
            "category": "fuentes",
            "tipo": "ley",
            "tenant": "shared",
            "tags": ["Ley-27.802", "modernizacion-laboral", tag_titulo, "reforma-laboral"],
            "sources": [f"{NORMA_CORTA}, texto consolidado InfoLeg"],
            "vigencia": "vigente",
        })

    def _k(c):
        try: return int(c["id"].rsplit("-", 1)[1].split("-")[0])
        except: return 10**9
    return sorted(chunks, key=_k)

# ── Main ───────────────────────────────────────────────────────────────
def main():
    print(f"Fetching {NORMA_CORTA} desde InfoLeg...")
    raw = fetch(URL)
    text = html_to_text(raw)
    print(f"Texto crudo: {len(text):,} caracteres")

    chunks = chunk_27802(text)
    print(f"Chunks generados: {len(chunks)}")

    # Stats
    total_chars = sum(len(c["text"]) for c in chunks)
    long_chunks = [c for c in chunks if len(c["text"]) > 2000]
    print(f"Caracteres totales: {total_chars:,}")
    print(f"Chunks > 2000 chars: {len(long_chunks)}")

    # Show sample
    print(f"\nPrimer chunk:")
    print(json.dumps(chunks[0], indent=2, ensure_ascii=False)[:500])
    print(f"\nÚltimo chunk:")
    print(json.dumps(chunks[-1], indent=2, ensure_ascii=False)[:500])

    # Save
    out_json = json.dumps(chunks, indent=2, ensure_ascii=False)
    for d in [BIB_DIR, BCK_DIR]:
        os.makedirs(d, exist_ok=True)
        path = os.path.join(d, OUTFILE)
        with open(path, "w", encoding="utf-8") as f:
            f.write(out_json)
        print(f"✅ Guardado: {path} ({len(out_json):,} bytes)")

    # Verify
    for d in [BIB_DIR, BCK_DIR]:
        path = os.path.join(d, OUTFILE)
        verify = json.load(open(path))
        assert len(verify) == len(chunks), f"Verification failed for {path}"
    print("✅ Verificación OK")

if __name__ == "__main__":
    main()
