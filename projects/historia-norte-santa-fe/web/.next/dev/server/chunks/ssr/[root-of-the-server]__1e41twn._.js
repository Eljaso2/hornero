module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/web/src/app/catalogo/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CatalogoPage,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/sanity.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/queries.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCatalog$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const revalidate = 60;
async function CatalogoPage() {
    const [documentos, regiones, localidades, periodos, tiposDocumento, temas, siteSettings] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_DOCUMENTOS"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_REGIONES"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_LOCALIDADES"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_PERIODOS"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_TIPOS_DOCUMENTO"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_TEMAS"]),
        __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_SETTINGS"])
    ]);
    const catDestacado = siteSettings?.catalogoDestacadoDocumento;
    const catRef = siteSettings?.catalogoDestacadoRefAutor ? {
        autor: siteSettings.catalogoDestacadoRefAutor,
        obra: siteSettings.catalogoDestacadoRefObra,
        anio: siteSettings.catalogoDestacadoRefAnio,
        paginas: siteSettings.catalogoDestacadoRefPaginas
    } : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section-cover",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "cover-inner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cover-label",
                            children: "Archivo Documental"
                        }, void 0, false, {
                            fileName: "[project]/web/src/app/catalogo/page.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        catDestacado ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "cover-title",
                                    children: siteSettings.catalogoDestacadoTitulo || catDestacado.titulo
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "cover-desc",
                                    children: siteSettings.catalogoDestacadoBajada || catDestacado.descripcion
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 15
                                }, this),
                                catRef && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "cover-referencia",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ref-icon",
                                            children: "📖"
                                        }, void 0, false, {
                                            fileName: "[project]/web/src/app/catalogo/page.tsx",
                                            lineNumber: 47,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ref-cita",
                                            children: [
                                                catRef.autor,
                                                ",",
                                                ' ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: catRef.obra
                                                }, void 0, false, {
                                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                                    lineNumber: 50,
                                                    columnNumber: 21
                                                }, this),
                                                catRef.anio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        ", ",
                                                        catRef.anio
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                                    lineNumber: 51,
                                                    columnNumber: 37
                                                }, this),
                                                catRef.paginas && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        ", ",
                                                        catRef.paginas
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                                    lineNumber: 52,
                                                    columnNumber: 40
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/web/src/app/catalogo/page.tsx",
                                            lineNumber: 48,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 46,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/documento/${catDestacado.slug.current}`,
                                    className: "cover-cta",
                                    children: "Explorar este documento →"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/catalogo/page.tsx",
                            lineNumber: 37,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "cover-title",
                                    children: "Catálogo"
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 66,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "cover-desc",
                                    children: "Explorá los documentos por región, localidad, período, tipo o tema. Filtros cruzados para investigadores."
                                }, void 0, false, {
                                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                                    lineNumber: 67,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web/src/app/catalogo/page.tsx",
                            lineNumber: 65,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/web/src/app/catalogo/page.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-body",
                style: {
                    paddingTop: '2rem'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCatalog$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DocumentCatalog"], {
                    documentos: documentos,
                    regiones: regiones,
                    localidades: localidades,
                    periodos: periodos,
                    tiposDocumento: tiposDocumento,
                    temas: temas
                }, void 0, false, {
                    fileName: "[project]/web/src/app/catalogo/page.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/web/src/app/catalogo/page.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/web/src/app/catalogo/page.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
}),
"[project]/web/src/app/catalogo/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/web/src/app/catalogo/page.tsx [app-rsc] (ecmascript)"));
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
"[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocumentCatalog",
    ()=>DocumentCatalog
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DocumentCatalog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DocumentCatalog() from the server but DocumentCatalog is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/web/src/components/DocumentCatalog.tsx", "DocumentCatalog");
}),
"[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocumentCatalog",
    ()=>DocumentCatalog
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DocumentCatalog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DocumentCatalog() from the server but DocumentCatalog is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/web/src/components/DocumentCatalog.tsx <module evaluation>", "DocumentCatalog");
}),
"[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCatalog$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCatalog$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/web/src/components/DocumentCatalog.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$components$2f$DocumentCatalog$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1e41twn._.js.map