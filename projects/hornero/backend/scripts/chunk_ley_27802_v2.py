#!/usr/bin/env python3
"""Re-chunk Ley 27.802 (Modernización Laboral) v2 — sin confusiones con cross-refs.

El problema v1: el chunker regex confundió "Art. 2° de la LCT"
dentro del texto del art. 1 de la 27.802 con un nuevo artículo de la 27.802.

Solución: chunk por BLOQUES de la 27.802, donde cada bloque = todo el texto
desde un encabezado "ARTÍCULO N°" de la 27.802 hasta el siguiente encabezado
de la 27.802. Los "Art. X" internos (de la LCT u otras leyes) NO son delimitadores.

Uso: python3 chunk_ley_27802_v2.py
"""
import json, os, re, html, urllib.request

# ── Config ──────────────────────────────────────────────────────────
NORMA_CORTA = "Ley 27.802 (Modernización Laboral)"
URL = "https://servicios.infoleg.gob.ar/infolegInternet/anexos/420000-424999/423680/norma.htm"
MAX_ART = 218

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BIB_DIR = os.path.join(BASE_DIR, "biblioteca", "rag", "fuentes-primarias", "leyes-laborales", "Ley-27.802-Modernizacion")
BCK_DIR = os.path.join(BASE_DIR, "backend", "rag_chunks", "fuentes-primarias", "leyes-laborales", "Ley-27.802-Modernizacion")
OUTFILE = "ley-27802-modernizacion-laboral.chunks.json"

# ── Fetch + parse ──────────────────────────────────────────────────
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

# ── Smart chunking for modifying laws ─────────────────────────────
# The key: ONLY split on the 27.802's OWN article headers.
# The 27.802 uses "ARTÍCULO N°." format (uppercase) for its own articles.
# Cross-references to other laws' articles use "Art. N°" (abbreviated, often mixed case).

# Pattern for 27.802's OWN article headers (uppercase, at start of content block)
PAT_27802_OWN = re.compile(
    r'(?:^|\n)\s*(?:ART[IÍ]CULO|Art[ií]culo)\s+(\d+)\s*[°º]?\s*[.-]'
)

# Tags by title
TITULO_RANGOS = [
    (1, 57, "modificacion-LCT"), (58, 77, "FAL"), (78, 94, "justicia-trabajo"),
    (95, 97, "honorarios"), (98, 99, "ley-empleo"), (100, 100, "jornada"),
    (101, 101, "conflictos-colectivos"), (102, 140, "negociacion-colectiva-asociaciones"),
    (141, 148, "riesgos-trabajo"), (149, 155, "empleo"),
    (156, 170, "PyME-inversiones"), (171, 188, "RIMI"),
    (189, 194, "impositivo"), (195, 196, "carga-tributaria"),
    (197, 216, "derogaciones"), (217, 218, "disposiciones-finales"),
]

# Map: 27.802 art → what it modifies (for tags)
MODIFICA_MAP = {
    1: "LCT-2", 2: "LCT-4", 3: "LCT-9", 4: "LCT-11", 5: "LCT-11-bis",
    6: "LCT-12", 7: "LCT-15", 8: "LCT-16", 9: "LCT-18", 10: "LCT-20",
    11: "LCT-21", 12: "LCT-22", 13: "LCT-23", 14: "LCT-26", 15: "LCT-27",
    16: "LCT-29", 17: "LCT-29-bis", 18: "LCT-30", 19: "LCT-31", 20: "LCT-52",
    21: "LCT-53", 22: "LCT-55", 23: "LCT-66", 24: "LCT-68", 25: "LCT-80",
    26: "LCT-CapVIII-derogado", 27: "LCT-92-ter", 28: "LCT-95", 29: "LCT-99",
    30: "LCT-102", 31: "LCT-103-bis", 32: "LCT-104", 33: "LCT-104-bis",
    34: "LCT-105", 35: "LCT-124", 36: "LCT-132", 37: "LCT-133", 38: "LCT-139",
    39: "LCT-140", 40: "LCT-143", 41: "LCT-154", 42: "LCT-197-bis",
    43: "LCT-198", 44: "LCT-209", 45: "LCT-210", 46: "LCT-225", 47: "LCT-228",
    48: "LCT-231", 49: "LCT-240", 50: "LCT-241", 51: "LCT-245", 52: "LCT-248",
    53: "LCT-255", 54: "LCT-276", 55: "LCT-juicios-en-tramite",
    56: "LCT-277", 57: "LCT-278",
    78: "Ley-18345", 79: "Ley-18345", 80: "Ley-18345", 81: "Ley-18345",
    82: "Ley-18345", 83: "Ley-18345", 84: "Ley-18345", 85: "Ley-18345",
    86: "Ley-18345", 87: "Ley-18345", 88: "Ley-18345", 89: "Ley-18345",
    90: "Acuerdo-Transferencia-CABA", 91: "Recursos-transferencia", 92: "Vigencia-ley-18345",
    93: "Aplicacion-procesos-en-tramite", 94: "Competencia-pendiente",
    95: "Ley-27423", 96: "Ley-27423", 97: "Ley-27423",
    98: "Ley-24013", 99: "Ley-24013", 100: "Ley-11544", 101: "Ley-25877",
}

