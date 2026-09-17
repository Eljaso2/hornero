(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web/src/components/DocumentCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocumentCard",
    ()=>DocumentCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
;
function DocumentCard({ documento }) {
    const dateDisplay = documento.fecha?.fechaDisplay || documento.fecha?.fechaInicio?.slice(0, 4) || '';
    const circa = documento.fecha?.circa ? 'c. ' : '';
    const imageUrl = documento.imagenPortada?.asset?.url || documento.archivos?.asset?.url || documento.archivos?.[0]?.asset?.url;
    const hasImage = !!imageUrl;
    // Alternate header colors like Digital Benin
    const headerClass = hasImage ? 'light-primary' : 'dark-primary';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: `/documento/${documento.slug.current}`,
        style: {
            textDecoration: 'none',
            color: 'inherit',
            display: 'block'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "doc-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `doc-thumb ${headerClass}`,
                    children: hasImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: imageUrl + '?w=600&h=600&fit=crop',
                        alt: documento.titulo,
                        loading: "lazy"
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCard.tsx",
                        lineNumber: 62,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "doc-thumb-placeholder",
                        children: "📄"
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCard.tsx",
                        lineNumber: 68,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "doc-body",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "list-item",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "doc-title",
                                children: documento.titulo
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/DocumentCard.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/web/src/components/DocumentCard.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "list-item",
                            children: [
                                dateDisplay && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "doc-meta",
                                    style: {
                                        marginBottom: '0.25rem'
                                    },
                                    children: [
                                        circa,
                                        dateDisplay
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                                    lineNumber: 82,
                                    columnNumber: 15
                                }, this),
                                documento.descripcion && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "doc-desc",
                                    children: documento.descripcion
                                }, void 0, false, {
                                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this),
                                documento.tiposDocumento && documento.tiposDocumento.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        gap: '0.25rem',
                                        flexWrap: 'wrap',
                                        marginTop: '0.4rem'
                                    },
                                    children: documento.tiposDocumento.map((tipo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "badge-tag custom",
                                            style: {
                                                background: tipo.color || '#343a40'
                                            },
                                            children: tipo.titulo
                                        }, tipo._id, false, {
                                            fileName: "[project]/web/src/components/DocumentCard.tsx",
                                            lineNumber: 93,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/components/DocumentCard.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "doc-footer",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "btn-enter",
                        children: "Ingresar"
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCard.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/web/src/components/DocumentCard.tsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/web/src/components/DocumentCard.tsx",
            lineNumber: 58,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/web/src/components/DocumentCard.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c = DocumentCard;
var _c;
__turbopack_context__.k.register(_c, "DocumentCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web/src/components/DocumentCatalog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocumentCatalog",
    ()=>DocumentCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/components/DocumentCard.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function DocumentCatalog({ documentos, regiones, localidades, periodos, tiposDocumento, temas }) {
    _s();
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [filterTipo, setFilterTipo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterPeriodo, setFilterPeriodo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterRegion, setFilterRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterLocalidad, setFilterLocalidad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterTema, setFilterTema] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // When region filter changes, clear localidad if it doesn't belong to that region
    const handleRegionChange = (regionId)=>{
        setFilterRegion(regionId);
        if (filterLocalidad && regionId) {
            const loc = localidades.find((l)=>l._id === filterLocalidad);
            if (loc?.region?._id && loc.region._id !== regionId) {
                setFilterLocalidad(null);
            }
        }
    };
    // Filter localidades: if region is selected, only show localidades from that region
    const filteredLocalidades = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DocumentCatalog.useMemo[filteredLocalidades]": ()=>{
            if (!filterRegion) return localidades;
            return localidades.filter({
                "DocumentCatalog.useMemo[filteredLocalidades]": (l)=>l.region?._id === filterRegion
            }["DocumentCatalog.useMemo[filteredLocalidades]"]);
        }
    }["DocumentCatalog.useMemo[filteredLocalidades]"], [
        localidades,
        filterRegion
    ]);
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DocumentCatalog.useMemo[filtered]": ()=>{
            return documentos.filter({
                "DocumentCatalog.useMemo[filtered]": (doc)=>{
                    if (search) {
                        const q = search.toLowerCase();
                        const match = doc.titulo?.toLowerCase().includes(q) || doc.descripcion?.toLowerCase().includes(q) || doc.codigoReferencia?.toLowerCase().includes(q);
                        if (!match) return false;
                    }
                    if (filterTipo && !doc.tiposDocumento?.some({
                        "DocumentCatalog.useMemo[filtered]": (t)=>t._id === filterTipo
                    }["DocumentCatalog.useMemo[filtered]"])) return false;
                    if (filterPeriodo && !doc.periodos?.some({
                        "DocumentCatalog.useMemo[filtered]": (p)=>p._id === filterPeriodo
                    }["DocumentCatalog.useMemo[filtered]"])) return false;
                    if (filterRegion && !doc.regiones?.some({
                        "DocumentCatalog.useMemo[filtered]": (r)=>r._id === filterRegion
                    }["DocumentCatalog.useMemo[filtered]"])) return false;
                    if (filterLocalidad && !doc.localidades?.some({
                        "DocumentCatalog.useMemo[filtered]": (l)=>l._id === filterLocalidad
                    }["DocumentCatalog.useMemo[filtered]"])) return false;
                    if (filterTema && !doc.temas?.some({
                        "DocumentCatalog.useMemo[filtered]": (t)=>t._id === filterTema
                    }["DocumentCatalog.useMemo[filtered]"])) return false;
                    return true;
                }
            }["DocumentCatalog.useMemo[filtered]"]);
        }
    }["DocumentCatalog.useMemo[filtered]"], [
        documentos,
        search,
        filterTipo,
        filterPeriodo,
        filterRegion,
        filterLocalidad,
        filterTema
    ]);
    const activeFilters = [
        filterTipo,
        filterPeriodo,
        filterRegion,
        filterLocalidad,
        filterTema
    ].filter(Boolean).length;
    const clearAll = ()=>{
        setFilterTipo(null);
        setFilterPeriodo(null);
        setFilterRegion(null);
        setFilterLocalidad(null);
        setFilterTema(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: '1.5rem'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    placeholder: "Buscar documentos...",
                    value: search,
                    onChange: (e)=>setSearch(e.target.value),
                    style: {
                        width: '100%',
                        maxWidth: 400,
                        padding: '0.5rem 0.75rem',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        background: '#fff',
                        border: '1px solid #dee2e6',
                        borderRadius: 0,
                        color: '#212529',
                        outline: 'none'
                    }
                }, void 0, false, {
                    fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                    marginBottom: '1.5rem',
                    alignItems: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            gap: '0.25rem',
                            flexWrap: 'wrap'
                        },
                        children: tiposDocumento.map((tipo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilterTipo(filterTipo === tipo._id ? null : tipo._id),
                                className: "badge-tag custom",
                                style: {
                                    background: filterTipo === tipo._id ? tipo.color || '#a08841' : '#343a40',
                                    color: '#fff',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.15s',
                                    padding: '0.2rem 0.5rem',
                                    fontFamily: 'inherit'
                                },
                                children: tipo.titulo
                            }, tipo._id, false, {
                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            color: '#dee2e6'
                        },
                        children: "|"
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterPeriodo || '',
                        onChange: (e)=>setFilterPeriodo(e.target.value || null),
                        style: {
                            background: '#fff',
                            color: '#495057',
                            border: '1px solid #dee2e6',
                            borderRadius: 0,
                            padding: '0.3rem 0.6rem',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Tiempo"
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this),
                            periodos.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("optgroup", {
                                    label: `${p.titulo} (${p.anioInicio}${p.anioFin ? `-${p.anioFin}` : '+'})`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: p._id,
                                            children: [
                                                p.titulo,
                                                " (",
                                                p.anioInicio,
                                                p.anioFin ? `-${p.anioFin}` : '+',
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                            lineNumber: 136,
                                            columnNumber: 15
                                        }, this),
                                        p.subPeriodos?.map((sp, si)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: p._id,
                                                disabled: true,
                                                children: [
                                                    "  ",
                                                    sp.titulo,
                                                    sp.anioInicio ? ` (${sp.anioInicio}${sp.anioFin ? `-${sp.anioFin}` : '+'})` : ''
                                                ]
                                            }, si, true, {
                                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                                lineNumber: 138,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, p._id, true, {
                                    fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterRegion || '',
                        onChange: (e)=>handleRegionChange(e.target.value || null),
                        style: {
                            background: '#fff',
                            color: '#495057',
                            border: '1px solid #dee2e6',
                            borderRadius: 0,
                            padding: '0.3rem 0.6rem',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Región"
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this),
                            regiones.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: r._id,
                                    children: r.titulo
                                }, r._id, false, {
                                    fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                    lineNumber: 162,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterLocalidad || '',
                        onChange: (e)=>setFilterLocalidad(e.target.value || null),
                        style: {
                            background: '#fff',
                            color: '#495057',
                            border: '1px solid #dee2e6',
                            borderRadius: 0,
                            padding: '0.3rem 0.6rem',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Localidad"
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            filteredLocalidades.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: l._id,
                                    children: l.titulo
                                }, l._id, false, {
                                    fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                    lineNumber: 182,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterTema || '',
                        onChange: (e)=>setFilterTema(e.target.value || null),
                        style: {
                            background: '#fff',
                            color: '#495057',
                            border: '1px solid #dee2e6',
                            borderRadius: 0,
                            padding: '0.3rem 0.6rem',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Tema"
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            temas.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: t._id,
                                    children: t.titulo
                                }, t._id, false, {
                                    fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    activeFilters > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: clearAll,
                        style: {
                            background: 'none',
                            border: '1px solid #a08841',
                            color: '#a08841',
                            borderRadius: 0,
                            padding: '0.25rem 0.5rem',
                            fontFamily: 'inherit',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                        },
                        children: "Limpiar"
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: '0.875rem',
                    color: '#6c757d',
                    marginBottom: '1rem'
                },
                children: [
                    filtered.length,
                    " documento",
                    filtered.length !== 1 ? 's' : ''
                ]
            }, void 0, true, {
                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-grid",
                children: filtered.map((doc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DocumentCard"], {
                        documento: doc
                    }, doc._id, false, {
                        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            filtered.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: 'center',
                    padding: '3rem',
                    color: '#6c757d',
                    fontSize: '0.9rem'
                },
                children: "No se encontraron documentos con los filtros seleccionados."
            }, void 0, false, {
                fileName: "[project]/web/src/components/DocumentCatalog.tsx",
                lineNumber: 239,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/web/src/components/DocumentCatalog.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_s(DocumentCatalog, "Jw+wf9nKt6FOJoYlLVQCdAAF8JU=");
_c = DocumentCatalog;
var _c;
__turbopack_context__.k.register(_c, "DocumentCatalog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=web_src_components_0zvk7tk._.js.map