import React from "react";

export interface Senal {
  id: number;
  categoria: 'Reglamentarias' | 'Preventivas' | 'Informativas';
  nombre: string;
  explicacion: string;
  renderSvg: (props?: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export const SENALES_DATA: Senal[] = [
  // === REGLAMENTARIAS (6 señales - Círculos con borde rojo, fondo blanco, o formas únicas) ===
  {
    id: 1,
    categoria: "Reglamentarias",
    nombre: "PARE (S-1)",
    explicacion: "Obligación absoluta de detener la marcha por completo en intersecciones. El detenerse parcialmente o desatenderla conlleva sanciones por parte de DIGESETT.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Octágono exterior rojo */}
        <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="oklch(0.48 0.20 25)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Línea interior blanca estilo orla */}
        <polygon points="31,8 69,8 92,31 92,69 69,92 31,92 8,69 8,31" fill="none" stroke="oklch(0.98 0.01 255)" strokeWidth="1.5" />
        {/* Texto PARE */}
        <text x="50" y="58" fill="oklch(0.98 0.01 255)" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="20" textAnchor="middle" letterSpacing="0.5">PARE</text>
      </svg>
    )
  },
  {
    id: 2,
    categoria: "Reglamentarias",
    nombre: "CEDER EL PASO",
    explicacion: "Indica la obligación de dar preferencia de paso a los vehículos que circulan por la vía transversal. No es obligatorio detenerse si la vía está despejada.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Triángulo invertido blanco con borde rojo grueso */}
        <polygon points="50,92 5,14 95,14" fill="oklch(0.98 0.01 255)" stroke="oklch(0.48 0.20 25)" strokeWidth="8" strokeLinejoin="miter" />
        <polygon points="50,78 14,21 86,21" fill="none" stroke="oklch(0.48 0.20 25)" strokeWidth="2" />
        {/* Símbolo central */}
        <text x="50" y="44" fill="oklch(0.48 0.20 25)" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="10" textAnchor="middle">CEDA EL</text>
        <text x="50" y="55" fill="oklch(0.48 0.20 25)" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="10" textAnchor="middle">PASO</text>
      </svg>
    )
  },
  {
    id: 3,
    categoria: "Reglamentarias",
    nombre: "DIRECCIÓN PROHIBIDA",
    explicacion: "Prohíbe la entrada de vehículos a una calle o carril en sentido contrario al establecido. Muy común en zonas de sentido único de circulación urbana.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Círculo rojo bandera */}
        <circle cx="50" cy="50" r="45" fill="oklch(0.48 0.20 25)" stroke="oklch(0.98 0.01 255)" strokeWidth="2" />
        {/* Barra horizontal blanca */}
        <rect x="15" y="42" width="70" height="16" rx="3" fill="oklch(0.98 0.01 255)" />
      </svg>
    )
  },
  {
    id: 4,
    categoria: "Reglamentarias",
    nombre: "NO GIRAR A LA IZQUIERDA",
    explicacion: "Prohibición de realizar giros a la izquierda en la intersección indicada para evitar colisiones cruzadas y mantener la fluidez viales.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Círculo fondo blanco y borde rojo */}
        <circle cx="50" cy="50" r="44" fill="oklch(0.98 0.01 255)" stroke="oklch(0.48 0.20 25)" strokeWidth="8" />
        {/* Flecha doblando a la izquierda en color negro */}
        <path d="M 64 68 L 64 45 C 64 35, 59 32, 50 32 L 36 32 M 44 24 L 32 32 L 44 40" fill="none" stroke="oklch(0.12 0.01 250)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Barra diagonal roja de prohibición de izquierda arriba a derecha abajo */}
        <line x1="18" y1="18" x2="82" y2="82" stroke="oklch(0.48 0.20 25)" strokeWidth="8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 5,
    categoria: "Reglamentarias",
    nombre: "PROHIBIDO ADELANTAR",
    explicacion: "Prohíbe al conductor realizar maniobras de rebase debido a la reducida visibilidad vial, curvas peligrosas de frente o calzadas estrechas.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Círculo fondo blanco y borde rojo */}
        <circle cx="50" cy="50" r="44" fill="oklch(0.98 0.01 255)" stroke="oklch(0.48 0.20 25)" strokeWidth="8" />
        {/* Dos siluetas de carros de espaldas */}
        <g transform="translate(18, 25)">
          {/* Vehículo Izquierdo (Negro - Permitido) */}
          <rect x="5" y="16" width="18" height="26" rx="4" fill="oklch(0.12 0.01 250)" />
          <rect x="7" y="24" width="14" height="10" fill="oklch(0.98 0.01 255)" />
          {/* Alerón y llantas coche izquierdo */}
          <rect x="3" y="12" width="22" height="4" fill="oklch(0.12 0.01 250)" />
          <rect x="2" y="36" width="4" height="6" rx="1" fill="oklch(0.12 0.01 250)" />
          <rect x="22" y="36" width="4" height="6" rx="1" fill="oklch(0.12 0.01 250)" />
        </g>
        <g transform="translate(43, 25)">
          {/* Vehículo Derecho (Rojo - Rebasando) */}
          <rect x="5" y="16" width="18" height="26" rx="4" fill="oklch(0.48 0.20 25)" />
          <rect x="7" y="24" width="14" height="10" fill="oklch(0.98 0.01 255)" />
          {/* Detallitos coche derecho */}
          <rect x="3" y="12" width="22" height="4" fill="oklch(0.48 0.20 25)" />
          <rect x="2" y="36" width="4" height="6" rx="1" fill="oklch(0.48 0.20 25)" />
          <rect x="22" y="36" width="4" height="6" rx="1" fill="oklch(0.48 0.20 25)" />
        </g>
        {/* Diagonal de prohibición */}
        <line x1="18" y1="18" x2="82" y2="82" stroke="oklch(0.48 0.20 25)" strokeWidth="8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 6,
    categoria: "Reglamentarias",
    nombre: "LÍMITE VELOCIDAD 60 km/h",
    explicacion: "Regula la velocidad legal máxima permitida para transitar en ese tramo de vía bajo condiciones ideales. Su violación se penaliza legalmente.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Círculo fondo blanco, borde rojo grueso */}
        <circle cx="50" cy="50" r="44" fill="oklch(0.98 0.01 255)" stroke="oklch(0.48 0.20 25)" strokeWidth="8" />
        {/* Texto 60 */}
        <text x="50" y="53" fill="oklch(0.12 0.01 250)" fontFamily="system-ui, sans-serif" fontWeight="950" fontSize="32" textAnchor="middle">60</text>
        {/* Texto km/h */}
        <text x="50" y="70" fill="oklch(0.34 0.03 250)" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="11" textAnchor="middle">km/h</text>
      </svg>
    )
  },

  // === PREVENTIVAS (6 señales - Rombos amarillos con símbolos negros) ===
  {
    id: 7,
    categoria: "Preventivas",
    nombre: "CURVA PRÓXIMA (DERECHA)",
    explicacion: "Advierte con antelación la proximidad de una curva pronunciada en la dirección señalada. Obliga a reducir velocidad preventivamente.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Rombo amarillo con borde negro */}
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Flecha curvada negra a la derecha dibujada con precisión */}
        <path d="M 42 66 L 42 45 C 42 36, 44 32, 53 32 L 64 32" fill="none" stroke="oklch(0.12 0.01 250)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="61,23 74,32 61,41" fill="oklch(0.12 0.01 250)" />
      </svg>
    )
  },
  {
    id: 8,
    categoria: "Preventivas",
    nombre: "INTERSECCIÓN DE VÍAS (+)",
    explicacion: "Alerta sobre un cruce de dos carreteras o calles adelante. Exige atención plena, de cara a colisiones cruzadas de vehículos desprevenidos.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Rombo amarillo */}
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Cruz de intersección gruesa negra */}
        <line x1="50" y1="28" x2="50" y2="72" stroke="oklch(0.12 0.01 250)" strokeWidth="8" strokeLinecap="square" />
        <line x1="28" y1="50" x2="72" y2="50" stroke="oklch(0.12 0.01 250)" strokeWidth="8" strokeLinecap="square" />
      </svg>
    )
  },
  {
    id: 9,
    categoria: "Preventivas",
    nombre: "CRUCE PEATONAL ADELANTE",
    explicacion: "Señala la cercanía de un paso peatonal demarcado en la calzada pavimentada. Priorice el cruce lento de transeúntes sobre la vía viales.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Pictograma peatón caminando y cebra */}
        <g transform="translate(30, 25)" fill="oklch(0.12 0.01 250)">
          {/* Cabeza */}
          <circle cx="20" cy="8" r="4" />
          {/* Cuerpo y piernas */}
          <path d="M 20 12 L 20 22 L 11 36 M 20 22 L 28 36 M 20 16 L 10 24 M 20 16 L 30 20" stroke="oklch(0.12 0.01 250)" strokeWidth="4" strokeLinecap="round" />
          {/* Cebra (líneas horizontales en el piso) */}
          <line x1="-3" y1="42" x2="43" y2="42" stroke="oklch(0.12 0.01 250)" strokeWidth="3" />
        </g>
      </svg>
    )
  },
  {
    id: 10,
    categoria: "Preventivas",
    nombre: "SEMÁFORO PRÓXIMO",
    explicacion: "Advierte la aproximación a una intersección semaforizada. Muy útil en curvas de carreteras rápidas o descensos de puentes con paradas.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Rombo amarillo */}
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Silueta caja semáforo vertical */}
        <rect x="42" y="32" width="16" height="36" rx="3" fill="oklch(0.12 0.01 250)" />
        {/* Tres luces: Rojo, Amarillo, Verde */}
        <circle cx="50" cy="38" r="4" fill="oklch(0.48 0.20 25)" />
        <circle cx="50" cy="50" r="4" fill="oklch(0.81 0.14 74)" />
        <circle cx="50" cy="62" r="4" fill="oklch(0.55 0.11 144)" />
      </svg>
    )
  },
  {
    id: 11,
    categoria: "Preventivas",
    nombre: "CALZADA DESLIZANTE",
    explicacion: "Avisa sobre tramos de pavimento propensos a derrapes peligrosos ante lluvia, aceites acumulados u hojas sueltas. Reduzca la marcha.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Silueta de auto de espaldas inestable con líneas de curvas debajo */}
        <g transform="translate(30, 26)">
          <rect x="10" y="8" width="20" height="14" rx="3" fill="oklch(0.12 0.01 250)" />
          <circle cx="14" cy="24" r="3" fill="oklch(0.12 0.01 250)" />
          <circle cx="26" cy="24" r="3" fill="oklch(0.12 0.01 250)" />
          {/* Huellas resbaladizas curvas pintadas como sss */}
          <path d="M 14 28 C 8 36, 32 34, 25 42 M 26 28 C 20 36, 44 34, 37 42" fill="none" stroke="oklch(0.12 0.01 250)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    )
  },
  {
    id: 12,
    categoria: "Preventivas",
    nombre: "CRUCE ESCOLAR ADELANTE",
    explicacion: "Alerta la presencia de colegios, centros de estudios de infantes o zonas de juego infantiles. Reduzca velocidad estricta a no más de 20 km/h.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45, 50, 50)" fill="oklch(0.85 0.17 90)" stroke="oklch(0.12 0.01 250)" strokeWidth="4" />
        {/* Pictograma de dos figuras de niños (mayor y menor) corriendo */}
        <g transform="translate(25, 27)" fill="oklch(0.12 0.01 250)">
          {/* Silueta 1 (Escolar alto con maleta) */}
          <circle cx="18" cy="10" r="3.5" />
          <path d="M 18 13.5 L 18 26 L 12 38 M 18 26 L 24 38 M 18 16 L 27 24" stroke="oklch(0.12 0.01 250)" strokeWidth="3" strokeLinecap="round" />
          <rect x="11" y="16" width="5" height="10" rx="1" fill="oklch(0.12 0.01 250)" /> {/* Maletín */}
          
          {/* Silueta 2 (Escolar pequeño de la mano) */}
          <circle cx="34" cy="17" r="2.5" />
          <path d="M 34 19.5 L 34 28 L 30 38 M 34 28 L 38 38 M 34 22 L 26 21" stroke="oklch(0.12 0.01 250)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    )
  },

  // === INFORMATIVAS (6 señales - Rectángulos azules con iconos blancos) ===
  {
    id: 13,
    categoria: "Informativas",
    nombre: "SERVICIO MÉDICO (I-7)",
    explicacion: "Indica la proximidad de un hospital, clínica de salud asistencial o centro de primeros auxilios médicos de urgencia en carretera.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Rectángulo vertical azul con borde superior redondo opcional */}
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.34 0.11 255)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Cuadro central interior blanco */}
        <rect x="25" y="23" width="50" height="54" rx="3" fill="oklch(0.98 0.01 255)" />
        {/* Cruz de salud roja al centro */}
        <rect x="44" y="32" width="12" height="36" fill="oklch(0.48 0.20 25)" />
        <rect x="32" y="44" width="36" height="12" fill="oklch(0.48 0.20 25)" />
      </svg>
    )
  },
  {
    id: 14,
    categoria: "Informativas",
    nombre: "PUESTO COMBUSTIBLE",
    explicacion: "Indica la presencia de una estación de expendio de combustibles (gasolina, gas o diésel) cercana, usualmente detallando su kilometraje.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.34 0.11 255)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Silueta blanca dispensador de combustible (gaspump) */}
        <g transform="translate(32, 25)" fill="oklch(0.98 0.01 255)">
          {/* Cuerpo de la bomba */}
          <rect x="5" y="12" width="22" height="36" rx="2" />
          {/* Panel indicador de costos */}
          <rect x="8" y="16" width="16" height="10" fill="oklch(0.34 0.11 255)" />
          {/* Manguera dispensadora externa */}
          <path d="M 27 22 Q 33 22, 33 34 T 27 42" fill="none" stroke="oklch(0.98 0.01 255)" strokeWidth="3" strokeLinecap="round" />
          <rect x="25" y="40" width="4" height="6" />
        </g>
      </svg>
    )
  },
  {
    id: 15,
    categoria: "Informativas",
    nombre: "ESTACIONAMIENTO (P)",
    explicacion: "Indica un espacio autorizado en la calzada lateral, parqueo público formal o recinto municipal habilitado para aparcar el coche.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.34 0.11 255)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Orla interior blanca */}
        <rect x="20" y="18" width="60" height="64" rx="4" fill="none" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Letra P blanca colosal */}
        <text x="50" y="62" fill="oklch(0.98 0.01 255)" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="42" textAnchor="middle">P</text>
      </svg>
    )
  },
  {
    id: 16,
    categoria: "Informativas",
    nombre: "AEROPUERTO PRÓXIMO",
    explicacion: "Informa sobre la ubicación cercana a aeropuertos o aeródromos nacionales oficiales. Alerte ante ruidos aéreos repentinos.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.34 0.11 255)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Avión blanco en ángulo vertical ascendente */}
        <g transform="translate(50,50) rotate(-45)">
          {/* Alas y fuselaje */}
          <path d="M -5 -30 L 5 -30 L 5 -10 L 35 0 L 35 7 L 5 0 L 5 20 L 15 25 L 15 30 L 0 25 L -15 30 L -15 25 L -5 20 L -5 0 L -35 7 L -35 0 L -5 -10 Z" fill="oklch(0.98 0.01 255)" />
        </g>
      </svg>
    )
  },
  {
    id: 17,
    categoria: "Informativas",
    nombre: "TELÉFONO PÚBLICO / SOS",
    explicacion: "Puestos de comunicación en orillas de autopistas o zonas troncales, útiles para incidentes de avería donde las redes móviles fallen.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.34 0.11 255)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Silueta de auricular clásico de teléfono */}
        <path d="M 32 30 C 32 25, 45 22, 50 22 C 55 22, 68 25, 68 30 C 68 35, 65 37, 60 37 Q 50 37, 40 37 C 35 37, 32 35, 32 30 Z" fill="oklch(0.98 0.01 255)" />
        <path d="M 32 30 L 32 60 C 32 68, 68 68, 68 60 L 68 30" fill="none" stroke="oklch(0.98 0.01 255)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="36" cy="62" r="7" fill="oklch(0.98 0.01 255)" />
        <circle cx="64" cy="62" r="7" fill="oklch(0.98 0.01 255)" />
      </svg>
    )
  },
  {
    id: 18,
    categoria: "Informativas",
    nombre: "PLAYAS / BALNEARIOS (Cultural)",
    explicacion: "Perteneciente al catálogo de destinos de interés ecoturístico dominicano. Señala la proximidad a zonas marítimas o balnearios de ríos.",
    renderSvg: (props) => (
      <svg viewBox="0 0 100 100" className="w-full h-full" {...props}>
        {/* Fondo marrón chocolate característico de turismo */}
        <rect x="12" y="10" width="76" height="80" rx="6" fill="oklch(0.43 0.11 50)" stroke="oklch(0.98 0.01 255)" strokeWidth="3" />
        {/* Palma tropical y olas del mar */}
        <g transform="translate(18, 18)" fill="none" stroke="oklch(0.98 0.01 255)">
          {/* Tronco de palma */}
          <path d="M 40 52 Q 35 32, 24 22" strokeWidth="4" strokeLinecap="round" />
          {/* Hojas de la palma tropical */}
          <path d="M 24 22 Q 12 26, 8 36" strokeWidth="2.5" />
          <path d="M 24 22 Q 13 16, 12 8" strokeWidth="2.5" />
          <path d="M 24 22 Q 26 10, 38 12" strokeWidth="2.5" />
          <path d="M 24 22 Q 34 20, 36 30" strokeWidth="2.5" />
          {/* Olas de agua marinas */}
          <path d="M 5 54 Q 15 50, 25 54 T 45 54 T 65 54" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 5 62 Q 15 58, 25 62 T 45 62 T 65 62" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    )
  }
];
