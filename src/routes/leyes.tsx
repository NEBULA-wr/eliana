import React, { useState, useEffect } from "react";
import { ARTICULOS_DATA, Articulo } from "../data/leyes";
import { SENALES_DATA, Senal } from "../data/senales";
import { motion, AnimatePresence } from "motion/react";

export default function Leyes() {
  // Sincronizar el término de búsqueda de manera unificada a través de sessionStorage
  const [searchQuery, setSearchQuery] = useState(() => {
    return sessionStorage.getItem("global_vial_search") || "";
  });

  useEffect(() => {
    sessionStorage.setItem("global_vial_search", searchQuery);
  }, [searchQuery]);

  // Filtrado de leyes locales
  const filteredLeyes = ARTICULOS_DATA.filter((art) => {
    return art.numero.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.concepto.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.resumen.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.sanciones.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.reglaExtra.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Búsqueda de señales de tránsito coincidentes para mostrar resultados cruzados
  const matchedSenales = searchQuery.trim() !== ""
    ? SENALES_DATA.filter((s) => {
        return s.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
               s.explicacion.toLowerCase().includes(searchQuery.toLowerCase()) ||
               s.categoria.toLowerCase().includes(searchQuery.toLowerCase());
      })
    : [];

  const handleSuggestClick = (term: string) => {
    setSearchQuery(term);
  };

  const handleGoToSenales = () => {
    window.location.hash = "/senales";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Regulaciones y Disposiciones Viales
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          La Ley de Movilidad y Tránsito organiza la convivencia segura en la vía pública. Conozca las infracciones y los marcos sancionatorios contemplados en el manual.
        </p>
      </div>

      {/* Introducción Estatal */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center overflow-hidden">
        <div className="space-y-3 flex-1">
          <h3 className="font-serif font-bold text-rd-darkblue text-lg">Marco Doctrinario de Tránsito</h3>
          <p className="text-xs text-gray-700 leading-relaxed text-justify font-sans font-light">
            La reglamentación de tránsito se ha diseñado para mitigar los críticos índices viales, unificando criterios para profesionalizar los registros y fiscalizar con firmeza la imprudencia temeraria. Conocer estas reglas no solo previene multas sustanciales, sino que salva vidas en las autopistas nacionales de República Dominicana.
          </p>
        </div>
        <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden shadow-xs shrink-0 border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=500&q=80"
            alt="Autopista y controles de velocidad"
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Caja de Búsqueda de Mayor Polish */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="space-y-1 flex-1">
            <h3 className="font-serif font-bold text-rd-darkblue text-base">Buscador de Regulaciones y Sanciones</h3>
            <p className="text-xs text-gray-550 leading-relaxed font-sans font-light">
              Escriba palabras clave como artículos, límites, alcohol, o cascos para filtrar las regulaciones e interactuar con señales correspondientes.
            </p>
          </div>

          {/* Campo de Entrada */}
          <div className="relative w-full md:w-80 self-center">
            <input
              type="text"
              id="laws-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artículos (ej. Alcohol, Cinturón, 256)..."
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
          {["Alcohol", "Cinturón", "Velocidad", "Casco", "Celular", "Seguro"].map((term) => (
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
                Se encontraron <strong className="text-rd-red">{filteredLeyes.length}</strong> artículos normativos y{" "}
                <strong className="text-rd-blue">{matchedSenales.length}</strong> señales de tránsito correspondientes a la consulta.
              </span>
            </div>
            {matchedSenales.length > 0 && (
              <button
                onClick={handleGoToSenales}
                className="bg-rd-blue text-white text-[11px] font-bold px-3 py-1 rounded hover:bg-rd-darkblue transition cursor-pointer"
              >
                Ver Señales Relacionadas
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bloque de Coincidencias en Señales de Tránsito */}
      <AnimatePresence>
        {matchedSenales.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 bg-gray-50 p-5 rounded-xl border border-gray-200"
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-rd-darkblue text-sm sm:text-base">
                  Señales de tránsito vinculadas con su búsqueda
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-rd-blue bg-rd-blue/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {matchedSenales.length} {matchedSenales.length === 1 ? "Señal" : "Señales"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedSenales.map((s) => (
                <div
                  key={s.id}
                  onClick={handleGoToSenales}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:border-rd-blue cursor-pointer transition shadow-2xs flex items-center gap-3"
                  title="Haga clic para ver en señales"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded p-1 border border-gray-100 flex items-center justify-center shrink-0">
                    {s.renderSvg({ className: "w-full h-full select-none" })}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif font-bold text-rd-darkblue text-xs truncate">
                      {s.nombre}
                    </h4>
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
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
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cuadrícula de Artículos Clave */}
      {filteredLeyes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLeyes.map((art) => (
            <div
              key={art.numero}
              id={`ley-art-${art.numero.replace(".", "").replace(" ", "")}`}
              className="bg-white rounded-xl border border-gray-200 hover:border-rd-blue hover:shadow-xs transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Header del Artículo */}
              <div className="p-5 space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-white bg-rd-blue px-3 py-1 rounded-full uppercase tracking-wider shadow-xs animate-pulse">
                    {art.numero}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Ley Orgánica de Tránsito</span>
                </div>

                <h3 className="font-serif text-lg font-bold text-rd-darkblue tracking-tight leading-snug">
                  {art.concepto}
                </h3>

                <p className="text-xs text-gray-650 text-justify leading-relaxed font-sans font-light">
                  {art.resumen}
                </p>

                {/* Regla Especial */}
                <div className="bg-gray-50 border-l-2 border-l-rd-blue p-3 rounded-r-lg text-[11px] text-gray-700 font-sans italic">
                  <span className="font-bold text-rd-blue font-serif not-italic block pb-0.5 text-[10px] uppercase">Cláusula de Seguridad:</span>
                  "{art.reglaExtra}"
                </div>
              </div>

              {/* Footer de Sanciones y Fines (Borde Izquierdo color acento / fondo contrastado) */}
              <div className="bg-rd-red/5 px-5 py-4 border-t border-gray-150 border-l-4 border-l-rd-red">
                <h4 className="text-[10px] font-mono font-bold text-rd-red uppercase tracking-wider pb-1">Sanción de Tránsito:</h4>
                <p className="text-xs text-slate-800 leading-relaxed font-semibold">{art.sanciones}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500 space-y-2">
          <p className="font-serif text-lg font-bold">Sin artículos normativos encontrados</p>
          <p className="text-xs max-w-sm mx-auto">No hay artículos regulatorios en la reglamentación que coincidan con su término "{searchQuery}".</p>
          <button
            onClick={() => setSearchQuery("")}
            className="mt-4 bg-rd-blue text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer animate-fade-in"
          >
            Ver compendio de Regulaciones
          </button>
        </div>
      )}

      {/* Caja de Aviso sobre Salario Mínimo de Referencia */}
      <div className="bg-rd-darkblue text-white rounded-xl p-6 border border-rd-blue/30 space-y-3 shadow-md">
        <h4 className="font-serif font-bold text-lg">Unidad Sancionadora de Referencia</h4>
        <p className="text-xs text-white/85 leading-relaxed">
          Las multas por desacato a las reglas viales se calculan usualmente basándose en múltiplos de escala salarial de referencia legal.
        </p>
        <p className="text-[11px] text-white/70 italic font-mono">
          *Cualquier infracción intencional en carretera constituye una vulneración de seguridad vial grave sancionable por las normativas vigentes.*
        </p>
      </div>
    </div>
  );
}
