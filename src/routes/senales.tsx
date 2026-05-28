import React, { useState, useEffect } from "react";
import { SENALES_DATA, Senal } from "../data/senales";
import { ARTICULOS_DATA, Articulo } from "../data/leyes";
import { motion, AnimatePresence } from "motion/react";

type FiltroCategoria = "Todas" | "Reglamentarias" | "Preventivas" | "Informativas";

export default function Senales() {
  const [activeFiltro, setActiveFiltro] = useState<FiltroCategoria>("Todas");
  
  // Sincronizar el término de búsqueda de manera unificada a través de sessionStorage
  const [searchQuery, setSearchQuery] = useState(() => {
    return sessionStorage.getItem("global_vial_search") || "";
  });

  useEffect(() => {
    sessionStorage.setItem("global_vial_search", searchQuery);
  }, [searchQuery]);

  // Filtrado de señales locales
  const filteredSenales = SENALES_DATA.filter((s) => {
    const matchesCategory = activeFiltro === "Todas" || s.categoria === activeFiltro;
    const matchesSearch = s.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.explicacion.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.categoria.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Búsqueda de artículos coincidentes en la Ley 63-17 para mostrar resultados cruzados
  const matchedLeyes = searchQuery.trim() !== ""
    ? ARTICULOS_DATA.filter((art) => {
        return art.numero.toLowerCase().includes(searchQuery.toLowerCase()) ||
               art.concepto.toLowerCase().includes(searchQuery.toLowerCase()) ||
               art.resumen.toLowerCase().includes(searchQuery.toLowerCase()) ||
               art.sanciones.toLowerCase().includes(searchQuery.toLowerCase()) ||
               art.reglaExtra.toLowerCase().includes(searchQuery.toLowerCase());
      })
    : [];

  const handleSuggestClick = (term: string) => {
    setSearchQuery(term);
  };

  const handleGoToLeyes = () => {
    window.location.hash = "/leyes";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Catálogo de Señales de Tránsito
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          Las señales de tránsito regulan, previenen e informan sobre condiciones y peligros de las vías. Su acatamiento estricto es de carácter obligatorio para resguardar la seguridad automotriz.
        </p>
      </div>

      {/* Caja de Búsqueda de Mayor Polish */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="space-y-1 flex-1">
            <h3 className="font-serif font-bold text-rd-darkblue text-base">Buscador Unificado</h3>
            <p className="text-xs text-gray-550 leading-relaxed font-sans font-light">
              Escriba para buscar señales por nombre, clasificación o filtre simultáneamente artículos específicos del manual de conducción.
            </p>
          </div>

          {/* Campo de Entrada */}
          <div className="relative w-full md:w-80 self-center">
            <input
              type="text"
              id="signals-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar (ej. Velocidad, Pare, Cinto)..."
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-rd-blue font-sans text-gray-800 placeholder-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 transition font-mono text-xs cursor-pointer select-none"
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Sugerencias Rápidas */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-200/60 text-[11px] text-gray-500 font-sans">
          <span className="font-semibold text-rd-darkblue">Búsquedas sugeridas:</span>
          {["Pare", "Velocidad", "Cruce Escolar", "Alcohol", "Cinturón de Seguridad"].map((term) => (
            <button
              key={term}
              onClick={() => handleSuggestClick(term)}
              className="bg-white hover:bg-rd-blue/5 hover:text-rd-blue text-gray-600 border border-gray-200 px-2 py-0.5 rounded transition cursor-pointer select-none font-mono"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Resultados Informativos del Buscador Unificado */}
      <AnimatePresence>
        {searchQuery.trim() !== "" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-rd-blue/5 border border-rd-blue/20 rounded-lg px-4 py-3 text-xs flex flex-wrap justify-between items-center gap-2"
          >
            <div className="flex items-center gap-2 text-rd-darkblue">
              <span className="font-bold">Búsqueda Global Activa:</span>
              <span>
                Se encontraron <strong className="text-rd-blue">{filteredSenales.length}</strong> señales de tránsito y{" "}
                <strong className="text-rd-red">{matchedLeyes.length}</strong> artículos de la Ley 63-17 vinculados.
              </span>
            </div>
            {matchedLeyes.length > 0 && (
              <button
                onClick={handleGoToLeyes}
                className="bg-rd-blue text-white text-[11px] font-bold px-3 py-1 rounded hover:bg-rd-darkblue transition cursor-pointer"
              >
                Ir a Leyes
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bloque de Coincidencias en la Ley 63-17 (Muestra cruzada requerida) */}
      <AnimatePresence>
        {matchedLeyes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 bg-gray-50 p-5 rounded-xl border border-gray-200"
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-rd-darkblue text-sm sm:text-base">
                  Artículos de la Ley 63-17 relacionados
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-rd-red bg-rd-red/10 px-2 py-0.5 rounded">
                {matchedLeyes.length} {matchedLeyes.length === 1 ? "Infracción" : "Infracciones"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedLeyes.map((art) => (
                <div
                  key={art.numero}
                  onClick={handleGoToLeyes}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:border-rd-red cursor-pointer transition shadow-2xs space-y-2 flex flex-col justify-between"
                  title="Haga clic para ver en sección de leyes"
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-bold text-white bg-rd-blue px-2 py-0.5 rounded">
                        {art.numero}
                      </span>
                      <span className="text-gray-400 font-mono">Ley 63-17</span>
                    </div>
                    <h4 className="font-serif font-bold text-rd-darkblue text-xs pt-1 leading-snug">
                      {art.concepto}
                    </h4>
                    <p className="text-[11px] text-gray-500 leading-normal text-justify line-clamp-2">
                      {art.resumen}
                    </p>
                  </div>
                  <div className="border-t border-gray-100 pt-2 text-[10px] text-rd-red flex items-center justify-between font-semibold">
                    <span>Sanción: {art.sanciones.substring(0, 45)}...</span>
                    <span>Modificar en leyes →</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filtros de Pestañas Locales por Categoría */}
      <div className="flex flex-wrap gap-2 pt-2">
        {(["Todas", "Reglamentarias", "Preventivas", "Informativas"] as FiltroCategoria[]).map((cat) => (
          <button
            key={cat}
            id={`filter-btn-signals-${cat.toLowerCase()}`}
            onClick={() => setActiveFiltro(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all select-none cursor-pointer outline-none ${
              activeFiltro === cat
                ? "bg-rd-blue text-white shadow-xs"
                : "bg-white text-gray-600 hover:text-rd-blue hover:bg-rd-blue/5 border border-gray-200"
            }`}
          >
            {cat === "Todas" && "Todas"}
            {cat === "Reglamentarias" && "Reglamentarias"}
            {cat === "Preventivas" && "Preventivas"}
            {cat === "Informativas" && "Informativas"}
          </button>
        ))}
      </div>

      {/* Resúmenes Académicos por Categorías */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border-l-4 border-rd-red p-4 rounded-r-lg border border-y-gray-150 border-r-gray-150 shadow-xs flex flex-col gap-1">
          <div>
            <h4 className="font-serif font-bold text-rd-darkblue text-xs uppercase tracking-wider">Reglamentarias</h4>
            <p className="text-[11.5px] text-gray-500 leading-relaxed mt-1">
              Fondo blanco y borde rojo. Indican límites, prioridades y prohibiciones. Su omisión constituye una infracción directa con multas viales correspondientes.
            </p>
          </div>
        </div>

        <div className="bg-white border-l-4 border-amber-500 p-4 rounded-r-lg border border-y-gray-150 border-r-gray-150 shadow-xs flex flex-col gap-1">
          <div>
            <h4 className="font-serif font-bold text-rd-darkblue text-xs uppercase tracking-wider">Preventivas</h4>
            <p className="text-[11.5px] text-gray-500 leading-relaxed mt-1">
              Fondo amarillo y formato en rombo. Advierten de peligros o cruces físicos de la pista adelante. Obligan a la precaución inmediata.
            </p>
          </div>
        </div>

        <div className="bg-white border-l-4 border-rd-blue p-4 rounded-r-lg border border-y-gray-150 border-r-gray-150 shadow-xs flex flex-col gap-1">
          <div>
            <h4 className="font-serif font-bold text-rd-darkblue text-xs uppercase tracking-wider">Informativas</h4>
            <p className="text-[11.5px] text-gray-500 leading-relaxed mt-1">
              Fondo azul (o marrón turística). Orientan sobre servicios (hospitales, gasolineras, playas) e hitos direccionales en el trayecto vial.
            </p>
          </div>
        </div>
      </div>

      {/* Cuadrícula principal de señales SVG */}
      {filteredSenales.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSenales.map((s) => (
            <div
              key={s.id}
              id={`signal-card-${s.id}`}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-rd-blue hover:shadow-xs transition-all duration-300 flex items-start gap-4"
            >
              {/* Contenedor del SVG dibujado */}
              <div className="w-20 h-20 min-w-[5rem] max-w-[5rem] bg-gray-50 rounded-lg p-2 border border-gray-100 flex items-center justify-center self-center shrink-0">
                {s.renderSvg({ className: "w-full h-full select-none" })}
              </div>

              {/* Contenedor de Texto explicativo */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex flex-wrap gap-1.5 items-center">
                  <h3 className="font-serif font-extrabold text-[#1a1a1a] text-sm sm:text-base leading-tight truncate">
                    {s.nombre}
                  </h3>
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase truncate shrink-0 ${
                      s.categoria === "Reglamentarias"
                        ? "bg-rd-red/10 text-rd-red"
                        : s.categoria === "Preventivas"
                        ? "bg-amber-100 text-amber-800 border border-amber-200"
                        : "bg-rd-blue/15 text-rd-blue"
                    }`}
                  >
                    {s.categoria}
                  </span>
                </div>
                <p className="text-xs text-gray-650 leading-relaxed font-light text-justify">
                  {s.explicacion}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500 space-y-2">
          <p className="font-serif text-lg font-bold">Sin señales encontradas</p>
          <p className="text-xs max-w-sm mx-auto">No hay señales que coincidan con su búsqueda "{searchQuery}" bajo la categoría seleccionada.</p>
          <button
            onClick={() => { setSearchQuery(""); setActiveFiltro("Todas"); }}
            className="mt-4 bg-rd-blue text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
          >
            Ver catálogo completo
          </button>
        </div>
      )}
    </div>
  );
}
