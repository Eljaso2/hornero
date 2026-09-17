module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/web/src/app/documento/[slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DocumentoPage,
    "generateStaticParams",
    ()=>generateStaticParams,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/sanity.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/queries.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$RawDataPanel$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/components/RawDataPanel.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
const revalidate = 60;
async function generateStaticParams() {
    const documentos = await __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_DOCUMENTOS"]);
    return documentos.map((doc)=>({
            slug: doc.slug.current
        }));
}
async function DocumentoPage({ params }) {
    const { slug } = await params;
    const doc = await __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DOCUMENTO_BY_SLUG"], {
        slug
    });
    if (!doc) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    // Recursive renderer for sub-periods (depth is bounded by GROQ query: 3 levels)
    function renderSubPeriodos(subs, depth = 0) {
        const fontSize = Math.max(0.72, 0.82 - depth * 0.06);
        const color = depth === 0 ? '#6c757d' : '#868e96';
        return subs.map((sp, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: `${fontSize}rem`,
                            color,
                            lineHeight: 1.6
                        },
                        children: [
                            sp.titulo,
                            sp.anioInicio ? ` (${sp.anioInicio}${sp.anioFin ? `-${sp.anioFin}` : '+'})` : ''
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    sp.subPeriodos?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginLeft: '1rem',
                            borderLeft: '2px solid #dee2e6',
                            paddingLeft: '0.5rem'
                        },
                        children: renderSubPeriodos(sp.subPeriodos, depth + 1)
                    }, void 0, false, {
                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this)
                ]
            }, i, true, {
                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this));
    }
    const dateDisplay = doc.fecha?.fechaDisplay || (doc.fecha?.fechaInicio ? doc.fecha.fechaInicio.slice(0, 10) : '');
    const circa = doc.fecha?.circa ? 'c. ' : '';
    const rolLabels = {
        'empresa-desalojo': 'Empresa responsable de desalojos',
        'fuerza-represiva': 'Fuerza represiva',
        'organizador-huelga': 'Organizador de huelga',
        'sindicato': 'Sindicato',
        'autor-productor': 'Autor / productor',
        'destinatario': 'Destinatario',
        'legislador': 'Legislador',
        'fiscal-investigador': 'Fiscal / investigador',
        'testigo': 'Testigo',
        'otro': 'Otro'
    };
    const nivelDescripcionLabels = {
        'fondo': 'Fondo',
        'serie': 'Serie',
        'unidad-compuesta': 'Unidad documental compuesta',
        'pieza-suelta': 'Unidad documental simple (pieza suelta)'
    };
    const soporteLabels = {
        'papel': 'Papel',
        'fotografia': 'Fotografía',
        'cinta-magnetica': 'Cinta magnética',
        'vidrio': 'Vidrio (placa fotográfica)',
        'digital-nativo': 'Digital nativo',
        'otro': 'Otro'
    };
    const idiomaLabels = {
        'es': 'Español',
        'en': 'Inglés',
        'it': 'Italiano',
        'pt': 'Portugués',
        'de': 'Alemán',
        'fr': 'Francés',
        'gn': 'Guaraní',
        'otro': 'Otro'
    };
    const nivelAccesoLabels = {
        'publico': {
            label: 'Público',
            color: '#28a745'
        },
        'restringido': {
            label: 'Restringido',
            color: '#dc3545'
        },
        'confidencial': {
            label: 'Confidencial',
            color: '#6c757d'
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "section-body",
            style: {
                paddingTop: '2rem'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '0.75rem',
                        letterSpacing: '0.08em',
                        color: '#6c757d',
                        textTransform: 'uppercase',
                        marginBottom: '1rem'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/catalogo",
                            style: {
                                color: '#6c757d'
                            },
                            children: "Archivo"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                margin: '0 0.4rem'
                            },
                            children: "→"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Documento"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        gap: '0.5rem',
                        flexWrap: 'wrap',
                        marginBottom: '1rem',
                        alignItems: 'center'
                    },
                    children: [
                        doc.codigoReferencia && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: '0.72rem',
                                fontFamily: 'monospace',
                                letterSpacing: '0.04em',
                                background: '#f8f9fa',
                                border: '1px solid #dee2e6',
                                padding: '0.15rem 0.5rem',
                                color: '#495057'
                            },
                            children: doc.codigoReferencia
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 101,
                            columnNumber: 13
                        }, this),
                        doc.nivelDescripcion && nivelDescripcionLabels[doc.nivelDescripcion] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "badge-tag",
                            style: {
                                background: '#495057'
                            },
                            children: nivelDescripcionLabels[doc.nivelDescripcion]
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 110,
                            columnNumber: 13
                        }, this),
                        doc.nivelAcceso && nivelAccesoLabels[doc.nivelAcceso] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                color: nivelAccesoLabels[doc.nivelAcceso].color,
                                border: `1px solid ${nivelAccesoLabels[doc.nivelAcceso].color}`,
                                padding: '0.1rem 0.45rem'
                            },
                            children: nivelAccesoLabels[doc.nivelAcceso].label
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 115,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '0.5rem',
                        display: 'flex',
                        gap: '0.3rem',
                        flexWrap: 'wrap'
                    },
                    children: doc.tiposDocumento?.map((tipo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "badge-tag custom",
                            style: {
                                background: tipo.color || '#343a40'
                            },
                            children: tipo.titulo
                        }, tipo._id, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 127,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    style: {
                        fontFamily: 'inherit',
                        fontWeight: 800,
                        fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                        color: '#212529',
                        marginBottom: '0.5rem',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.15
                    },
                    children: doc.titulo
                }, void 0, false, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                dateDisplay && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '0.88rem',
                        color: '#6c757d',
                        marginBottom: '1.5rem'
                    },
                    children: [
                        circa,
                        dateDisplay
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 146,
                    columnNumber: 11
                }, this),
                doc.descripcion && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '1rem',
                        lineHeight: 1.7,
                        color: '#495057',
                        maxWidth: '72ch',
                        marginBottom: '2rem'
                    },
                    children: doc.descripcion
                }, void 0, false, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 153,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                    },
                    children: [
                        doc.regiones?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Regiones"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this),
                                doc.regiones.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '0.88rem',
                                            color: '#495057'
                                        },
                                        children: r.titulo
                                    }, r._id, false, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 163,
                                        columnNumber: 45
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 161,
                            columnNumber: 13
                        }, this),
                        doc.localidades?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Localidades"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 15
                                }, this),
                                doc.localidades.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '0.88rem',
                                            color: '#495057'
                                        },
                                        children: [
                                            l.titulo,
                                            l.region ? ` (${l.region.titulo})` : l.departamento ? ` (${l.departamento})` : ''
                                        ]
                                    }, l._id, true, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 169,
                                        columnNumber: 48
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 167,
                            columnNumber: 13
                        }, this),
                        doc.periodos?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Tiempo"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 174,
                                    columnNumber: 15
                                }, this),
                                doc.periodos.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: '0.88rem',
                                                    color: '#495057',
                                                    fontWeight: 600
                                                },
                                                children: [
                                                    p.titulo,
                                                    " (",
                                                    p.anioInicio,
                                                    p.anioFin ? `-${p.anioFin}` : '+',
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                                lineNumber: 177,
                                                columnNumber: 19
                                            }, this),
                                            p.subPeriodos?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    marginLeft: '1rem',
                                                    borderLeft: '2px solid #dee2e6',
                                                    paddingLeft: '0.5rem'
                                                },
                                                children: renderSubPeriodos(p.subPeriodos)
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                                lineNumber: 179,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, p._id, true, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, this),
                        doc.entesProductores?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Entes productores"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, this),
                                doc.entesProductores.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '0.88rem',
                                            color: '#495057'
                                        },
                                        children: [
                                            e.actor?.nombre,
                                            e.rol && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    fontSize: '0.72rem',
                                                    color: '#a08841',
                                                    fontWeight: 600,
                                                    marginLeft: '0.5rem',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.05em'
                                                },
                                                children: rolLabels[e.rol] || e.rol
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                                lineNumber: 193,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, i, true, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 17
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 188,
                            columnNumber: 13
                        }, this),
                        doc.institucionCustodia && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Institución de custodia"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.88rem',
                                        color: '#495057'
                                    },
                                    children: [
                                        doc.institucionCustodia.titulo,
                                        doc.institucionCustodia.ubicacion ? ` — ${doc.institucionCustodia.ubicacion}` : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 199,
                            columnNumber: 13
                        }, this),
                        doc.temas?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Temas"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        gap: '0.3rem',
                                        flexWrap: 'wrap'
                                    },
                                    children: doc.temas.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "badge-tag amber",
                                            children: t.titulo
                                        }, t._id, false, {
                                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                            lineNumber: 211,
                                            columnNumber: 44
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this),
                        doc.formatosSalida?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Formatos de salida"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 217,
                                    columnNumber: 15
                                }, this),
                                doc.formatosSalida.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '0.88rem',
                                            color: '#495057'
                                        },
                                        children: f.titulo
                                    }, f._id, false, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 218,
                                        columnNumber: 51
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this),
                        doc.soporteOriginal && soporteLabels[doc.soporteOriginal] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Soporte original"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.88rem',
                                        color: '#495057'
                                    },
                                    children: soporteLabels[doc.soporteOriginal]
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 224,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 222,
                            columnNumber: 13
                        }, this),
                        doc.idioma && idiomaLabels[doc.idioma] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Idioma"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 229,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.88rem',
                                        color: '#495057'
                                    },
                                    children: idiomaLabels[doc.idioma]
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 230,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 228,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                doc.historiaArchivistica && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '2rem'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '0.7rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 700,
                                color: '#a08841',
                                marginBottom: '0.6rem'
                            },
                            children: "Historia archivística"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 238,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '0.92rem',
                                lineHeight: 1.7,
                                color: '#495057',
                                maxWidth: '72ch'
                            },
                            children: doc.historiaArchivistica
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 239,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 237,
                    columnNumber: 11
                }, this),
                doc.actores?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '2rem'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '0.7rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 700,
                                color: '#a08841',
                                marginBottom: '0.6rem'
                            },
                            children: "Actores involucrados"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 248,
                            columnNumber: 13
                        }, this),
                        doc.actores.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    padding: '0.5rem 0',
                                    borderBottom: '1px solid #dee2e6',
                                    display: 'flex',
                                    gap: '0.8rem',
                                    alignItems: 'baseline'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: '0.88rem',
                                            color: '#212529',
                                            fontWeight: 600
                                        },
                                        children: a.actor?.nombre
                                    }, void 0, false, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 251,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: '0.72rem',
                                            color: '#a08841',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em'
                                        },
                                        children: rolLabels[a.rol] || a.rol
                                    }, void 0, false, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 252,
                                        columnNumber: 17
                                    }, this),
                                    a.rolDetalle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: '0.78rem',
                                            color: '#6c757d'
                                        },
                                        children: [
                                            "(",
                                            a.rolDetalle,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 255,
                                        columnNumber: 34
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                lineNumber: 250,
                                columnNumber: 15
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 247,
                    columnNumber: 11
                }, this),
                doc.archivos?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '2rem'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '0.7rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 700,
                                color: '#a08841',
                                marginBottom: '0.6rem'
                            },
                            children: "Archivos digitales"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 264,
                            columnNumber: 13
                        }, this),
                        doc.archivos.map((archivo, i)=>{
                            const url = archivo.asset?.url;
                            if (!url) return null;
                            const isImage = archivo.asset?.metadata?.dimensions;
                            const isPdf = url.endsWith('.pdf') || archivo.asset?.originalFilename?.endsWith('.pdf');
                            if (isImage) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: '#f8f9fa',
                                        border: '1px solid #dee2e6',
                                        marginBottom: '1rem'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: url,
                                        alt: doc.titulo,
                                        style: {
                                            width: '100%',
                                            height: 'auto',
                                            display: 'block',
                                            maxHeight: '80vh',
                                            objectFit: 'contain'
                                        },
                                        loading: "lazy"
                                    }, void 0, false, {
                                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                        lineNumber: 274,
                                        columnNumber: 21
                                    }, this)
                                }, i, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 273,
                                    columnNumber: 19
                                }, this);
                            }
                            if (isPdf) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginBottom: '1.5rem'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                background: '#f8f9fa',
                                                border: '1px solid #dee2e6',
                                                overflow: 'hidden'
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                                src: url,
                                                style: {
                                                    width: '100%',
                                                    height: '70vh',
                                                    border: 'none',
                                                    display: 'block'
                                                },
                                                title: archivo.asset?.originalFilename || 'PDF'
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                                lineNumber: 288,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                            lineNumber: 287,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: url,
                                            download: true,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            style: {
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                                marginTop: '0.6rem',
                                                fontSize: '0.85rem',
                                                fontWeight: 500,
                                                color: '#a08841',
                                                textDecoration: 'none'
                                            },
                                            children: [
                                                "📥 Descargar ",
                                                archivo.asset?.originalFilename || 'PDF'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                            lineNumber: 294,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 286,
                                    columnNumber: 19
                                }, this);
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: '0.8rem'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: url,
                                    download: true,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    style: {
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        fontSize: '0.88rem',
                                        fontWeight: 500,
                                        color: '#a08841',
                                        textDecoration: 'none',
                                        background: '#f8f9fa',
                                        border: '1px solid #dee2e6',
                                        padding: '0.8rem 1.2rem'
                                    },
                                    children: [
                                        "📎 ",
                                        archivo.asset?.originalFilename || 'Descargar archivo'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 313,
                                    columnNumber: 19
                                }, this)
                            }, i, false, {
                                fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                lineNumber: 312,
                                columnNumber: 17
                            }, this);
                        })
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 263,
                    columnNumber: 11
                }, this),
                doc.transcripcion && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '2rem'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '0.7rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 700,
                                color: '#a08841',
                                marginBottom: '0.6rem'
                            },
                            children: "Transcripción"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 337,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: '#f8f9fa',
                                border: '1px solid #dee2e6',
                                padding: '1.4rem',
                                fontSize: '0.92rem',
                                lineHeight: 1.7,
                                color: '#495057',
                                whiteSpace: 'pre-wrap'
                            },
                            children: doc.transcripcion
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 338,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 336,
                    columnNumber: 11
                }, this),
                doc.narrativa && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '2rem'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: `/narrativa/${doc.narrativa.slug}`,
                        style: {
                            textDecoration: 'none'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: '#fff',
                                border: '1px solid #dee2e6',
                                padding: '1.4rem',
                                borderLeft: '3px solid #a08841'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        color: '#a08841',
                                        marginBottom: '0.4rem'
                                    },
                                    children: "Narrativa asociada"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 349,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontWeight: 700,
                                        fontSize: '1.1rem',
                                        color: '#212529'
                                    },
                                    children: doc.narrativa.titulo
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 350,
                                    columnNumber: 17
                                }, this),
                                doc.narrativa.resumen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '0.88rem',
                                        color: '#6c757d',
                                        marginTop: '0.3rem'
                                    },
                                    children: doc.narrativa.resumen
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                                    lineNumber: 351,
                                    columnNumber: 43
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                            lineNumber: 348,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                        lineNumber: 347,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 346,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$RawDataPanel$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RawDataPanel"], {
                    fuenteArchivo: doc.fuenteArchivo,
                    referenciaArchivo: doc.referenciaArchivo,
                    datosOriginales: doc.datosOriginales
                }, void 0, false, {
                    fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
                    lineNumber: 358,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
            lineNumber: 90,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/web/src/app/documento/[slug]/page.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
}),
"[project]/web/src/app/documento/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/web/src/app/documento/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/web/src/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.2vob68tjqpejf.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/web/src/app/favicon.ico.mjs { IMAGE => \"[project]/web/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/web/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/web/src/components/RawDataPanel.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RawDataPanel",
    ()=>RawDataPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function RawDataPanel({ fuenteArchivo, referenciaArchivo, datosOriginales }) {
    if (!fuenteArchivo && !referenciaArchivo && (!datosOriginales || datosOriginales.length === 0)) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            marginTop: '2rem'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    fontWeight: 700,
                    color: '#6c757d',
                    marginBottom: '0.6rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                },
                children: "🔒 Archivo de origen"
            }, void 0, false, {
                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    background: '#f8f9fa',
                    border: '1px solid #dee2e6',
                    padding: '1.4rem'
                },
                children: [
                    fuenteArchivo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginBottom: '0.8rem'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: '0.72rem',
                                    color: '#6c757d',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                },
                                children: "Fuente: "
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: '0.88rem',
                                    color: '#495057'
                                },
                                children: fuenteArchivo
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/RawDataPanel.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    referenciaArchivo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginBottom: '0.8rem'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: '0.72rem',
                                    color: '#6c757d',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                },
                                children: "Referencia: "
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: '0.88rem',
                                    color: '#495057'
                                },
                                children: referenciaArchivo
                            }, void 0, false, {
                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web/src/components/RawDataPanel.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this),
                    datosOriginales && datosOriginales.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "data-table-wrap",
                        style: {
                            marginTop: '0.8rem'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "data-table",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Campo normalizado"
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                lineNumber: 39,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Campo original"
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                lineNumber: 40,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Valor"
                                            }, void 0, false, {
                                                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                lineNumber: 41,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                        lineNumber: 38,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                    lineNumber: 37,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: datosOriginales.map((dato, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: dato.campo || '—'
                                                }, void 0, false, {
                                                    fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    style: {
                                                        fontFamily: 'monospace',
                                                        fontSize: '0.78rem'
                                                    },
                                                    children: dato.campoOriginal || '—'
                                                }, void 0, false, {
                                                    fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                    lineNumber: 48,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: dato.valor || '—'
                                                }, void 0, false, {
                                                    fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                                    lineNumber: 49,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                            lineNumber: 46,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/web/src/components/RawDataPanel.tsx",
                                    lineNumber: 44,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/components/RawDataPanel.tsx",
                            lineNumber: 36,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/web/src/components/RawDataPanel.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/web/src/components/RawDataPanel.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/web/src/components/RawDataPanel.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
"[project]/web/src/lib/queries.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALL_DOCUMENTOS",
    ()=>ALL_DOCUMENTOS,
    "ALL_INSTITUCIONES_CUSTODIA",
    ()=>ALL_INSTITUCIONES_CUSTODIA,
    "ALL_LOCALIDADES",
    ()=>ALL_LOCALIDADES,
    "ALL_NARRATIVAS",
    ()=>ALL_NARRATIVAS,
    "ALL_PERIODOS",
    ()=>ALL_PERIODOS,
    "ALL_REGIONES",
    ()=>ALL_REGIONES,
    "ALL_TEMAS",
    ()=>ALL_TEMAS,
    "ALL_TIPOS_DOCUMENTO",
    ()=>ALL_TIPOS_DOCUMENTO,
    "COUNTS",
    ()=>COUNTS,
    "DOCUMENTO_BY_SLUG",
    ()=>DOCUMENTO_BY_SLUG,
    "NARRATIVA_BY_SLUG",
    ()=>NARRATIVA_BY_SLUG,
    "SITE_SETTINGS",
    ()=>SITE_SETTINGS
]);
// GROQ queries for the frontend
// Periodos: top-level (sin padre) con sub-períodos anidados recursivamente (3 niveles)
const SUB_PERIODO_DEEP = `_id, titulo, slug, nivel, anioInicio, anioFin,
  "subPeriodos": *[_type == "periodo" && periodoPadre._ref == ^._id] | order(anioInicio asc) { _id, titulo, slug, nivel, anioInicio, anioFin,
    "subPeriodos": *[_type == "periodo" && periodoPadre._ref == ^._id] | order(anioInicio asc) { _id, titulo, slug, nivel, anioInicio, anioFin }
  }`;
const PERIODOS_TREE = `"periodos": periodos[]->{ _id, titulo, slug, nivel, anioInicio, anioFin,
  "subPeriodos": *[_type == "periodo" && periodoPadre._ref == ^._id] | order(anioInicio asc) { ${SUB_PERIODO_DEEP} }
}`;
const ALL_DOCUMENTOS = `*[_type == "documento"] | order(fecha.fechaInicio desc) {
  _id,
  titulo,
  slug,
  descripcion,
  fecha,
  nivelDescripcion,
  codigoReferencia,
  soporteOriginal,
  idioma,
  "tiposDocumento": tiposDocumento[]->{ _id, titulo, slug, color },
  ${PERIODOS_TREE},
  "regiones": regiones[]->{ _id, titulo, slug },
  "localidades": localidades[]->{ _id, titulo, slug, "region": region->{ _id, titulo, slug } },
  "temas": temas[]->{ _id, titulo, slug },
  "imagenPortada": imagenPortada{ asset->{ _id, url, metadata { dimensions } } },
  "archivos": archivos[0]{ asset->{ _id, url, metadata { dimensions } } }
}`;
const DOCUMENTO_BY_SLUG = `*[_type == "documento" && slug.current == $slug][0] {
  _id, titulo, slug, descripcion, fecha,
  codigoReferencia, nivelDescripcion, soporteOriginal, idioma,
  "tiposDocumento": tiposDocumento[]->{ _id, titulo, slug, color },
  ${PERIODOS_TREE},
  "regiones": regiones[]->{ _id, titulo, slug },
  "localidades": localidades[]->{ _id, titulo, slug, departamento, "region": region->{ _id, titulo, slug } },
  "temas": temas[]->{ _id, titulo, slug },
  "entesProductores": entesProductores[]{ rol, rolDetalle, "actor": actor->{ _id, nombre, tipoActor, nombreAlternativo } },
  "institucionCustodia": institucionCustodia->{ _id, titulo, slug, tipo, ubicacion },
  historiaArchivistica,
  "formatosSalida": formatosSalida[]->{ _id, titulo, slug, icono },
  "actores": actores[]{ rol, rolDetalle, "actor": actor->{ _id, nombre, tipoActor, nombreAlternativo } },
  "archivos": archivos[]{ asset->{ _id, url, originalFilename, metadata { dimensions } } },
  nivelAcceso, transcripcion,
  "narrativa": narrativa->{ _id, titulo, slug, resumen },
  fuenteArchivo, referenciaArchivo,
  "datosOriginales": datosOriginales[]{ campo, campoOriginal, valor }
}`;
const ALL_NARRATIVAS = `*[_type == "narrativa"] | order(titulo asc) {
  _id, titulo, slug, subtitulo, resumen, encuentroSeminario,
  "imagenPortada": imagenPortada{ asset->{ _id, url, metadata { dimensions } } },
  "documentosCount": count(documentos),
  "periodos": periodos[]->{ _id, titulo, slug },
  "temas": temas[]->{ _id, titulo, slug }
}`;
const NARRATIVA_BY_SLUG = `*[_type == "narrativa" && slug.current == $slug][0] {
  _id, titulo, slug, subtitulo, resumen, contenido, encuentroSeminario,
  "imagenPortada": imagenPortada{ asset->{ _id, url, metadata { dimensions } }, hotspot },
  "documentos": documentos[]->{ _id, titulo, slug, fecha, "tiposDocumento": tiposDocumento[]->{ titulo, slug, color } },
  "regiones": regiones[]->{ _id, titulo, slug },
  "localidades": localidades[]->{ _id, titulo, slug },
  "periodos": periodos[]->{ _id, titulo, slug, anioInicio, anioFin },
  "temas": temas[]->{ _id, titulo, slug },
  "actores": actores[]{ rol, rolDetalle, "actor": actor->{ _id, nombre, tipoActor } }
}`;
const ALL_REGIONES = `*[_type == "region"] | order(orden asc) { _id, titulo, slug, nombrePopular }`;
const ALL_LOCALIDADES = `*[_type == "localidad"] | order(orden asc) { _id, titulo, slug, departamento, "region": region->{ _id, titulo, slug } }`;
const ALL_PERIODOS = `*[_type == "periodo"] | order(anioInicio asc) { _id, titulo, slug, nivel, anioInicio, anioFin, "periodoPadre": periodoPadre->{ _id, titulo } }`;
const ALL_TIPOS_DOCUMENTO = `*[_type == "tipoDocumento"] | order(orden asc) { _id, titulo, slug, color }`;
const ALL_TEMAS = `*[_type == "tema"] | order(orden asc) { _id, titulo, slug }`;
const ALL_INSTITUCIONES_CUSTODIA = `*[_type == "institucionCustodia"] | order(orden asc) { _id, titulo, slug, tipo, ubicacion }`;
const COUNTS = `{
  "documentos": count(*[_type == "documento"]),
  "narrativas": count(*[_type == "narrativa"]),
  "actores": count(*[_type == "actor"])
}`;
const SITE_SETTINGS = `*[_id == "site-settings"][0] {
  destacadoVolanta,
  destacadoTitulo,
  destacadoBajada,
  "destacadoImagen": destacadoImagen {
    asset->{ _id, url, metadata { dimensions } },
    hotspot
  },
  "destacadoDocumento": destacadoDocumento->{
    _id, titulo, slug, descripcion,
    "imagenPortada": imagenPortada{ asset->{ _id, url, metadata { dimensions } } },
    "archivos": archivos[]{ asset->{ _id, url, metadata { dimensions }, mimeType } }
  },
  catalogoDestacadoTitulo,
  catalogoDestacadoBajada,
  catalogoDestacadoRefAutor,
  catalogoDestacadoRefObra,
  catalogoDestacadoRefAnio,
  catalogoDestacadoRefPaginas,
  "catalogoDestacadoDocumento": catalogoDestacadoDocumento->{
    _id, titulo, slug, descripcion
  }
}`;
}),
"[project]/web/src/lib/sanity.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "client",
    ()=>client,
    "urlFor",
    ()=>urlFor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sanity$2f$client$2f$dist$2f$index$2e$browser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@sanity/client/dist/index.browser.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$node_modules$2f40$sanity$2f$image$2d$url$2f$lib$2f$_chunks$2d$es$2f$compat$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/node_modules/@sanity/image-url/lib/_chunks-es/compat.js [app-rsc] (ecmascript)");
;
;
const client = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sanity$2f$client$2f$dist$2f$index$2e$browser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])({
    projectId: '06aqvaal',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: true
});
const builder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$node_modules$2f40$sanity$2f$image$2d$url$2f$lib$2f$_chunks$2d$es$2f$compat$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createImageUrlBuilder"])(client);
function urlFor(source) {
    return builder.image(source);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1oakljc._.js.map