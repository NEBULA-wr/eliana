import React, { useState, useEffect } from "react";
import { ARTICULOS_DATA, Articulo } from "../data/leyes";
import { motion, AnimatePresence } from "motion/react";

interface InicioProps {
  onNavigate: (route: string) => void;
}

// Estructura de FAQ para el hub integrado
interface FAQItem {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: "Licencia" | "Examen" | "Escuelas" | "Ley";
}

export default function Inicio({ onNavigate }: InicioProps) {
  // --- ESTADOS TRIVIA ---
  const [selectedTriviaAns, setSelectedTriviaAns] = useState<number | null>(null);
  const [showTriviaFeedback, setShowTriviaFeedback] = useState(false);

  // --- ESTADOS SIMULADOR ALCOHOLEMIA ---
  const [gender, setGender] = useState<"M" | "F">("M");
  const [weight, setWeight] = useState<number>(75); // kg
  const [beers, setBeers] = useState<number>(1); // cervezas de ~12g alcohol
  const [spirits, setSpirits] = useState<number>(0); // tragos fuertes de ~14g alcohol
  const [isProfessional, setIsProfessional] = useState<boolean>(false);

  // --- ESTADOS CALCULADORA MULTAS ---
  const [selectedInfraccion, setSelectedInfraccion] = useState<string>("Art. 256");
  const [salarioMinimo, setSalarioMinimo] = useState<number>(10000); // RD$ Peso

  // --- ESTADOS HUB FAQS Y FILTROS ---
  const [expandedFAQId, setExpandedFAQId] = useState<number | null>(null);
  const [faqSearch, setFaqSearch] = useState<string>("");
  const [faqCategory, setFaqCategory] = useState<"Todos" | "Licencia" | "Examen" | "Escuelas" | "Ley">("Todos");

  // --- FAQS DATA DIRECTA PARA EVITAR DESFASES ---
  const FAQS_HUB: FAQItem[] = [
    {
      id: 1,
      categoria: "Licencia",
      pregunta: "¿Qué requisitos indispensables exige el INTRANT para optar por el Carnet de Aprendizaje?",
      respuesta: "Los requisitos obligatorios son: poseer la Cédula de Identidad y Electoral dominicana física vigente, haber efectuado el pago único correspondiente por derecho de examen en el Banco de Reservas o por canales virtuales del estado, y no poseer multas vigentes pendientes de pago en el sistema fiscalizador."
    },
    {
      id: 2,
      categoria: "Licencia",
      pregunta: "¿Qué vigencia legal tiene el Carnet de Aprendizaje y se puede renovar?",
      respuesta: "Tiene una vigencia máxima estándar de seis (6) meses reglamentarios. Si pasan los 6 meses y aún no ha tomado el examen práctico de manejo definitivo, deberá saldar un impuesto de prórroga/renovación para reactivarlo para la práctica."
    },
    {
      id: 3,
      categoria: "Licencia",
      pregunta: "¿Puedo conducir solo por avenidas si únicamente porto mi Carnet de Aprendizaje?",
      respuesta: "No, en absoluto. Conducir solo con carnet de aprendizaje constituye una transgresión de tránsito directa con retención del vehículo. Debe circular flanqueado por un tutor certificado o conductor que tenga licencia de conducir definitiva y vigente de igual o superior rango."
    },
    {
      id: 4,
      categoria: "Examen",
      pregunta: "¿Cuál es el puntaje mínimo de aciertos para aprobar la evaluación teórica del INTRANT?",
      respuesta: "El examen consta de 20 preguntas digitalizadas elegidas al azar del manual de tránsito. Exige un mínimo de catorce (14) respuestas correctas (70% de rendimiento) y dispone de un temporizador estricto de quince (15) minutos para su culminación."
    },
    {
      id: 5,
      categoria: "Examen",
      pregunta: "¿Qué sucede si repruebo mi examen práctico en las pistas estatales?",
      respuesta: "Si reprueba, el reglamento de licencias establece que el aspirante debe aguardar un período mínimo mandatorio de quince (15) días laborables. Este lapso asegura que el aprendiz asimile mejor las destrezas de viraje, parqueo paralelo y reversa sin precipitación."
    },
    {
      id: 6,
      categoria: "Examen",
      pregunta: "¿Cómo puedo agendar oficialmente mi cita presencial para el examen?",
      respuesta: "Puede agendar su turno ingresando al portal web oficial institucional del INTRANT seleccionando recinto físico de licencias, fecha y hora de evaluación tras haber acreditado el examen teórico previo."
    },
    {
      id: 7,
      categoria: "Escuelas",
      pregunta: "¿Toda escuela o academia de manejo física del país está autorizada legalmente para dar clases?",
      respuesta: "No. Solo las escuelas que ostentan la homologación formal expedida y renovada por la Dirección de Educación Vial del INTRANT están acreditadas ante la ley dominicana. Su tutor teórico y vehículos de doble pedal de control deben superar auditorías de seguridad."
    },
    {
      id: 8,
      categoria: "Escuelas",
      pregunta: "¿En qué consisten los Parques de Educación Vial infantiles del INTRANT?",
      respuesta: "Son pistas lúdicas estatales interactivas dotadas de ciclovías, señales viales y carritos a escala para niños y jóvenes de hasta doce (12) años. Promueven la alfabetización vial temprana, la cortesía peatonal y el respeto a la vía pública dominicana."
    },
    {
      id: 9,
      categoria: "Ley",
      pregunta: "¿A cuánto asciende de forma habitual la multa en RD por omitir el cinturón de seguridad?",
      respuesta: "Bajo las ordenanzas de la Ley de Tránsito 63-17, transitar sin los cinturones abrochados (tanto chofer, copiloto como acompañantes delanteros y traseros) amerita una multa tipificada de uno (1) a tres (3) salarios mínimos oficiales gubernamentales del sector público dominicano."
    },
    {
      id: 10,
      categoria: "Ley",
      pregunta: "¿Cuál es el límite legal de alcohol permitido antes de incurrir en infracción penal?",
      respuesta: "Para choferes privados ordinarios livianos de Categoría 02, el tope es de 0.5 gramos por litro de sangre (o 0.25 mg/l en aire). Para conductores de transporte público, escolares o carga comercial rige una tasa de alcohol de CERO (0.0) absoluto."
    }
  ];

  // --- TRIVIA RESPUESTA EVENTO ---
  const triviaQuestion = {
    interrogante: "¿Cuál es el límite de velocidad imperativo regulado por ley en cercanía de centros escolares, iglesias y cementerios?",
    opciones: [
      { id: 1, texto: "40 km/h y uso selectivo de bocina", esCorrecta: false },
      { id: 2, texto: "20 km/h estricto y prohibición de ruidos innecesarios", esCorrecta: true },
      { id: 3, texto: "60 km/h con luces de parqueo intermitentes", esCorrecta: false },
      { id: 4, texto: "Libre circulación respetando la prudencia peatonal", esCorrecta: false }
    ],
    explicacion: "El manual de conducción y la Ley 63-17 establecen una reducción rigurosa e inapelable a 20 km/h en entornos escolares e iglesias para salvaguardar la vida y evitar atropellos."
  };

  const handleTriviaSelect = (id: number) => {
    setSelectedTriviaAns(id);
    setShowTriviaFeedback(true);
  };

  // --- FÓRMULA SIMULADOR ALCOHOLEMIA ---
  // Widmark formula: BAC (g/L) = Alcohol (g) / (Weight (g) * r)
  // donde r = 0.68 para hombres y 0.55 para mujeres
  // Estimación simplificada de gramos de alcohol de bebidas:
  // Cerveza común (330ml, 5%): ~13g
  // Copas de Ron/Tragos fuertes (45ml, 40%): ~14g
  const totalAlcoholGramos = (beers * 13) + (spirits * 14);
  const rFactor = gender === "M" ? 0.68 : 0.55;
  const computedBAC = totalAlcoholGramos > 0 ? (totalAlcoholGramos / (weight * rFactor)) : 0;
  const finalBACString = computedBAC.toFixed(3);

  // Estatus según Ley 63-17:
  // Convencional liviano: Límite 0.5 g/L
  // Profesional/Cero absoluto: Límite 0.0 g/L
  const alcoholLimit = isProfessional ? 0.01 : 0.5;
  const isAlcoholInfractor = computedBAC >= alcoholLimit;

  // --- CONFIGURACIÓN DE MULTAS ---
  const infraccionesCalculables = [
    {
      codigo: "Art. 256",
      concepto: "Alcoholemia Positiva (Ebriedad)",
      salariosMinimos: "5 a 10 salarios mínimos",
      minMultiplier: 5,
      maxMultiplier: 10,
      detalles: "La ley detalla prisión de 1 a 6 meses según gravedad, retención oficial del carro y deducción del historial de puntos."
    },
    {
      codigo: "Art. 251",
      concepto: "Violación de Cinturón de Seguridad",
      salariosMinimos: "1 a 3 salarios mínimos",
      minMultiplier: 1,
      maxMultiplier: 3,
      detalles: "Aplica de forma conjunta si el copiloto o los ocupantes traseros viajan desatados en calles y autovías."
    },
    {
      codigo: "Art. 222",
      concepto: "Exceso de Velocidad Nacional",
      salariosMinimos: "1 a 3 salarios mínimos",
      minMultiplier: 1,
      maxMultiplier: 3,
      detalles: "Exceder las velocidades en más de un 50% duplica automáticamente la tasa sancionadora."
    },
    {
      codigo: "Art. 253",
      concepto: "Circular sin Casco (Motocicletas)",
      salariosMinimos: "1 salario mínimo",
      minMultiplier: 1,
      maxMultiplier: 1,
      detalles: "Multa de un salario y retención provisional inmediata de la motocicleta por agentes DIGESETT."
    },
    {
      codigo: "Art. 268",
      concepto: "Uso de Celular al Volante",
      salariosMinimos: "1 a 3 salarios mínimos",
      minMultiplier: 1,
      maxMultiplier: 3,
      detalles: "Chatear, redactar correos o sostener móviles físicamente mientras el automóvil esté en movimiento."
    },
    {
      codigo: "Art. 258",
      concepto: "Circular Sin Seguro de Ley o Vencido",
      salariosMinimos: "2 salarios mínimos",
      minMultiplier: 2,
      maxMultiplier: 2,
      detalles: "Retención policial preventiva inmediata hasta que se acredite una póliza de responsabilidad civil vigente."
    }
  ];

  const currentMultaInfo = infraccionesCalculables.find(item => item.codigo === selectedInfraccion) || infraccionesCalculables[0];

  // --- FILTRADO DE FAQS EN TIEMPO REAL ---
  const filteredFAQs = FAQS_HUB.filter(item => {
    const matchesCategory = faqCategory === "Todos" || item.categoria === faqCategory;
    const matchesSearch = item.pregunta.toLowerCase().includes(faqSearch.toLowerCase()) ||
                          item.respuesta.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 animate-fade-in text-gray-850">
      
      {/* 1. HERO DIDÁCTICO EXTRAVAGANTE - Premium & Striking Dashboard Header */}
      <section className="relative rounded-3xl md:min-h-[460px] flex items-center overflow-hidden shadow-2xl border border-gray-100 bg-linear-to-br from-[#002f5d] to-[#001730]">
        {/* Decorative backdrop graphics */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=1500&q=80"
            alt="Manejo nocturno moderno y luces"
            className="w-full h-full object-cover select-none scale-105 filter saturate-150"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#001020]/95"></div>
        </div>

        {/* Ambient colored glowing rings */}
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-rd-blue/20 blur-3xl select-none"></div>
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-rd-red/10 blur-3xl select-none"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl px-6 sm:px-12 py-12 md:py-16 space-y-6 text-white text-left">
          <div className="inline-flex items-center gap-2 bg-[#ce1126] px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-lg animate-pulse">
            <span className="w-2 h-2 rounded-full bg-white"></span>
            EDUCACIÓN VIAL DE ÚLTIMA GENERACIÓN — RD
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold leading-tight text-white tracking-tight drop-shadow-xl">
            Domine el Manual de Conducción <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-400 to-blue-300">Categoría 02</span>
          </h2>

          <p className="text-gray-100 text-sm sm:text-base leading-relaxed text-justify max-w-2xl font-light drop-shadow">
            Bienvenido al portal inteligente diseñado exclusivamente para que los aspirantes de la República Dominicana dominen las leyes de tránsito, señales oficiales del INTRANT, requisitos y aprueben el examen oficial sin memorizaciones monótonas.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <button
              onClick={() => onNavigate("/examen")}
              className="bg-rd-red hover:bg-[#b00c1d] active:scale-95 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl px-7 py-4 shadow-xl transition-all duration-150 cursor-pointer select-none"
            >
              🚀 Iniciar Simulador Oficial
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("centro-interactivo");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/60 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl px-6 py-4 transition-all duration-150 cursor-pointer select-none"
            >
              ⚡ Centro de Simulaciones Virtuales
            </button>
          </div>
        </div>

        {/* Interactive Highway Emblem on Desktop */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center">
          <div className="w-56 h-56 border-[6px] border-white/15 rounded-full flex flex-col items-center justify-center bg-white/5 backdrop-blur-lg shadow-2xl hover:scale-105 duration-300 transition-all">
            <div className="w-44 h-44 border-[10px] border-rd-red rounded-full flex flex-col items-center justify-center bg-white text-rd-darkblue shadow-inner relative">
              {/* Vertical center dashes simulating road stripes */}
              <div className="absolute inset-y-0 w-1 bg-dashed border-r-2 border-rd-blue/20"></div>
              <span className="text-6xl font-serif font-black text-rd-darkblue tracking-tight relative z-10">02</span>
              <span className="text-gray-500 font-sans font-black text-[9px] uppercase tracking-widest mt-1 relative z-10">VEHÍCULOS LIVIANOS</span>
              <span className="text-[8px] text-rd-red font-mono font-bold uppercase relative z-10 mt-0.5 tracking-wider">REPUBLICA DOMINICANA</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMISM PANEL: WIDGET REVOLUTION - Interactive Fun Tools */}
      <section id="centro-interactivo" className="scroll-mt-6 space-y-8">
        <div className="border-b border-gray-200 pb-3 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-black text-rd-red uppercase tracking-widest block">Herramientas Didácticas Exclusivas</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-rd-darkblue">
              Simuladores de Riesgo y Sanciones Reales
            </h2>
          </div>
          <p className="text-xs text-gray-500 max-w-md md:text-right font-light leading-relaxed">
            Hemos convertido las complejas cláusulas de la Ley 63-17 en calculadoras visuales inteligentes para experimentar inmediatamente.
          </p>
        </div>

        {/* Dynamic Bento Box for Calculators */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Bento Column 1 (Lg: 7/12) - ALCOHOL ESTIMATOR (Gamified) */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-transform duration-300 relative flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-blue-50 rounded-full blur-2xl opacity-70 -mr-16 -mt-16 select-none pointer-events-none"></div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-rd-blue/10 text-rd-blue rounded-xl font-mono text-lg">🧪</span>
                <div>
                  <h3 className="font-serif font-extrabold text-[#1a1a1a] text-lg sm:text-xl">
                    Probador de Niveles de Alcoholemia
                  </h3>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-mono">Simulador de Tasa Sanguínea (Art. 256)</p>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed text-justify font-sans font-light">
                Ajuste los valores abajo para entender cómo el género, el peso corporal y la cantidad de bebidas afectan directamente su concentración de alcohol en sangre.
              </p>

              {/* Controls Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
                {/* Gender & Profession Control */}
                <div className="space-y-3.5 bg-gray-50 p-4 rounded-xl border border-gray-150">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">1. Datos Personales</span>
                  
                  {/* Gender Selector */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setGender("M")}
                      className={`flex-1 py-1.5 text-xs font-black uppercase rounded-lg border transition ${
                        gender === "M"
                          ? "bg-rd-blue text-white border-rd-blue"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      Hombre
                    </button>
                    <button
                      onClick={() => setGender("F")}
                      className={`flex-1 py-1.5 text-xs font-black uppercase rounded-lg border transition ${
                        gender === "F"
                          ? "bg-rd-blue text-white border-rd-blue"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      Mujer
                    </button>
                  </div>

                  {/* Weight Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-gray-700">
                      <span>Peso Corporal:</span>
                      <span className="text-rd-blue font-mono font-bold">{weight} kg</span>
                    </div>
                    <input
                      type="range"
                      min="45"
                      max="120"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-rd-blue focus:outline-none"
                    />
                  </div>

                  {/* Professional Driver Checkbox */}
                  <label className="flex items-center gap-2.5 pt-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isProfessional}
                      onChange={(e) => setIsProfessional(e.target.checked)}
                      className="w-4 h-4 text-rd-blue accent-rd-blue bg-white border-gray-300 rounded-sm focus:ring-rd-blue focus:outline-none"
                    />
                    <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
                      ¿Soy Conductor Profesional?
                    </span>
                  </label>
                </div>

                {/* Alcohol Drinks Accumulator */}
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">2. Ingesta Reciente</span>
                  
                  {/* Beers counter */}
                  <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-left">
                      <p className="text-xs font-bold text-gray-700">Cervezas Dominicanas</p>
                      <p className="text-[9px] text-gray-400 font-mono">Copa/Botella pequeña (~13g alc)</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => setBeers(Math.max(0, beers - 1))}
                        className="w-7 h-7 bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 rounded-md font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-extrabold text-rd-darkblue font-mono w-4 text-center">{beers}</span>
                      <button
                        onClick={() => setBeers(beers + 1)}
                        className="w-7 h-7 bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 rounded-md font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Spirits counter */}
                  <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-left">
                      <p className="text-xs font-bold text-gray-700">Trago Fuerte / Ron</p>
                      <p className="text-[9px] text-gray-400 font-mono">Shot 1.5oz / Cuba libre (~14g alc)</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => setSpirits(Math.max(0, spirits - 1))}
                        className="w-7 h-7 bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 rounded-md font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-extrabold text-rd-darkblue font-mono w-4 text-center">{spirits}</span>
                      <button
                        onClick={() => setSpirits(spirits + 1)}
                        className="w-7 h-7 bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 rounded-md font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BAC Live Results Box */}
            <div className={`mt-6 p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 ${
              isAlcoholInfractor 
                ? "bg-rd-red/5 border-rd-red/20 text-[#2a0408]" 
                : "bg-emerald-50/70 border-emerald-200/50 text-emerald-950"
            }`}>
              <div className="text-center sm:text-left space-y-1">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-500 block">Resultado en Tiempo Real</span>
                <span className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight block">
                  {finalBACString} <span className="text-sm font-sans font-medium text-gray-650">g/L alcohol</span>
                </span>
                <span className="text-[10px] block font-medium">
                  {isProfessional 
                    ? "Limite para profesionales: Tasa Cero (0.0 g/L)" 
                    : "Límite legal estándar: 0.50 g/L (Carro liviano)"
                  }
                </span>
              </div>

              {/* Status Badge */}
              <div className="shrink-0 text-center">
                {isAlcoholInfractor ? (
                  <div className="bg-rd-red text-white text-[10px] font-black tracking-widest uppercase rounded-lg px-3 py-2 border border-rd-red/20 flex flex-col gap-0.5 items-center justify-center animate-pulse">
                    <span>🛑 INFRACTOR</span>
                    <span>MULTA GRAVE</span>
                  </div>
                ) : (
                  <div className="bg-emerald-600 text-white text-[10px] font-black tracking-widest uppercase rounded-lg px-3 py-2 border border-emerald-600/15 flex flex-col gap-0.5 items-center justify-center">
                    <span>✅ PERMITIDO</span>
                    <span>SIN SANCIONES</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Bento Column 2 (Lg: 5/12) - FINES CALCULATOR (SimSalario) */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-transform duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-amber-50 rounded-full blur-2xl opacity-60 -mr-12 -mt-12 select-none pointer-events-none"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-amber-100 text-amber-700 rounded-xl font-mono text-lg">⚖️</span>
                <div>
                  <h3 className="font-serif font-extrabold text-[#1a1a1a] text-lg">
                    Estimador de Costos de Infracción
                  </h3>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-mono">Calculadora Ley 63-17</p>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed text-justify font-sans font-light">
                Seleccione un desacato del listado oficial e interactúe con el salario regulador para estimar el costo real en pesos dominicanos.
              </p>

              {/* Selector de Infraccion */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Seleccionar Infracción:</label>
                <select
                  value={selectedInfraccion}
                  onChange={(e) => setSelectedInfraccion(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-rd-blue text-gray-800"
                >
                  {infraccionesCalculables.map((item) => (
                    <option key={item.codigo} value={item.codigo}>
                      [{item.codigo}] {item.concepto}
                    </option>
                  ))}
                </select>
              </div>

              {/* Salario Minimo Slider */}
              <div className="space-y-1 bg-gray-50 p-3 rounded-lg border border-gray-150">
                <div className="flex justify-between text-[11px] font-bold text-gray-700">
                  <span>Sueldo Mínimo Público:</span>
                  <span className="text-amber-700 font-mono">RD$ {salarioMinimo.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="20000"
                  step="500"
                  value={salarioMinimo}
                  onChange={(e) => setSalarioMinimo(Number(e.target.value))}
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
                />
                <p className="text-[9px] text-gray-400 mt-0.5">Permite calcular el valor de las multas vigentes emitidas.</p>
              </div>
            </div>

            {/* Results cost tags */}
            <div className="mt-5 space-y-3.5 bg-amber-500/5 border border-amber-600/15 p-4 rounded-2xl">
              <div className="flex justify-between items-center text-xs border-b border-amber-200/40 pb-2">
                <span className="font-semibold text-gray-650">Sanción en Salario Estatal:</span>
                <span className="font-bold text-amber-800 font-mono uppercase bg-amber-100/60 px-2 py-0.5 rounded text-[10px]">
                  {currentMultaInfo.salariosMinimos}
                </span>
              </div>

              <div className="flex justify-between items-center text-center py-1">
                <div className="text-left">
                  <span className="text-[9px] text-gray-400 uppercase tracking-widest font-mono block">Costo en Pesos (Mín a Máx):</span>
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#854d0e] tracking-tight">
                    RD$ {(currentMultaInfo.minMultiplier * salarioMinimo).toLocaleString()} 
                    {currentMultaInfo.maxMultiplier > currentMultaInfo.minMultiplier && ` ~ RD$ ${(currentMultaInfo.maxMultiplier * salarioMinimo).toLocaleString()}`}
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-gray-500 leading-normal text-justify font-sans font-light">
                <strong>Efecto Colateral:</strong> {currentMultaInfo.detalles}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. TRIVIA DU CHIP: Gamified Question Unit (Extravagant micro-module) */}
      <section className="bg-linear-to-tr from-rd-darkblue to-[#001730] border-l-[10px] border-rd-red text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none select-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-center">
          {/* Question Text column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block bg-[#ce1126] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">
              Desafío Teórico Veloz
            </span>
            <h3 className="font-serif text-2xl font-extrabold tracking-tight leading-snug">
              ¿Listo para contestar bajo presión?
            </h3>
            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed text-justify font-light font-sans">
              Los oficiales de tránsito fiscalizan con rigurosidad. Compruebe si tiene frescos los conocimientos antes de someterse al simulador real de conducción de 20 preguntas.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <span className="text-sm font-semibold text-amber-400 animate-bounce">⚡</span>
              <span className="text-xs text-gray-100 font-medium">Toque directamente sobre una de las opciones para validar.</span>
            </div>
          </div>

          {/* Interactive Choices Area */}
          <div className="lg:col-span-7 col-span-1 space-y-3">
            <p className="text-xs sm:text-sm font-black text-white leading-normal border-b border-white/10 pb-2 mb-1 text-left">
              {triviaQuestion.interrogante}
            </p>

            <div className="grid grid-cols-1 gap-2.5">
              {triviaQuestion.opciones.map((opc) => {
                const isSelected = selectedTriviaAns === opc.id;
                let bgStyle = "bg-white/10 hover:bg-white/20 border-white/20";
                
                if (showTriviaFeedback) {
                  if (opc.esCorrecta) {
                    bgStyle = "bg-emerald-600/40 border-emerald-400 text-emerald-100";
                  } else if (isSelected) {
                    bgStyle = "bg-rd-red/40 border-rd-red text-red-100";
                  }
                }

                return (
                  <button
                    key={opc.id}
                    onClick={() => handleTriviaSelect(opc.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition duration-150 select-none cursor-pointer outline-none ${bgStyle} font-medium flex items-center justify-between gap-2`}
                  >
                    <span>{opc.texto}</span>
                    {showTriviaFeedback && opc.esCorrecta && (
                      <span className="text-emerald-300 font-bold font-mono">✓ CORRECTO</span>
                    )}
                    {showTriviaFeedback && isSelected && !opc.esCorrecta && (
                      <span className="text-rd-red font-bold font-mono">✗ INCORRECTO</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer feedback card */}
            <AnimatePresence>
              {showTriviaFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 p-3.5 rounded-xl mt-3 text-xs text-justify text-gray-200 leading-relaxed font-light"
                >
                  <strong className="text-amber-400 font-bold block mb-1">Fundamento Teórico:</strong>
                  {triviaQuestion.explicacion}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. INTEGRATIVE LEGAL HUB & CIVIL FAQ CONTAINER (Extravagant Accordion/Tabs Center) */}
      <section className="bg-gray-50 border border-gray-250 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-gray-200 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono font-black text-rd-blue uppercase tracking-widest block">Centro Integrado de Consulta Inteligente</span>
            <h2 className="font-serif text-2xl font-bold text-rd-darkblue">
              Leyes de Tránsito e Inquietudes Ciudadanas
            </h2>
            <p className="text-xs text-gray-500 mt-1 font-sans">
              Artículos completos de la Ley 63-17 y respuestas oficiales del INTRANT organizadas de forma visual y accesible.
            </p>
          </div>
          <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest shrink-0 border border-gray-300 px-3 py-1 rounded-full bg-white select-none">
            Consorcio Educativo
          </span>
        </div>

        {/* Search tool for Laws + FAQs inside home page! */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {(["Todos", "Licencia", "Examen", "Escuelas", "Ley"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFaqCategory(tab)}
                  className={`py-1.5 px-3 uppercase text-[10px] font-black rounded-lg transition-all border outline-none select-none cursor-pointer ${
                    faqCategory === tab
                      ? "bg-rd-blue text-white border-rd-blue font-bold shadow-xs"
                      : "bg-white text-gray-500 border-gray-200 hover:bg-gray-105"
                  }`}
                >
                  {tab === "Todos" && "Ver Todo"}
                  {tab === "Licencia" && "📋 Licencia"}
                  {tab === "Examen" && "📝 Examen"}
                  {tab === "Escuelas" && "🏫 Escuelas"}
                  {tab === "Ley" && "⚖️ Ley 63-17"}
                </button>
              ))}
            </div>

            {/* Live inputs */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Busque por palabra clave (ej. Multa, Alcohol)..."
                className="w-full bg-gray-55 border border-gray-200 rounded-lg py-1.5 pl-3 pr-8 text-xs focus:ring-1 focus:ring-rd-blue font-sans text-gray-800 placeholder-gray-400"
              />
              {faqSearch && (
                <button
                  onClick={() => setFaqSearch("")}
                  className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 transition font-mono text-xs cursor-pointer select-none"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid display outputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          
          {/* Column A: LEYES 63-17 Articles (Unfolded beautifully) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <span className="text-xl">⚖️</span>
              <h3 className="font-serif font-extrabold text-rd-darkblue text-base">Estatutos de la Ley 63-17</h3>
              <span className="text-[10px] font-mono font-bold bg-rd-blue/15 text-rd-blue px-2 py-0.5 rounded-full ml-auto">Regulaciones</span>
            </div>

            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2 scrollbar-thin">
              {ARTICULOS_DATA.filter(art => {
                const matchesCategory = faqCategory === "Todos" || faqCategory === "Ley";
                const matchesSearch = art.numero.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.concepto.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.resumen.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.sanciones.toLowerCase().includes(faqSearch.toLowerCase());
                return matchesCategory && matchesSearch;
              }).map((art) => (
                <div key={art.numero} className="bg-white border border-gray-200 rounded-2xl p-4 space-y-2 hover:border-rd-blue hover:shadow-xs transition">
                  <div className="flex items-center justify-between">
                    <span className="bg-rd-red/10 text-rd-red font-mono font-bold text-xs px-2.5 py-1 rounded-lg">
                      {art.numero}
                    </span>
                    <span className="text-[9px] font-mono text-gray-400 font-bold uppercase tracking-wider">
                      Multabilidad Activa
                    </span>
                  </div>
                  <h4 className="font-serif font-extrabold text-[#1a1a1a] text-sm leading-tight pt-1">
                    {art.concepto}
                  </h4>
                  <p className="text-xs text-gray-650 leading-relaxed text-justify font-sans font-light">
                    {art.resumen}
                  </p>
                  <div className="bg-gray-50 border border-gray-150 rounded-xl p-3 text-[11px] leading-relaxed font-sans mt-2 text-justify">
                    <strong className="text-rd-red font-bold block mb-0.5">Sanción de Ministerio Técnico:</strong>
                    {art.sanciones}
                    <span className="block border-t border-gray-200 mt-2 pt-1 font-light italic text-gray-500">
                      <strong>Prescripción extra:</strong> {art.reglaExtra}
                    </span>
                  </div>
                </div>
              ))}
              {ARTICULOS_DATA.filter(art => {
                const matchesCategory = faqCategory === "Todos" || faqCategory === "Ley";
                const matchesSearch = art.numero.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.concepto.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.resumen.toLowerCase().includes(faqSearch.toLowerCase()) ||
                                      art.sanciones.toLowerCase().includes(faqSearch.toLowerCase());
                return matchesCategory && matchesSearch;
              }).length === 0 && (
                <div className="text-center py-10 bg-white border border-gray-200 rounded-2xl">
                  <p className="text-xs text-gray-400 font-medium">No se hallaron artículos legislativos con la búsqueda activa.</p>
                </div>
              )}
            </div>
          </div>

          {/* Column B: CIVIC FAQs Answers (Unfolded creatively) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <span className="text-xl">📋</span>
              <h3 className="font-serif font-extrabold text-rd-darkblue text-base">Inquietudes del Ciudadano FAQ</h3>
              <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full ml-auto">Respuestas</span>
            </div>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2 scrollbar-thin">
              {filteredFAQs.map((faq) => {
                const isExpanded = expandedFAQId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition"
                  >
                    {/* Collapsible Action Bar */}
                    <button
                      onClick={() => setExpandedFAQId(isExpanded ? null : faq.id)}
                      className="w-full text-left p-4 flex items-center justify-between gap-3 hover:bg-gray-100 transition outline-none cursor-pointer select-none"
                    >
                      <div className="space-y-1 pr-2">
                        <span className="text-[10px] font-mono font-black text-rd-blue uppercase tracking-widest block">
                          FAQ • Sección {faq.categoria}
                        </span>
                        <h4 className="font-serif font-extrabold text-[#1a1a1a] text-xs sm:text-sm leading-snug">
                          {faq.pregunta}
                        </h4>
                      </div>
                      <span className="text-rd-blue font-black shrink-0 text-base">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden bg-gray-50 border-t border-gray-200"
                        >
                          <div className="p-4 text-xs text-gray-700 leading-relaxed text-justify font-sans font-light">
                            {faq.respuesta}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              {filteredFAQs.length === 0 && (
                <div className="text-center py-10 bg-white border border-gray-200 rounded-2xl">
                  <p className="text-xs text-gray-400 font-medium">No se hallaron respuestas a preguntas con la búsqueda activa.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 5. SECCIÓN GENERAL DE UNIDADES DIDÁCTICAS DEL MANUAL */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 pb-3">
          <h2 className="font-serif text-2xl font-bold text-rd-darkblue">
            Unidades Pedagógicas de Estudio
          </h2>
          <p className="text-sm text-gray-500 font-sans mt-0.5">Asimile los capítulos estructurados antes del simulacro presencial o virtual.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Unidad 1 */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition">
            <div className="h-32 bg-gray-100 relative">
              <img
                src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=500&q=80"
                alt="Unidad I"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-serif font-black text-xs tracking-wider uppercase bg-rd-blue/60 px-3 py-1 rounded">Bloque I</span>
              </div>
            </div>
            <div className="p-5 space-y-1.5 flex flex-col justify-between">
              <h4 className="font-serif font-black text-rd-darkblue text-sm">Requisitos e Inducciones</h4>
              <p className="text-xs text-gray-650 leading-relaxed text-justify font-sans font-light">
                Contempla las edades obligatorias de aprendizaje (18 años), certificados oficiales del INTRANT y periodos prudenciales legales.
              </p>
            </div>
          </div>

          {/* Unidad 2 */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition">
            <div className="h-32 bg-gray-100 relative">
              <img
                src="https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=500&q=80"
                alt="Unidad II"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-serif font-black text-xs tracking-wider uppercase bg-rd-blue/60 px-3 py-1 rounded">Bloque II</span>
              </div>
            </div>
            <div className="p-5 space-y-1.5 flex flex-col justify-between">
              <h4 className="font-serif font-black text-rd-darkblue text-sm">Mecánica Básica de Seguridad</h4>
              <p className="text-xs text-gray-650 leading-relaxed text-justify font-sans font-light">
                Análisis de sistemas de frenado, fluidos fundamentales del motor, seguridad activa y pasiva del automóvil de motor liviano.
              </p>
            </div>
          </div>

          {/* Unidad 3 */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition">
            <div className="h-32 bg-gray-100 relative">
              <img
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=500&q=80"
                alt="Unidad III"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-serif font-black text-xs tracking-wider uppercase bg-rd-blue/60 px-3 py-1 rounded">Bloque III</span>
              </div>
            </div>
            <div className="p-5 space-y-1.5 flex flex-col justify-between">
              <h4 className="font-serif font-black text-rd-darkblue text-sm">Maniobras O-S-E en Calzada</h4>
              <p className="text-xs text-gray-650 leading-relaxed text-justify font-sans font-light">
                La técnica Observar, Señalizar y Ejecutar garantizada para rebasamientos con total de resguardo y seguridad.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. BANNER DE EVALUACIÓN DE PRUEBAS */}
      <section className="bg-gradient-to-br from-rd-red to-[#9e0c19] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80"
            alt="Fondo de simulador"
            className="w-full h-full object-cover filter brightness-[0.2]"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Info */}
        <div className="space-y-3 relative z-10 text-left flex-1">
          <span className="text-[10px] font-mono font-black text-white px-2.5 py-1 rounded bg-white/20 uppercase tracking-widest inline-block select-none">
            MÓDULO OFICIAL DE EVALUACIONES
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight">
            ¿Preparado para medir sus conocimientos?
          </h3>
          <p className="text-gray-100 text-xs sm:text-sm font-light text-justify max-w-xl">
            Someterse al simulador de examen idéntico al del INTRANT: 20 reacciones elegidas al azar del banco con 15 minutos totales. No se otorgan pistas tempranas; verás tu desglose de respuestas al enviar.
          </p>
        </div>

        {/* CTA Button */}
        <div className="shrink-0 relative z-10 w-full sm:w-auto text-center">
          <button
            onClick={() => onNavigate("/examen")}
            className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#ce1126] font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition duration-150 cursor-pointer active:scale-95"
          >
            📋 Iniciar Simulador Ahora
          </button>
          <span className="block text-[9px] text-white/70 uppercase font-mono mt-2 tracking-widest">
            20 Preguntas • Aprueba con 14 aciertos
          </span>
        </div>
      </section>

    </div>
  );
}
