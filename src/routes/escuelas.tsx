import React, { useState } from "react";
import { ESCUELAS_DATA, Escuela } from "../data/escuelas";

type AudienciaFiltro = "todos" | "adultos" | "jovenes" | "ninos";

export default function Escuelas() {
  const [selectedProvincia, setSelectedProvincia] = useState<string>("Todas");
  const [selectedAudiencia, setSelectedAudiencia] = useState<AudienciaFiltro>("todos");
  const [busqueda, setBusqueda] = useState<string>("");

  // Extracción única de provincias registradas para el select
  const PROVINCIAS_LIST = ["Todas", ...Array.from(new Set(ESCUELAS_DATA.map(e => e.provincia)))];

  const filteredEscuelas = ESCUELAS_DATA.filter((e) => {
    const matchesProvincia = selectedProvincia === "Todas" || e.provincia === selectedProvincia;
    
    let matchesAudiencia = true;
    if (selectedAudiencia === "adultos") matchesAudiencia = e.aptoAdultos;
    if (selectedAudiencia === "jovenes") matchesAudiencia = e.aptoJovenes;
    if (selectedAudiencia === "ninos") matchesAudiencia = e.aptoNinos;

    const matchesSearch = e.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                          e.direccion.toLowerCase().includes(busqueda.toLowerCase()) ||
                          e.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    return matchesProvincia && matchesAudiencia && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Directorio de Escuelas de Choferes
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          Encuentre las academias de choferes recomendadas para impartir clases prácticas de Categoría 02, incluyendo parques de educación vial infantil viales.
        </p>
      </div>

      {/* Panel de Filtros Interactivos */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-4">
        <h3 className="font-serif text-sm font-bold text-rd-darkblue uppercase tracking-wider font-mono">
          Filtros de Búsqueda de Academias
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Dropdown Provincia */}
          <div className="space-y-1.5">
            <label htmlFor="select-provincia" className="text-xs font-bold text-gray-700 block uppercase font-mono">
              Provincia
            </label>
            <select
              id="select-provincia"
              value={selectedProvincia}
              onChange={(e) => setSelectedProvincia(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue"
            >
              {PROVINCIAS_LIST.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Selector Audiencia */}
          <div className="space-y-1.5">
            <label htmlFor="select-audiencia" className="text-xs font-bold text-gray-700 block uppercase font-mono">
              Enfoque Pedagógico
            </label>
            <select
              id="select-audiencia"
              value={selectedAudiencia}
              onChange={(e) => setSelectedAudiencia(e.target.value as AudienciaFiltro)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue"
            >
              <option value="todos">Todos los públicos</option>
              <option value="adultos font-bold">Adultos (Instrucción General)</option>
              <option value="jovenes">Jóvenes (Primer Carnet)</option>
              <option value="ninos">Niños / Parques Infantiles Temáticos</option>
            </select>
          </div>

          {/* Input de búsqueda por texto */}
          <div className="space-y-1.5">
            <label htmlFor="search-input" className="text-xs font-bold text-gray-700 block uppercase font-mono">
              Buscar por Nombre / Calle
            </label>
            <input
              type="text"
              id="search-input"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej. Melido, Churchill, etc..."
              className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Alerta didáctica sobre parques infantiles */}
      <div className="bg-rd-blue/10 border border-rd-blue/20 p-5 rounded-2xl flex flex-col md:flex-row items-center gap-6 justify-between overflow-hidden">
        <div className="space-y-1 flex-1">
          <h4 className="font-serif font-bold text-rd-darkblue text-sm">Alfabetización Vial Infantil</h4>
          <p className="text-xs text-gray-750 leading-relaxed font-light text-justify">
            Nuestros filtros contemplan los parques de educación vial infantiles. Estos espacios recreativos temáticos simulan pequeñas ciudades con semáforos, señales y ciclovías seguras diseñadas para que los niños aprendan las leyes de tránsito de forma didáctica y divertida.
          </p>
        </div>
        <div className="w-full md:w-48 h-24 rounded-xl overflow-hidden shadow-xs border border-rd-blue/10 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=400&q=80"
            alt="Educación vial infantil y mini-parque"
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Resultados de la búsqueda */}
      {filteredEscuelas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEscuelas.map((e) => (
            <div
              key={e.id}
              id={`escuela-card-${e.id}`}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xs hover:border-rd-blue transition-all duration-300 flex flex-col justify-between"
            >
              <div className="p-5 space-y-4">
                {/* ID / Provincia Header */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-rd-blue bg-rd-blue/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {e.provincia}
                  </span>
                  {e.aptoNinos ? (
                    <span className="text-[10px] font-mono font-extrabold text-[#9c27b0] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 uppercase">
                      Parque Infantil
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-gray-400">Escuela Privada</span>
                  )}
                </div>

                {/* Nombre de la Escuela */}
                <h3 className="font-serif text-xl font-bold text-rd-darkblue leading-tight pb-1">
                  {e.nombre}
                </h3>

                {/* Descripción */}
                <p className="text-xs text-gray-600 leading-relaxed text-justify font-sans font-light">
                  {e.descripcion}
                </p>

                {/* Dirección y Contacto */}
                <div className="space-y-2.5 pt-3 border-t border-gray-100 text-xs">
                  <div className="flex items-start gap-2 text-gray-500">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Dirección:</span>
                    <span className="leading-snug text-[11px]">{e.direccion}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-800 font-bold">
                    <span className="text-rd-red font-mono text-[10px] uppercase">Teléfono:</span>
                    <a href={`tel:${e.telefono}`} className="text-[11px] hover:underline hover:text-rd-red">{e.telefono}</a>
                  </div>
                </div>
              </div>

              {/* Footer de Tarjetas de Cobertura */}
              <div className="bg-gray-50 px-5 py-3.5 border-t border-gray-200 flex flex-wrap gap-2">
                {e.aptoAdultos && (
                  <span className="text-[9px] font-bold text-emerald-800 bg-emerald-100/50 border border-emerald-200 px-2 py-0.5 rounded uppercase">
                    Adultos
                  </span>
                )}
                {e.aptoJovenes && (
                  <span className="text-[9px] font-bold text-rd-blue bg-rd-blue/10 border border-rd-blue/20 px-2 py-0.5 rounded uppercase">
                    Jóvenes
                  </span>
                )}
                {e.aptoNinos && (
                  <span className="text-[9px] font-bold text-purple-800 bg-purple-100/50 border border-purple-200 px-2 py-0.5 rounded uppercase">
                    Educación Infantil
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500 space-y-2">
          <p className="font-serif text-lg font-bold">Ninguna escuela o parque coincide con los filtros</p>
          <p className="text-xs max-w-md mx-auto">Pruebe cambiando la provincia seleccionada o habilitando la opción para todos los públicos.</p>
          <button
            onClick={() => { setSelectedProvincia("Todas"); setSelectedAudiencia("todos"); setBusqueda(""); }}
            className="mt-4 bg-rd-blue text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
          >
            Restaurar Todo
          </button>
        </div>
      )}
    </div>
  );
}