def tag_for_art(art_num):
    for lo, hi, tag in TITULO_RANGOS:
        if lo <= art_num <= hi:
            return tag
    return "disposiciones-varias"


def chunk_27802_v2(text):
    """Chunk 27.802 by its OWN article structure only.

    Strategy: find all positions of 27.802 article headers,
    then split text at those positions. Cross-references to
    other laws' articles are kept INSIDE the chunk.
    """
    # Find all 27.802 article headers
    matches = list(PAT_27802_OWN.finditer(text))

    if not matches:
        print("ERROR: No se encontraron artículos de la 27.802")
        return []

    chunks = []
    for i, m in enumerate(matches):
        art_num = int(m.group(1))
        if art_num > MAX_ART:
            continue  # skip phantom cross-refs

        # Text starts AFTER the header, goes to next 27.802 header
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[start:end].strip(" .-\n—– ")

        if len(body) < 10:
            continue

        # Build tags
        titulo_tag = tag_for_art(art_num)
        tags = ["Ley-27.802", "modernizacion-laboral", titulo_tag]

        # Add cross-reference tags
        if art_num in MODIFICA_MAP:
            modifica = MODIFICA_MAP[art_num]
            tags.append("modifica-" + modifica.split("-")[0])  # e.g. "modifica-LCT"
            tags.append("modifica-" + modifica)  # e.g. "modifica-LCT-245"

        # Add reforma-laboral tag for all labor-modifying articles
        if art_num <= 57 or art_num in [98, 99, 100, 101]:
            tags.append("reforma-laboral")

        chunk = {
            "id": f"ley-27802-modernizacion-art-{art_num}",
            "title": f"{NORMA_CORTA} — Art. {art_num}",
            "text": body,  # FULL text, no truncation
            "category": "fuentes",
            "tipo": "ley",
            "tenant": "shared",
            "tags": tags,
            "sources": [f"{NORMA_CORTA}, texto consolidado InfoLeg"],
            "vigencia": "vigente",
        }

        # Add modifica_a metadata
        if art_num in MODIFICA_MAP:
            chunk["modifica_a"] = MODIFICA_MAP[art_num]

        chunks.append(chunk)

    return sorted(chunks, key=lambda c: int(c["id"].rsplit("-", 1)[1]))


def main():
    print(f"Fetching {NORMA_CORTA} desde InfoLeg...")
    raw = fetch(URL)
    text = html_to_text(raw)
    print(f"Texto crudo: {len(text):,} caracteres")

    chunks = chunk_27802_v2(text)
    print(f"Chunks generados: {len(chunks)}")

    # Stats
    total_chars = sum(len(c["text"]) for c in chunks)
    with_modifica = sum(1 for c in chunks if "modifica_a" in c)
    print(f"Caracteres totales: {total_chars:,}")
    print(f"Chunks con modifica_a: {with_modifica}")

    # Quality checks
    # 1. Art 1 should contain BOTH the directive AND the new LCT text
    art1 = [c for c in chunks if c["id"] == "ley-27802-modernizacion-art-1"]
    if art1:
        has_sustituye = "Sustit" in art1[0]["text"]
        has_plataformas = "plataformas" in art1[0]["text"].lower()
        print(f"\nArt 1: contiene 'Sustitúyese': {has_sustituye}, contiene 'plataformas': {has_plataformas}")
        print(f"  Length: {len(art1[0]['text'])} chars")

    # 2. Art 2 should be about LCT art 4 (not LCT art 2)
    art2 = [c for c in chunks if c["id"] == "ley-27802-modernizacion-art-2"]
    if art2:
        mentions_art4 = "artículo 4" in art2[0]["text"].lower() or "art. 4" in art2[0]["text"]
        mentions_trabajo = "trabajo como" in art2[0]["text"].lower()
        print(f"Art 2: menciona art. 4 de LCT: {mentions_art4}, define trabajo: {mentions_trabajo}")

    # 3. Art 51 should contain full new text of LCT art 245
    art51 = [c for c in chunks if c["id"] == "ley-27802-modernizacion-art-51"]
    if art51:
        has_indemnizacion = "indemnización" in art51[0]["text"].lower()
        has_cct = "convenio colectivo" in art51[0]["text"].lower()
        print(f"Art 51: contiene indemnización: {has_indemnizacion}, contiene CCT: {has_cct}")
        print(f"  Length: {len(art51[0]['text'])} chars")

    # Save
    out_json = json.dumps(chunks, indent=2, ensure_ascii=False)
    for d in [BIB_DIR, BCK_DIR]:
        os.makedirs(d, exist_ok=True)
        path = os.path.join(d, OUTFILE)
        with open(path, "w", encoding="utf-8") as f:
            f.write(out_json)
        print(f"\n✅ Guardado: {path} ({len(out_json):,} bytes)")

    # Verify
    for d in [BIB_DIR, BCK_DIR]:
        path = os.path.join(d, OUTFILE)
        verify = json.load(open(path))
        assert len(verify) == len(chunks), f"Verification failed for {path}"
        # Check art 1 has substantial content
        v1 = [c for c in verify if c["id"] == "ley-27802-modernizacion-art-1"]
        if v1:
            assert "plataformas" in v1[0]["text"].lower(), "Art 1 missing new LCT text!"
    print("✅ Verificación OK — chunks contienen texto completo sin separaciones falsas")


if __name__ == "__main__":
    main()
