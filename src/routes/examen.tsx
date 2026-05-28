import React, { useState, useEffect, useRef } from "react";
import { PREGUNTAS_BANCO, Pregunta } from "../data/preguntas";

type EstadoExamen = "idle" | "running" | "ended";

export default function Examen() {
  const [estado, setEstado] = useState<EstadoExamen>("idle");
  const [preguntasExamen, setPreguntasExamen] = useState<Pregunta[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [respuestasUsuario, setRespuestasUsuario] = useState<{ [qId: number]: number }>({});
  
  // Cronómetro: 15 min = 900 segundos
  const [timeLeft, setTimeLeft] = useState(900); 
  const [timerActive, setTimerActive] = useState(false);
  const [tiempoTranscurrido, setTiempoTranscurrido] = useState(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Mezclar preguntas y seleccionar exactamente 20 al azar
  const iniciarExamen = () => {
    const shuffled = [...PREGUNTAS_BANCO].sort(() => 0.5 - Math.random());
    const seleccion = shuffled.slice(0, 20);
    setPreguntasExamen(seleccion);
    setRespuestasUsuario({});
    setCurrentIdx(0);
    setTimeLeft(900);
    setTiempoTranscurrido(0);
    setEstado("running");
    setTimerActive(true);
  };

  // Efecto del Cronómetro
  useEffect(() => {
    if (timerActive && estado === "running") {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            finalizarExamen();
            return 0;
          }
          setTiempoTranscurrido(t => t + 1);
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive, estado]);

  const finalizarExamen = () => {
    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setEstado("ended");
  };

  const handleSeleccionarOpcion = (preguntaId: number, opcionIdx: number) => {
    setRespuestasUsuario({
      ...respuestasUsuario,
      [preguntaId]: opcionIdx
    });
  };

  const handleNext = () => {
    if (currentIdx < preguntasExamen.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  // Cálculos finales de respuestas
  const totalCorrectas = preguntasExamen.reduce((acc, q) => {
    const ans = respuestasUsuario[q.id];
    return ans !== undefined && ans === q.respuestaCorrecta ? acc + 1 : acc;
  }, 0);

  const aprobado = totalCorrectas >= 14;

  const formatearTiempo = (segundos: number) => {
    const m = Math.floor(segundos / 60);
    const s = segundos % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const formatearTiempoTranscurrido = (segundos: number) => {
    const m = Math.floor(segundos / 60);
    const s = segundos % 60;
    if (m === 0) return `${s} segundos`;
    return `${m} min con ${s} seg`;
  };

  return (
    <div className="space-y-8">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Simulador Oficial del Examen Teórico (Categoría 02)
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          Mida de forma diagnóstica sus conocimientos viales bajo los estrictos estándares regulados por el INTRANT. Evalúe si cuenta con la preparación teórica requerida.
        </p>
      </div>

      {/* VISTA 1: PANTALLA INICIAL (SALA DE ESPERA / IDLE) */}
      {estado === "idle" && (
        <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          {/* Flag ribbon */}
          <div className="h-2 flex">
            <div className="bg-rd-blue w-1/3"></div>
            <div className="bg-white w-1/3"></div>
            <div className="bg-rd-red w-1/3"></div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2 pb-2">
              <h2 className="font-serif text-2xl font-extrabold text-[#1a1a1a]">Fisicocriterios y Protocolo del Examen</h2>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-mono">Bases de Habilitación de Licencia de Conducir</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-150 space-y-4">
              <h3 className="text-sm font-bold text-rd-darkblue uppercase font-mono tracking-wider">Especificaciones del Simulador:</h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-gray-700">
                <li className="flex items-start gap-3 leading-relaxed font-sans">
                  <span className="text-rd-blue font-bold font-mono">01.</span>
                  <span><strong>Cronómetro Restringido:</strong> Dispondrá de un límite máximo de **15 minutos** totales (900 segundos). El simulador se autoenviará al caducar.</span>
                </li>
                <li className="flex items-start gap-3 leading-relaxed font-sans">
                  <span className="text-rd-blue font-bold font-mono">02.</span>
                  <span><strong>Aleatoriedad del Banco:</strong> El examen consta de **20 preguntas** balanceadas elegidas al azar del banco nacional oficial de 45 reactivos.</span>
                </li>
                <li className="flex items-start gap-3 leading-relaxed font-sans">
                  <span className="text-rd-blue font-bold font-mono">03.</span>
                  <span><strong>Aprobación Teórica:</strong> Exige un mínimo de **14 respuestas correctas** sobre 20 (70% de rendimiento) para acreditar el estatus de **APROBADO**.</span>
                </li>
                <li className="flex items-start gap-3 leading-relaxed font-sans">
                  <span className="text-rd-red font-bold font-mono">04.</span>
                  <span><strong>Sin Ayudas Tempranas:</strong> Durante la simulación no se revelarán aciertos ni retroalimentaciones. Solo se visualizará el desglose al enviar.</span>
                </li>
              </ul>
            </div>

            <div className="bg-rd-red/5 border border-rd-red/25 rounded-lg p-5 text-xs text-rd-red leading-relaxed text-justify font-sans">
              <strong>Importante:</strong> Esta plataforma interactiva provee un diagnóstico educativo fidedigno de entrenamiento. No sustituye la evaluación presencial oficial supervisada en los planteles emisores del INTRANT.
            </div>

            <div className="text-center pt-2">
              <button
                id="btn-iniciar-simulador"
                onClick={iniciarExamen}
                className="w-full sm:w-auto bg-rd-blue hover:bg-rd-blue/95 text-white font-bold px-8 py-3.5 rounded-lg shadow-md transition duration-200 select-none cursor-pointer text-sm tracking-wide uppercase"
              >
                Iniciar Examen Diagnóstico
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VISTA 2: EXAMEN EN CURSO (RUNNING) */}
      {estado === "running" && preguntasExamen.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Columna Izquierda: Bloque de Pregunta */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6 shadow-sm">
              {/* Header de Pregunta actual */}
              <div className="flex justify-between items-center text-xs font-mono border-b border-gray-100 pb-3">
                <span className="text-gray-500">EXAMEN EN DESARROLLO</span>
                <span className="text-rd-blue font-bold">PREGUNTA {currentIdx + 1} DE 20</span>
              </div>

              {/* Pregunta */}
              <h3 className="font-serif text-xl font-bold text-rd-darkblue leading-snug">
                {preguntasExamen[currentIdx].pregunta}
              </h3>

              {/* Opciones */}
              <div className="space-y-3 pt-2">
                {preguntasExamen[currentIdx].opciones.map((op, oIdx) => {
                  const isSelected = respuestasUsuario[preguntasExamen[currentIdx].id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      id={`exam-opt-${oIdx}`}
                      onClick={() => handleSeleccionarOpcion(preguntasExamen[currentIdx].id, oIdx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-200 flex items-start gap-3 cursor-pointer select-none outline-none ${
                        isSelected
                          ? "border-rd-blue bg-rd-blue/5 text-rd-blue font-bold ring-1 ring-rd-blue"
                          : "border-gray-200 hover:border-gray-350 hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full border border-current font-bold text-xs flex items-center justify-center mt-0.5 shrink-0">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span>{op}</span>
                    </button>
                  );
                })}
              </div>

              {/* Botones navega */}
              <div className="border-t border-gray-100 pt-5 flex items-center justify-between gap-4">
                <button
                  id="exam-prev-btn"
                  disabled={currentIdx === 0}
                  onClick={handlePrev}
                  className={`font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer select-none transition ${
                    currentIdx === 0
                      ? "text-gray-300 border border-gray-150 bg-gray-50 cursor-not-allowed"
                      : "text-gray-700 bg-white border border-gray-250 hover:border-rd-blue hover:text-rd-blue hover:bg-rd-blue/5"
                  }`}
                >
                  ← Anterior
                </button>

                {currentIdx < preguntasExamen.length - 1 ? (
                  <button
                    id="exam-next-btn"
                    onClick={handleNext}
                    className="bg-rd-darkblue hover:bg-rd-darkblue/95 text-white font-bold px-5 py-2 rounded-lg text-xs cursor-pointer select-none"
                  >
                    Siguiente →
                  </button>
                ) : (
                  <button
                    id="exam-submit-btn"
                    onClick={finalizarExamen}
                    className="bg-rd-red hover:bg-rd-red/90 text-white font-bold px-6 py-2.5 rounded-lg text-xs shadow cursor-pointer select-none uppercase tracking-wide"
                  >
                    Enviar Examen
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Panel de Tiempo y Tabla de Saltos */}
          <div className="space-y-6">
            {/* Widget del Tiempo */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 text-center space-y-3.5 shadow-sm">
              <span className="text-xs font-mono font-bold text-gray-400 block uppercase tracking-wider">Tiempo Restante</span>
              
              <div className={`text-4xl font-extrabold font-mono tracking-tight ${
                timeLeft < 60 ? "text-rd-red animate-pulse" : "text-rd-darkblue"
              }`}>
                {formatearTiempo(timeLeft)}
              </div>
              
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    timeLeft < 60 ? "bg-rd-red" : "bg-rd-blue"
                  }`}
                  style={{ width: `${(timeLeft / 900) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Cuadrícula de salto a preguntas */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-sm">
              <h4 className="font-serif font-bold text-rd-darkblue text-sm">Resumen de Respuestas</h4>
              
              <div className="grid grid-cols-5 gap-2.5">
                {preguntasExamen.map((q, idx) => {
                  const respondida = respuestasUsuario[q.id] !== undefined;
                  const esActual = idx === currentIdx;

                  let cardClass = "";
                  
                  if (esActual) {
                    cardClass = "bg-rd-blue border-rd-blue text-white font-bold ring-2 ring-rd-blue/30";
                  } else if (respondida) {
                    cardClass = "bg-gray-100 border-gray-300 text-gray-750 font-bold hover:bg-gray-200";
                  } else {
                    cardClass = "bg-white border-gray-200 text-gray-400 hover:border-gray-300";
                  }

                  return (
                    <button
                      key={q.id}
                      id={`jump-btn-${idx}`}
                      onClick={() => setCurrentIdx(idx)}
                      className={`w-full h-9 rounded-lg border text-xs font-mono transition flex items-center justify-center cursor-pointer select-none outline-none ${cardClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2 pt-3 border-t border-gray-100 text-[10.5px] font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 bg-gray-100 border border-gray-300 rounded inline-block"></span>
                  <span>Respondidas ({Object.keys(respuestasUsuario).length}/20)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 bg-white border border-gray-200 rounded inline-block"></span>
                  <span>Pendientes ({20 - Object.keys(respuestasUsuario).length}/20)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* VISTA 3: INFORME DE RESULTADOS (ENDED) */}
      {estado === "ended" && (
        <div className="space-y-8 animate-fade-in">
          {/* Banner de estatus (Emerald para Aprobado / Red para Reprobado) */}
          <div className={`rounded-xl border p-6 sm:p-8 text-white shadow relative overflow-hidden ${
            aprobado
              ? "bg-gradient-to-br from-emerald-600 to-emerald-700 border-emerald-650"
              : "bg-gradient-to-br from-rd-red to-rd-red/90 border-rd-red/40"
          }`}>
            <div className="max-w-2xl relative z-10 space-y-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
                Resultado de Diagnóstico
              </span>
              
              <h2 className="font-serif text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                {aprobado ? "¡Examen Aprobado!" : "Examen Reprobado"}
              </h2>
              
              <p className="text-white/85 text-sm sm:text-base font-light">
                {aprobado
                  ? `Felicidades. Obtuvo un puntaje destacado de **${totalCorrectas} puntos sobre 20**, superando el límite institucional mínimo para el Carnet de Aprendizaje.`
                  : `Lamentablemente acumuló **${totalCorrectas} respuestas correctas sobre 20**, lo que no es válido para aprobar el examen teórico oficial (mínimo 14/20).`}
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-sm pt-2 text-xs font-mono">
                <div className="bg-white/10 p-3 rounded-lg">
                  <span className="block text-white/60 text-[10px]">PUNTAJE</span>
                  <span className="text-lg font-bold">{totalCorrectas} / 20 ({totalCorrectas * 5}%)</span>
                </div>
                <div className="bg-white/10 p-3 rounded-lg">
                  <span className="block text-white/60 text-[10px]">TIEMPO EMPLEADO</span>
                  <span className="text-lg font-bold">{formatearTiempoTranscurrido(tiempoTranscurrido)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Caja institucional con botones de reintento */}
          <div className="bg-white border border-gray-200 p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-rd-darkblue text-base">¿Desea volver a intentarlo?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">El simulador seleccionará 20 preguntas del banco de forma aleatoria para generar una nueva boleta de evaluación.</p>
            </div>
            <button
              id="exam-restart-btn"
              onClick={iniciarExamen}
              className="w-full sm:w-auto bg-rd-blue hover:bg-rd-blue/95 text-white text-xs font-bold px-6 py-3 rounded-lg tracking-wider uppercase shadow cursor-pointer select-none"
            >
              Iniciar Nueva Simulación
            </button>
          </div>

          {/* Desglose detallado de preguntas falladas/acertadas */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-rd-darkblue border-b border-gray-200 pb-2">
              Desglose y Retroalimentación Didáctica Explicada
            </h3>

            <div className="space-y-6">
              {preguntasExamen.map((q, qIndex) => {
                const ans = respuestasUsuario[q.id];
                const correcto = ans !== undefined && ans === q.respuestaCorrecta;
                
                return (
                  <div
                    key={q.id}
                    id={`review-card-${q.id}`}
                    className={`bg-white rounded-xl border p-5 sm:p-6 space-y-4 shadow-sm ${
                      correcto ? "border-l-4 border-l-emerald-500" : "border-l-4 border-l-rd-red"
                    }`}
                  >
                    {/* Header de revisión de la pregunta */}
                    <div className="flex justify-between items-center text-xs font-mono border-b border-gray-50 pb-2.5">
                      <span className="font-bold">PREGUNTA {qIndex + 1}</span>
                      <span className={`font-bold uppercase px-2 py-0.5 rounded-full ${
                        correcto ? "bg-emerald-50 text-emerald-700" : "bg-rd-red/10 text-rd-red"
                      }`}>
                        {correcto ? "✓ ACERTADA" : "✗ CORRECTA: " + String.fromCharCode(65 + q.respuestaCorrecta)}
                      </span>
                    </div>

                    {/* Exposición */}
                    <h4 className="font-serif font-bold text-rd-darkblue text-base sm:text-lg">
                      {q.pregunta}
                    </h4>

                    {/* Revisión de las opciones de respuesta */}
                    <div className="space-y-2 select-none">
                      {q.opciones.map((op, opI) => {
                        let opStyle = "border-gray-200 text-gray-700 bg-white";
                        
                        // Si es la correcta oficial
                        if (opI === q.respuestaCorrecta) {
                          opStyle = "border-emerald-300 bg-emerald-500/10 text-emerald-950 font-bold ring-1 ring-emerald-300";
                        }
                        // Si la marcó el usuario y era incorrecta
                        else if (ans !== undefined && ans === opI) {
                          opStyle = "border-rd-red bg-rd-red/5 text-rd-red line-through ring-1 ring-rd-red";
                        } else {
                          opStyle = "border-gray-150 text-gray-400 bg-gray-50/20";
                        }

                        return (
                          <div
                            key={opI}
                            className={`p-3 rounded-lg border text-xs flex gap-2.5 items-start ${opStyle}`}
                          >
                            <span className="w-4.5 h-4.5 rounded-full border border-current font-bold text-[10px] flex items-center justify-center shrink-0">
                              {String.fromCharCode(65 + opI)}
                            </span>
                            <span>{op}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Comentario y justificación pedagógica */}
                    <div className="bg-gray-50 p-4 rounded-lg text-xs text-gray-750 border border-gray-150 space-y-1 bg-gradient-to-r from-gray-50 to-white">
                      <span className="block font-bold text-[#1a1a1a] uppercase font-mono text-[9px] tracking-wider text-rd-blue">
                        Justificación Técnica del INTRANT (Ley 63-17)
                      </span>
                      <p className="leading-relaxed text-justify">
                        {q.explicacion}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
