#!/usr/bin/env python3
"""Analyze tenant metadata gaps in .chunks.json files.
Read-only: reports what would change, doesn't modify files."""
import json, os, sys
from pathlib import Path

RAG_DIR = Path("/Users/eljaso/Workspace/projects/hornero/biblioteca/rag")

# Rules: path pattern → tenant
PATH_RULES = [
    ("prensa-sindical/SIPREBA", "prensa"),
    ("prensa-sindical/sipreba", "prensa"),
    ("convenios-colectivos/CCT-420", "aceiteros"),
    ("convenios-colectivos/CCT-130", "comercio"),
    ("convenios-colectivos/CCT-124", "prensa"),
    ("convenios-colectivos/CCT-301", "prensa"),
    ("convenios-colectivos/CCT-541", "prensa"),
    ("convenios-colectivos/CCT-387", "aceiteros"),  # desmotadoras = aceitero sector
    ("convenios-colectivos/CCT-388", "aceiteros"),
    ("paritarias/aceitera", "aceiteros"),
    ("paritarias/desmotadora", "aceiteros"),
    ("paritarias/prensa", "prensa"),
    ("waisberg-aceiteros", "aceiteros"),
    ("fuentes-lorca", "aceiteros"),  # gestión del delegado aceitero
    ("el-trabajador-aceitero", "aceiteros"),  # prensa del sector
    ("vogelmann", "aceiteros"),  # específico del sector aceitero
    ("yofra", "shared"),  # habla al conjunto del movimiento obrero
]

# Content-based rules: keyword in id/title → tenant
CONTENT_RULES = [
    ("jasinski", "shared"),
    ("forestal", "shared"),
    ("tanino", "shared"),
    ("peron", "shared"),
    ("oit", "shared"),
    ("responsabilidad-empresarial", "shared"),
    ("inigo-carrera", "shared"),
    ("krotoschin", "shared"),
    ("bisceglia", "shared"),
    ("contreras", "shared"),
    ("herrera", "shared"),
    ("queirolo", "shared"),
    ("caruso", "shared"),
    ("ferreras", "shared"),
    ("ramacciotti", "shared"),
    ("anapios", "shared"),
    ("bertolo", "shared"),
    ("stagnaro", "shared"),
    ("efemeride", "shared"),
    ("LCT", "shared"),
    ("ley-20", "shared"),
    ("ley-11", "shared"),
    ("ley-24", "shared"),
    ("dec-351", "shared"),
    ("manual-salud", "shared"),
]

stats = {
    "total_files": 0,
    "total_chunks": 0,
    "chunks_with_tenant": 0,
    "chunks_without_tenant": 0,
    "changes": {},  # file → list of (chunk_id, old_tenant, new_tenant)
}

for chunks_file in sorted(RAG_DIR.rglob("*.chunks.json")):
    rel_path = chunks_file.relative_to(RAG_DIR)
    stats["total_files"] += 1

    with open(chunks_file, "r") as f:
        chunks = json.load(f)

    if not isinstance(chunks, list):
        continue

    file_changes = []
    for chunk in chunks:
        stats["total_chunks"] += 1
        chunk_id = chunk.get("id", "?")
        current_tenant = chunk.get("tenant", "").strip()

        if current_tenant:
            stats["chunks_with_tenant"] += 1
            continue

        stats["chunks_without_tenant"] += 1

        # Determine new tenant
        new_tenant = None
        path_str = str(rel_path)

        # Try path rules first
        for pattern, tenant in PATH_RULES:
            if pattern.lower() in path_str.lower():
                new_tenant = tenant
                break

        # Then content rules
        if not new_tenant:
            id_str = chunk.get("id", "").lower()
            title_str = chunk.get("title", "").lower()
            for keyword, tenant in CONTENT_RULES:
                if keyword.lower() in id_str or keyword.lower() in title_str:
                    new_tenant = tenant
                    break

        # Default: shared
        if not new_tenant:
            new_tenant = "shared"

        file_changes.append((chunk_id, current_tenant or "(empty)", new_tenant))
        chunk["_proposed_tenant"] = new_tenant  # store for --apply

    if file_changes:
        stats["changes"][str(rel_path)] = file_changes

# Print report
print("=" * 70)
print(f"REPORTE TENANT METADATA")
print(f"Archivos: {stats['total_files']}")
print(f"Chunks totales: {stats['total_chunks']}")
print(f"Chunks con tenant: {stats['chunks_with_tenant']}")
print(f"Chunks sin tenant: {stats['chunks_without_tenant']}")
print("=" * 70)

# Summary by new tenant
tenant_counts = {}
for file_path, changes in stats["changes"].items():
    for _, _, new_t in changes:
        tenant_counts[new_t] = tenant_counts.get(new_t, 0) + 1

print("\nDistribución de tenants asignados:")
for t, c in sorted(tenant_counts.items(), key=lambda x: -x[1]):
    print(f"  {t}: {c} chunks")

print(f"\nArchivos con cambios: {len(stats['changes'])}")
print()

# Show per-file details
for file_path, changes in sorted(stats["changes"].items()):
    # Count by new tenant in this file
    file_tenants = {}
    for _, _, new_t in changes:
        file_tenants[new_t] = file_tenants.get(new_t, 0) + 1
    tenant_str = ", ".join(f"{t}({c})" for t, c in sorted(file_tenants.items()))
    print(f"  {file_path}")
    print(f"    → {len(changes)} chunks → {tenant_str}")

# Apply changes if --apply flag
if "--apply" in sys.argv:
    print("\n" + "=" * 70)
    print("APLICANDO CAMBIOS...")
    applied = 0
    for chunks_file in sorted(RAG_DIR.rglob("*.chunks.json")):
        with open(chunks_file, "r") as f:
            chunks = json.load(f)
        if not isinstance(chunks, list):
            continue
        modified = False
        for chunk in chunks:
            if "_proposed_tenant" in chunk and not chunk.get("tenant", "").strip():
                chunk["tenant"] = chunk.pop("_proposed_tenant")
                applied += 1
                modified = True
            elif "_proposed_tenant" in chunk:
                del chunk["_proposed_tenant"]
        if modified:
            with open(chunks_file, "w") as f:
                json.dump(chunks, f, indent=2, ensure_ascii=False)
    print(f"✓ {applied} chunks actualizados con tenant")
else:
    print("\nPara aplicar los cambios, ejecutar: python3 fix_tenant_metadata.py --apply")
