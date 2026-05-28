import React, { useState } from "react";
import { PREGUNTAS_BANCO, Pregunta } from "../data/preguntas";

type CategoriaPractica = 'Requisitos' | 'Vehículo' | 'Técnicas' | 'Normas' | 'Señales';

export default function Practica() {
  const [selectedCategoria, setSelectedCategoria] = useState<CategoriaPractica | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [hasVerified, setHasVerified] = useState(false);
  const [resultsTracker, setResultsTracker] = useState<{ id: number; correct: boolean }[]>([]);

  const CATEGORIAS: { id: CategoriaPractica; title: string; count: number; desc: string }[] = [
    {
      id: "Requisitos",
      title: "Requisitos Legales",
      count: PREGUNTAS_BANCO.filter(p => p.categoria === "Requisitos").length,
      desc: "Trámites generales, carnet de aprendizaje, plazos, tasas y acompañamiento de conducción."
    },
    {
      id: "Vehículo",
      title: "El Vehículo y Mecánica",
      count: PREGUNTAS_BANCO.filter(p => p.categoria === "Vehículo").length,
      desc: "Sistemas de frenos ABS, neumática, testigos electrónicos del tablero y mantenimiento preventivo."
    },
    {
      id: "Técnicas",
      title: "Técnicas de Conducción",
      count: PREGUNTAS_BANCO.filter(p => p.categoria === "Técnicas").length,
      desc: "Manejo defensivo, regla de tres segundos, control de derrapes en curvas y eliminación de puntos ciegos."
    },
    {
      id: "Normas",
      title: "Reglas y Normas",
      count: PREGUNTAS_BANCO.filter(p => p.categoria === "Normas").length,
      desc: "Prioridad en rotondas, límites de velocidad, retenciones e infracciones asociadas."
    },
    {
      id: "Señales",
      title: "Señales de Tránsito",
      count: PREGUNTAS_BANCO.filter(p => p.categoria === "Señales").length,
      desc: "Identificación de señales metálicas reglamentarias, preventivas e informativas."
    }
  ];

  // Filtrar preguntas por la categoría seleccionada
  const preguntasFiltradas = selectedCategoria
    ? PREGUNTAS_BANCO.filter((p) => p.categoria === selectedCategoria)
    : [];

  const handleSelectCategoria = (cat: CategoriaPractica) => {
    setSelectedCategoria(cat);
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setHasVerified(false);
    setResultsTracker([]);
  };

  const handleOptionSelect = (idx: number) => {
    if (hasVerified) return; // Bloquear si ya verificó
    setSelectedOptionIdx(idx);
  };

  const currentQuestionObj = preguntasFiltradas[currentQuestionIdx];

  const handleVerify = () => {
    if (selectedOptionIdx === null || hasVerified) return;
    
    const isCorrect = selectedOptionIdx === currentQuestionObj.respuestaCorrecta;
    setResultsTracker([
      ...resultsTracker,
      { id: currentQuestionObj.id, correct: isCorrect }
    ]);
    setHasVerified(true);
  };

  const handleNext = () => {
    if (currentQuestionIdx < preguntasFiltradas.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setHasVerified(false);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setHasVerified(false);
    setResultsTracker([]);
  };

  // Cálculos de completitud
  const isFinished = selectedCategoria && currentQuestionIdx === preguntasFiltradas.length - 1 && hasVerified;
  const totalCorrect = resultsTracker.filter(r => r.correct).length;

  return (
    <div className="space-y-8">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
            Modo de Práctica por Categoría
          </h1>
          <p className="text-gray-650 text-sm mt-1">
            Estudie las secciones del manual a su propio ritmo. Reciba retroalimentación explicativa detallada sobre cada respuesta.
          </p>
        </div>
        {selectedCategoria && (
          <button
            onClick={() => setSelectedCategoria(null)}
            className="bg-white border border-gray-250 text-gray-750 hover:text-rd-blue hover:border-rd-blue font-bold px-4 py-2 rounded-lg text-xs transition duration-200 select-none cursor-pointer outline-none"
          >
            ← Cambiar Categoría
          </button>
        )}
      </div>

      {/* VISTA 1: MENÚ DE SELECCIÓN DE CATEGORÍA */}
      {!selectedCategoria ? (
        <div className="space-y-6">
          <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl">
            <h3 className="font-serif font-bold text-rd-darkblue text-lg">Seleccione un tema de estudio:</h3>
            <p className="text-xs text-gray-655 leading-relaxed font-light mt-1 text-justify">
              Se recomienda completar todas las categorías antes de agendar su simulador de examen final. Cada bloque cuenta con preguntas clave basadas estrictamente en las normativas del manual del conductor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIAS.map((cat) => (
              <div
                key={cat.id}
                id={`cat-card-${cat.id.toLowerCase()}`}
                onClick={() => handleSelectCategoria(cat.id)}
                className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-rd-blue hover:shadow-xs transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-rd-blue bg-rd-blue/10 px-2.5 py-0.5 rounded-full">
                      {cat.count} preguntas
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-rd-darkblue group-hover:text-rd-blue transition-colors pt-2">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-light text-justify">
                    {cat.desc}
                  </p>
                </div>
                <div className="pt-5 flex items-center text-xs font-bold text-rd-blue group-hover:translate-x-1 transition-transform">
                  <span>Modo Estudio</span>
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* VISTA 2: INTERFAZ INTERACTIVA DE PREGUNTAS */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Columna de Pregunta */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tarjeta Metadatos del Paso */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between text-xs font-mono border-b border-gray-100 pb-3">
                <span className="text-gray-400">TEMA: <strong className="text-rd-darkblue uppercase font-bold">{selectedCategoria}</strong></span>
                <span className="text-rd-blue font-bold">PREGUNTA {currentQuestionIdx + 1} DE {preguntasFiltradas.length}</span>
              </div>

              {/* Título de la pregunta */}
              <h3 className="font-serif text-xl font-bold text-rd-darkblue leading-snug">
                {currentQuestionObj.pregunta}
              </h3>

              {/* Opciones */}
              <div className="space-y-3 pt-2">
                {currentQuestionObj.opciones.map((op, oIdx) => {
                  let optionClass = "border-gray-200 hover:border-gray-350 hover:bg-gray-50 text-gray-850";
                  
                  if (selectedOptionIdx === oIdx) {
                    optionClass = "border-rd-blue bg-rd-blue/5 text-rd-blue font-semibold ring-1 ring-rd-blue";
                  }

                  if (hasVerified) {
                    if (oIdx === currentQuestionObj.respuestaCorrecta) {
                      // Correcta marcada o no
                      optionClass = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-500";
                    } else if (selectedOptionIdx === oIdx) {
                      // Incorrecta marcada
                      optionClass = "border-rd-red bg-rd-red/5 text-rd-red font-semibold line-through ring-1 ring-rd-red";
                    } else {
                      optionClass = "border-gray-150 bg-gray-50/50 text-gray-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      id={`opt-btn-${oIdx}`}
                      disabled={hasVerified}
                      onClick={() => handleOptionSelect(oIdx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-250 flex items-start gap-3 cursor-pointer select-none outline-none ${optionClass}`}
                    >
                      <span className="w-5 h-5 rounded-full border border-current font-bold text-xs flex items-center justify-center mt-0.5 shrink-0">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span>{op}</span>
                    </button>
                  );
                })}
              </div>

              {/* Botones de acción */}
              <div className="border-t border-gray-100 pt-5 flex items-center justify-between gap-4">
                <div className="text-xs text-gray-500 font-mono">
                  {selectedOptionIdx === null && "Seleccione una opción para validar"}
                  {selectedOptionIdx !== null && !hasVerified && "Presione validar respuesta"}
                  {hasVerified && (selectedOptionIdx === currentQuestionObj.respuestaCorrecta ? "Respuesta correcta" : "Respuesta errónea")}
                </div>

                <div className="flex items-center gap-2">
                  {!hasVerified ? (
                    <button
                      id="verify-answer-btn"
                      disabled={selectedOptionIdx === null}
                      onClick={handleVerify}
                      className={`font-semibold px-5 py-2.5 rounded-lg text-xs cursor-pointer select-none transition outline-none ${
                        selectedOptionIdx === null
                          ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
                          : "bg-rd-blue hover:bg-rd-blue/95 text-white shadow-xs"
                      }`}
                    >
                      Verificar Respuesta
                    </button>
                  ) : (
                    currentQuestionIdx < preguntasFiltradas.length - 1 ? (
                      <button
                        id="next-question-btn"
                        onClick={handleNext}
                        className="bg-rd-darkblue hover:bg-rd-darkblue/95 text-white font-bold px-5 py-2.5 rounded-lg text-xs shadow-xs cursor-pointer select-none outline-none"
                      >
                        Siguiente Pregunta →
                      </button>
                    ) : (
                      <div className="bg-emerald-600 text-white rounded-lg px-4 py-2.5 text-xs font-bold font-serif shadow-xs">
                        Sección Completada
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Panel de Retroalimentación Explicativa */}
            {hasVerified && (
              <div
                className={`rounded-xl border p-5 space-y-2 animate-fade-in ${
                  selectedOptionIdx === currentQuestionObj.respuestaCorrecta
                    ? "bg-emerald-50 border-emerald-250"
                    : "bg-rd-red/5 border-rd-red/20"
                }`}
              >
                <h4 className={`text-xs font-mono font-bold uppercase tracking-wider ${
                  selectedOptionIdx === currentQuestionObj.respuestaCorrecta ? "text-emerald-800" : "text-rd-red"
                }`}>
                  {selectedOptionIdx === currentQuestionObj.respuestaCorrecta
                    ? "Explicación Técnica"
                    : "Ajuste Técnico Requerido"}
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed text-justify font-sans font-light">
                  {currentQuestionObj.explicacion}
                </p>
              </div>
            )}
          </div>

          {/* Columna Lateral de Estado / Progreso */}
          <div className="space-y-6">
            {/* Panel de Desempeño */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-xs">
              <h4 className="font-serif font-bold text-rd-darkblue text-base">Progreso de Práctica</h4>
              
              <div className="space-y-3">
                {/* Porcentaje */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-mono">Preguntas respondidas</span>
                  <span className="font-bold font-mono">
                    {resultsTracker.length} / {preguntasFiltradas.length}
                  </span>
                </div>
                
                {/* Barra de Progreso */}
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rd-blue transition-all duration-300"
                    style={{ width: `${(resultsTracker.length / preguntasFiltradas.length) * 100}%` }}
                  ></div>
                </div>

                {/* Score */}
                <div className="flex justify-between items-center text-xs border-t border-gray-100 pt-3">
                  <span className="text-gray-500 font-light">Respuestas correctas</span>
                  <span className="font-extrabold text-emerald-600 font-mono text-sm">
                    {totalCorrect}
                  </span>
                </div>
              </div>

              {/* Cajas de estado por pregunta */}
              <div className="flex flex-wrap gap-2 pt-2">
                {preguntasFiltradas.map((q, idx) => {
                  const tracked = resultsTracker[idx];
                  let bgClass = "bg-gray-100 text-gray-400 border-gray-200";
                  
                  if (tracked) {
                    bgClass = tracked.correct 
                      ? "bg-emerald-500 text-white border-emerald-650 font-bold"
                      : "bg-rd-red text-white border-rd-red font-bold";
                  } else if (idx === currentQuestionIdx) {
                    bgClass = "bg-rd-blue/15 text-rd-blue border-rd-blue font-bold ring-1 ring-rd-blue";
                  }

                  return (
                    <span
                      key={q.id}
                      className={`w-7 h-7 text-xs rounded-lg flex items-center justify-center border font-mono ${bgClass}`}
                    >
                      {idx + 1}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Vista al finalizar el set */}
            {isFinished && (
              <div className="bg-rd-darkblue text-white rounded-xl p-6 space-y-4 shadow-sm border border-rd-blue/20">
                <h4 className="font-serif font-bold text-lg">Set Completado</h4>
                <p className="text-xs text-white/85 leading-relaxed text-justify">
                  Ha finalizado el estudio de la sección de {selectedCategoria} obteniendo un resultado acumulado de {totalCorrect} respuestas correctas de {preguntasFiltradas.length}.
                </p>
                <div className="bg-white/10 p-3 rounded-lg border border-white/10 text-xs text-center font-sans">
                  {totalCorrect >= 7 ? "Excelente desempeño en la categoría." : "Se recomienda repasar el manual y reiniciar la práctica."}
                </div>
                <div className="flex gap-2 pt-2 text-xs">
                  <button
                    onClick={handleReset}
                    className="w-1/2 bg-white text-rd-darkblue hover:bg-gray-100 font-bold py-2.5 rounded-lg text-center cursor-pointer select-none outline-none"
                  >
                    Estudiar de Nuevo
                  </button>
                  <button
                    onClick={() => setSelectedCategoria(null)}
                    className="w-1/2 bg-rd-red hover:bg-rd-red/90 text-white font-bold py-2.5 rounded-lg text-center cursor-pointer select-none outline-none"
                  >
                    Ver Otras Áreas
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
