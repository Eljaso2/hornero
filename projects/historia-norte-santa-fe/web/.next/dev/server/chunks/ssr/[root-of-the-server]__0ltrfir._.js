module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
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
"[project]/web/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/sanity.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web/src/lib/queries.ts [app-rsc] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module '@/components/HomeClient'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
;
;
;
;
async function Home() {
    let counts = {
        documentos: 0,
        narrativas: 0,
        actores: 0
    };
    try {
        counts = await __TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$sanity$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["client"].fetch(__TURBOPACK__imported__module__$5b$project$5d2f$web$2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COUNTS"]);
    } catch  {}
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(HomeClient, {
        counts: counts
    }, void 0, false, {
        fileName: "[project]/web/src/app/page.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
}),
"[project]/web/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/web/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/web/src/lib/queries.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// GROQ queries for the frontend
__turbopack_context__.s([
    "ALL_DOCUMENTOS",
    ()=>ALL_DOCUMENTOS,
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
    ()=>NARRATIVA_BY_SLUG
]);
const ALL_DOCUMENTOS = `*[_type == "documento"] | order(fecha.fechaInicio desc) {
  _id,
  titulo,
  slug,
  fecha,
  "tiposDocumento": tiposDocumento[]->{ _id, titulo, slug, color },
  "periodos": periodos[]->{ _id, titulo, slug, anioInicio, anioFin },
  "regiones": regiones[]->{ _id, titulo, slug },
  "localidades": localidades[]->{ _id, titulo, slug },
  "temas": temas[]->{ _id, titulo, slug },
  "archivos": archivos[0]{ asset->{ _id, url, metadata { dimensions } } }
}`;
const DOCUMENTO_BY_SLUG = `*[_type == "documento" && slug.current == $slug][0] {
  _id, titulo, slug, descripcion, fecha,
  "tiposDocumento": tiposDocumento[]->{ _id, titulo, slug, color },
  "periodos": periodos[]->{ _id, titulo, slug, anioInicio, anioFin },
  "regiones": regiones[]->{ _id, titulo, slug },
  "localidades": localidades[]->{ _id, titulo, slug, departamento },
  "temas": temas[]->{ _id, titulo, slug },
  "entesProductores": entesProductores[]->{ _id, titulo, slug, nombrePopular, nombreLegal, tipoEnte },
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
const ALL_LOCALIDADES = `*[_type == "localidad"] | order(orden asc) { _id, titulo, slug, departamento }`;
const ALL_PERIODOS = `*[_type == "periodo"] | order(anioInicio asc) { _id, titulo, slug, anioInicio, anioFin }`;
const ALL_TIPOS_DOCUMENTO = `*[_type == "tipoDocumento"] | order(orden asc) { _id, titulo, slug, color }`;
const ALL_TEMAS = `*[_type == "tema"] | order(orden asc) { _id, titulo, slug }`;
const COUNTS = `{
  "documentos": count(*[_type == "documento"]),
  "narrativas": count(*[_type == "narrativa"]),
  "actores": count(*[_type == "actor"])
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0ltrfir._.js.map