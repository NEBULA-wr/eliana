import React, { useState } from "react";

interface FAQ {
  id: number;
  pregunta: string;
  respuesta: string;
}

interface GrupoFAQ {
  categoria: "Licencia" | "Examen" | "Escuelas" | "Ley";
  faqs: FAQ[];
}

export default function PreguntasFrecuentes() {
  const [expandedId, setExpandedId] = useState<number | null>(1); // FAQ 1 extendida por defecto
  const [activeTab, setActiveTab] = useState<"Todos" | "Licencia" | "Examen" | "Escuelas" | "Ley">("Todos");

  const GRUPOS: GrupoFAQ[] = [
    {
      categoria: "Licencia",
      faqs: [
        {
          id: 1,
          pregunta: "¿Qué requisitos indispensables exige el INTRANT para optar por el Carnet de Aprendizaje?",
          respuesta: "Los requisitos obligatorios son: poseer la Cédula de Identidad y Electoral dominicana física vigente, haber efectuado el pago único correspondiente por derecho de examen en el Banco de Reservas o por canales virtuales del estado, y no poseer multas vigentes pendientes de pago en el sistema fiscalizador."
        },
        {
          id: 2,
          pregunta: "¿Qué vigencia legal tiene el Carnet de Aprendizaje y se puede renovar?",
          respuesta: "Tiene una vigencia máxima estándar de seis (6) meses reglamentarios. Si pasan los 6 meses y aún no ha tomado el examen práctico de manejo definitivo viales viales, deberá saldar un impuesto de prórroga/renovación para reactivarlo para la práctica."
        },
        {
          id: 3,
          pregunta: "¿Puedo conducir solo por avenidas urbanas secundarias si únicamente porto mi Carnet de Aprendizaje?",
          respuesta: "No, en absoluto. Conducir solo con carnet de aprendizaje constituye una transgresión de tránsito directa con retención del vehículo. Debe circular flanqueado por un tutor certificado o conductor que tenga licencia de conducir definitiva y vigente de igual o superior rango."
        }
      ]
    },
    {
      categoria: "Examen",
      faqs: [
        {
          id: 4,
          pregunta: "¿Cuál es el puntaje mínimo de aciertos para aprobar la evaluación teórica en sedes evaluadoras?",
          respuesta: "El examen consta de 20 preguntas digitalizadas elegidas al azar del manual de tránsito del INTRANT. Exige un mínimo de catorce (14) respuestas correctas (70% de rendimiento) y dispone de un temporizador de quince (15) minutos para su culminación."
        },
        {
          id: 5,
          pregunta: "¿Qué sucede si repruebo mi examen práctico en las pistas presenciales del estado dominicano?",
          respuesta: "Si reprueba, el reglamento oficial de licencias establece que el aspirante debe aguardar un período mínimo mandatorio de quince (15) días laborables. Este lapso asegura que el aprendiz asimile mejor las destrezas de viraje, parqueo paralelo y reversa."
        },
        {
          id: 6,
          pregunta: "¿Cómo puedo agendar oficialmente mi cita presencial para el examen?",
          respuesta: "Puede agendar su turno ingresando al portal web oficial institucional del INTRANT (gob.do / Servicios de Licencias) cargando su número de recibo del Banreservas o Cédula Dominicana, seleccionando recinto físico y hora deseada de evaluación."
        }
      ]
    },
    {
      categoria: "Escuelas",
      faqs: [
        {
          id: 7,
          pregunta: "¿Toda escuela o academia de manejo física del país está autorizada legalmente para dar clases?",
          respuesta: "No de forma genérica. Solo las escuelas que ostentan la homologación formal expedida y renovada por la Dirección de Educación Vial del INTRANT están acreditadas ante la ley dominicana. Su tutor teórico y vehículos de doble pedal de control deben superar auditorías de seguridad física."
        },
        {
          id: 8,
          pregunta: "¿En qué consisten los Parques de Educación Vial del INTRANT y quiénes se benefician?",
          respuesta: "Son pistas lúdicas estatales interactivas dotadas de ciclovías, señales viales y carritos a escala para niños y jóvenes de hasta doce (12) años. Promueven la alfabetización temprana, cortesía peatonal y el respeto a los semáforos viales del país."
        }
      ]
    },
    {
      categoria: "Ley",
      faqs: [
        {
          id: 9,
          pregunta: "¿A cuánto asciende de forma habitual la multa en RD por omitir el cinturón de seguridad?",
          respuesta: "Bajo las ordenanzas de la Ley de Tránsito 63-17 viales, transitar sin los cinturones abrochados (tanto chofer, copiloto como acompañantes de plazas traseras) amerita una multa tipificada de uno (1) a tres (3) salarios mínimos oficiales gubernamentales del sector público dominicano."
        },
        {
          id: 10,
          pregunta: "¿Cuál es el límite legal de alcohol permitido antes de incurrir en infracción penal?",
          respuesta: "Para choferes privados ordinarios, el tope tolerado en sangre es de 0.5 gramos por litro (o 0.25 mg/l de aire espirado en alcoholímetros viales de la DIGESETT). Para chóferes de transporte escolar de menores, autobuses masivos urbanos u oficiales de emergencia rige una tasa de alcohol de CERO (0.0) absoluto."
        },
        {
          id: 11,
          pregunta: "¿Pueden las cámaras foto-multas de avenidas o peajes registrar faltas de forma autónoma?",
          respuesta: "Sí, de acuerdo con la Ley 63-17 el INTRANT está facultado para habilitar y homologar dispositivos electrónicos fidedignos de captación en vía pública de cara a excesos de velocidad, cruces de semáforo en rojo o falta de cinturón, emitiendo multas vinculadas al expediente único digital de su Cédula Dominicana."
        }
      ]
    }
  ];

  const handleToggleFAQ = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getFilteredGrupos = () => {
    if (activeTab === "Todos") return GRUPOS;
    return GRUPOS.filter((g) => g.categoria === activeTab);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Cabecera con Imagen */}
      <div className="border-b border-gray-250 pb-6 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="space-y-2 flex-1">
          <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
            Preguntas Frecuentes del Ciudadano
          </h1>
          <p className="text-gray-650 text-sm mt-1 leading-relaxed">
            Respuestas institucionales oficiales a las inquietudes más habituales sobre obtención de licencias de conducir ordinarias, normativas, y el manual evaluatorio del INTRANT de la República Dominicana.
          </p>
        </div>
        <div className="w-full md:w-64 h-32 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-gray-150">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=500&q=80"
            alt="Mesa de consulta ciudadana y apoyo"
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Sub-Tabs de Categoría de FAQs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-px">
        {(["Todos", "Licencia", "Examen", "Escuelas", "Ley"] as const).map((tab) => (
          <button
            key={tab}
            id={`faq-tab-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-4 text-xs font-bold uppercase transition select-none cursor-pointer border-b-2 outline-none ${
              activeTab === tab
                ? "border-rd-blue text-rd-blue font-bold bg-rd-blue/5 rounded-t-lg"
                : "border-transparent text-gray-400 hover:text-gray-650 hover:border-gray-200"
            }`}
          >
            {tab === "Todos" && "Ver Todo"}
            {tab === "Licencia" && "Licencia"}
            {tab === "Examen" && "Evaluaciones"}
            {tab === "Escuelas" && "Escuelas"}
            {tab === "Ley" && "Ley 63-17"}
          </button>
        ))}
      </div>

      {/* Listado en Acordeón */}
      <div className="space-y-8 max-w-4xl mx-auto">
        {getFilteredGrupos().map((grupo) => (
          <div key={grupo.categoria} className="space-y-4">
            {/* Header de la Categoría */}
            <div className="border-l-4 border-rd-blue pl-3 py-1 bg-gray-50 rounded-r-lg border border-y-gray-150 border-r-gray-150 flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-rd-darkblue">
                Sección: Conector de {grupo.categoria}
              </h3>
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest pr-4 hidden sm:inline">Portal Oficial</span>
            </div>

            {/* Acordeones apilados de esa categoría */}
            <div className="space-y-3">
              {grupo.faqs.map((faq) => {
                const isExpanded = expandedId === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={`faq-acordion-${faq.id}`}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-rd-blue/50 transition-all duration-200 shadow-sm"
                  >
                    {/* Botón trigger */}
                    <button
                      onClick={() => handleToggleFAQ(faq.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-serif font-bold text-rd-darkblue text-base hover:text-rd-blue transition-colors cursor-pointer select-none outline-none"
                    >
                      <span className="text-justify leading-snug">{faq.pregunta}</span>
                      <span className="text-lg text-rd-blue font-mono shrink-0 select-none">
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </button>

                    {/* Contenido contraíble */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-700 leading-relaxed text-justify border-t border-gray-50 font-sans italic animate-slide-down bg-gray-50/20 font-light">
                        {faq.respuesta}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* CTA de Búsqueda Fallida lateral */}
      <div className="bg-gradient-to-br from-rd-darkblue to-rd-darkblue/95 text-white rounded-xl p-6 sm:p-8 max-w-4xl mx-auto space-y-4 shadow-md border border-rd-blue/20 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-6 justify-between">
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-lg">¿No encontró respuesta a su duda vial?</h4>
            <p className="text-xs text-white/80 leading-relaxed max-w-xl font-light">
              Si posee consultas complejas sobre infracciones de tránsito, multas, procesos de revalidación extranjeros o citaciones ante DIGESETT, no dude en contactarnos.
            </p>
          </div>
          <button
            id="faq-btn-contacto"
            className="bg-rd-red hover:bg-rd-red/90 text-white font-bold px-6 py-3 rounded-lg text-xs shadow select-none uppercase transition h-fit shrink-0 cursor-pointer"
          >
            Formular una Consulta
          </button>
        </div>
      </div>
    </div>
  );
}
