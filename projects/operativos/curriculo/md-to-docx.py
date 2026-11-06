#!/usr/bin/env python3
"""
CV Markdown → Word (.docx)
Reuses the same line-classification logic as md-to-pdf.py
but writes a styled Word document matching the PDF's academic look.
"""
import re
import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

MD_PATH = "/Users/eljaso/Workspace/projects/operativos/curriculo/reservorio/02-cv-actualizado.md"
OUTPUT_DOCX = "/Users/eljaso/Documents/Currículos/CV_Jasinski_2026.docx"

# ─── COLORS ───
AZUL = RGBColor(0x2a, 0x5d, 0x8f)
DARK = RGBColor(0x1a, 0x1a, 0x1a)
MED_DARK = RGBColor(0x3a, 0x3a, 0x3a)
MID = RGBColor(0x44, 0x44, 0x44)
LIGHT = RGBColor(0x55, 0x55, 0x55)
BODY = RGBColor(0x22, 0x22, 0x22)

# ─── FONTS ───
SANS = 'Calibri'
SERIF = 'Georgia'

# ─── PATTERNS (same as md-to-pdf.py) ───
MAJOR_SECTION = re.compile(r'^(\d+)\.\s+[A-ZÁÉÍÓÚÑ]')
SUB_SECTION = re.compile(r'^(\d+\.\d+)\s+')
TITLE_LINE = 'ALEJANDRO JASINSKI'
SUBTITLE_PAT = re.compile(r'^Doctor y Licenciado')
FIELD_LABEL = re.compile(r'^((?:Institución|Programa|Período|Rol|Cargo|Director|Co-Director|Defensa|Calificación|Jurado|Promedio|Beca asociada|Código|Unidad de radicación|Directores|Cotitular|Co-docente|Codocente|Docente titular|Materia|Carrera|Cátedra|Modalidad|Carácter|Subtítulo|Nivel|Directores del curso|Link|Actividades|Líneas de investigación|Área|Fecha de nacimiento|Nacionalidad|DNI|WhatsApp|Correo electrónico|Instagram|ORCID|Academia\.edu|Perfil UBA|Sitio|Especial)\s*:\s*)', re.IGNORECASE)
BULLET_LINE = re.compile(r'^\s*•\s+')
SUB_LIST_A = re.compile(r'^\s*(a|b|c|d|e|f)\)\s+')
EMPTY_LINE = re.compile(r'^\s*$')

# ─── HELPERS ───
def add_bottom_border(paragraph, color='2a5d8f', size='1.8'):
    """Add a bottom border to a paragraph."""
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), size)
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), color)
    pBdr.append(bottom)
    pPr.append(pBdr)

def set_spacing(paragraph, before=0, after=0, line=None):
    pf = paragraph.paragraph_format
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    if line:
        pf.line_spacing = Pt(line)

def add_run(paragraph, text, font_name=None, size=None, bold=False, color=None, italic=False):
    run = paragraph.add_run(text)
    run.bold = bold
    run.italic = italic
    if font_name:
        run.font.name = font_name
    if size:
        run.font.size = Pt(size)
    if color:
        run.font.color.rgb = color
    return run

def clean_text(text):
    """Remove markdown bold markers."""
    return text.replace('**', '')

def parse_bold_text(text):
    """Parse text with **bold** markers into runs info list: [(text, is_bold)]."""
    parts = []
    pattern = re.compile(r'\*\*(.+?)\*\*')
    last = 0
    for m in pattern.finditer(text):
        if m.start() > last:
            parts.append((text[last:m.start()], False))
        parts.append((m.group(1), True))
        last = m.end()
    if last < len(text):
        parts.append((text[last:], False))
    return parts

# ─── READ ───
with open(MD_PATH, 'r') as f:
    raw_lines = f.readlines()

# ─── CREATE DOCUMENT ───
doc = Document()

# Set default font
style = doc.styles['Normal']
font = style.font
font.name = SERIF
font.size = Pt(10)
font.color.rgb = BODY
pf = style.paragraph_format
pf.space_before = Pt(2)
pf.space_after = Pt(2)
pf.line_spacing = Pt(15)

# Set margins
for section in doc.sections:
    section.top_margin = Cm(1.8)
    section.bottom_margin = Cm(2.2)
    section.left_margin = Cm(1.8)
    section.right_margin = Cm(1.8)

# ─── PROCESS LINES ───
i = 0
while i < len(raw_lines):
    stripped = raw_lines[i].strip()

    # Empty line
    if EMPTY_LINE.match(stripped):
        i += 1
        continue

    # Title: ALEJANDRO JASINSKI
    if stripped == TITLE_LINE:
        p = doc.add_paragraph()
        set_spacing(p, before=0, after=2)
        add_run(p, stripped, SANS, 22, bold=True, color=DARK)
        i += 1
        continue

    # Subtitle: Doctor y Licenciado...
    if SUBTITLE_PAT.match(stripped):
        p = doc.add_paragraph()
        set_spacing(p, before=0, after=4)
        add_run(p, stripped, SANS, 10.5, color=LIGHT)
        add_bottom_border(p, '2a5d8f', '12')  # thicker border
        i += 1
        continue

    # Third line: Universidad de Buenos Aires
    if stripped == 'Universidad de Buenos Aires' and i < 5:
        p = doc.add_paragraph()
        set_spacing(p, before=0, after=8)
        add_run(p, stripped, SERIF, 10, color=BODY)
        i += 1
        continue

    # Major section: 1. DATOS PERSONALES, 2. PERFIL...
    if MAJOR_SECTION.match(stripped):
        p = doc.add_paragraph()
        set_spacing(p, before=16, after=3)
        add_run(p, stripped, SANS, 12, bold=True, color=AZUL)
        add_bottom_border(p, '2a5d8f', '9')  # 1.8pt
        i += 1
        continue

    # Sub-section: 5.1, 6.1, etc.
    if SUB_SECTION.match(stripped):
        p = doc.add_paragraph()
        set_spacing(p, before=10, after=3)
        add_run(p, stripped, SANS, 11, bold=True, color=MED_DARK)
        i += 1
        continue

    # Sub-list topic headers: a) b) c) d)
    if SUB_LIST_A.match(stripped):
        text = SUB_LIST_A.sub('', stripped)
        p = doc.add_paragraph()
        set_spacing(p, before=6, after=1)
        add_run(p, text, SANS, 10, bold=False, color=AZUL)
        add_bottom_border(p, 'cccccc', '3')  # thin grey
        i += 1
        continue

    # Field label lines: Institución: ..., Período: ..., etc.
    if FIELD_LABEL.match(stripped):
        match = FIELD_LABEL.match(stripped)
        label = match.group(1).rstrip(': ')
        value = stripped[match.end():].strip()
        p = doc.add_paragraph()
        set_spacing(p, before=2, after=2)
        add_run(p, f'{label}: ', SANS, 10, bold=True, color=AZUL)
        # Parse value for bold markers
        parts = parse_bold_text(value)
        for text, is_bold in parts:
            if text:
                add_run(p, text, SERIF, 10, bold=is_bold, color=BODY)
        i += 1
        continue

    # Bullet items: • ...
    if BULLET_LINE.match(stripped):
        text = BULLET_LINE.sub('', stripped)
        p = doc.add_paragraph()
        set_spacing(p, before=2, after=2, line=14.5)
        # Add bullet character
        add_run(p, '• ', SANS, 10, color=BODY)
        # Parse for bold
        parts = parse_bold_text(text)
        for txt, is_bold in parts:
            if txt:
                add_run(p, txt, SERIF, 10, bold=is_bold, color=BODY)
        # Indent
        p.paragraph_format.left_indent = Cm(0.6)
        p.paragraph_format.first_line_indent = Cm(-0.4)
        i += 1
        continue

    # Remaining lines — could be sub-sub headers or regular text
    prev_empty = (i > 0 and EMPTY_LINE.match(raw_lines[i-1].strip()))
    is_short = len(stripped) < 60
    no_colon = ':' not in stripped
    no_url = not stripped.startswith('http')

    if prev_empty and is_short and no_colon and no_url:
        # Sub-sub header (e.g., "Doctorado en Historia")
        p = doc.add_paragraph()
        set_spacing(p, before=6, after=2)
        add_run(p, stripped, SANS, 10, bold=True, color=MID)
        i += 1
        continue

    # Regular text paragraph
    p = doc.add_paragraph()
    set_spacing(p, before=2, after=2)
    parts = parse_bold_text(stripped)
    for txt, is_bold in parts:
        if txt:
            add_run(p, txt, SERIF, 10, bold=is_bold, color=BODY)
    i += 1

# ─── SAVE ───
doc.save(OUTPUT_DOCX)
print(f"✓ Word saved to {OUTPUT_DOCX}")
