import React, { useState } from "react";

type ManualBlockType = "requisitos" | "vehiculo" | "tecnicas" | "normas";

interface Capitulo {
  numero: string;
  titulo: string;
  contenido: string;
  indicaciones: string[];
}

interface BloqueManual {
  id: ManualBlockType;
  titulo: string;
  introduccion: string;
  capitulos: Capitulo[];
}

export default function Manual() {
  const [activeBlock, setActiveBlock] = useState<ManualBlockType>("requisitos");

  const BLOQUES: BloqueManual[] = [
    {
      id: "requisitos",
      titulo: "Bloque I: Requisitos para la Conducción de Vehículos Livianos",
      introduccion: "Disposiciones administrativas, legales y procesales para la obtención, portación y vigencia de las acreditaciones de tránsito en la República Dominicana.",
      capitulos: [
        {
          numero: "01",
          titulo: "Disposiciones Generales y Requisitos Previos",
          contenido: "De acuerdo con el Reglamento de Licencias de Conducir y la Ley 63-17 viales, todo ciudadano que aspire a operar un vehículo motorizado en las vías del territorio nacional queda obligado a estar en posesión de su licencia habilitante correspondiente. Para la categoría 02 (vehículos livianos de motor particulares), se requiere cumplir con una serie de requisitos y exámenes de aptitud teórica y práctica coordinados formalmente por el INTRANT.",
          indicaciones: [
            "Tener una edad mínima reglamentaria de dieciocho (18) años cumplidos.",
            "Estar en pleno goce de sus facultades civiles, no hallándose privado por decisión judicial del derecho a conducir.",
            "Reunir las aptitudes psicofísicas correspondientes, certificadas por un centro de salud u oftalmológico homologado o médico autorizado.",
            "Presentar la Certificación oficial de no antecedentes penales expedida por la Procuraduría General de la República."
          ]
        },
        {
          numero: "02",
          titulo: "El Permiso de Aprendizaje y sus Fases",
          contenido: "Antes de optar por la licencia definitiva, el aspirante debe obtener el Permiso de Aprendizaje. Este documento provisional autoriza de manera estricta el entrenamiento práctico en vías públicas bajo directrices de seguridad. Exige la aprobación previa del examen teórico del INTRANT sobre normas comunes e infracciones.",
          indicaciones: [
            "La edad mínima requerida para solicitar el Permiso de Aprendizaje es de dieciséis (16) años cumplidos.",
            "El Permiso de Aprendizaje tiene una vigencia legal improrrogable de seis (6) meses a partir de su expedición.",
            "Si transcurrido un (1) año el titular del permiso no ha obtenido la licencia definitiva, deberá tomar nuevamente el examen teórico presencial.",
            "La formación práctica en la vía exige estar flanqueado por un conductor adulto con licencia definitiva vigente."
          ]
        },
        {
          numero: "03",
          titulo: "Ámbito de la Categoría 02 y Vigencia",
          contenido: "La obtención de la Licencia de Conducir Categoría 02 faculta reglamentariamente al titular para conducir automóviles de motor y cuadriciclos de naturaleza liviana, con transmisión mecánica o automática. Su vigencia se encuentra regulada por intervalos temporales fijos controlados según la edad del conductor de cara a resguardar la seguridad automotriz general.",
          indicaciones: [
            "Autoriza a operar vehículos con una Masa Máxima Autorizada (MMA) no superior a los 3,500 kilogramos.",
            "El vehículo liviano debe estar diseñado para el transporte de menos de nueve (9) pasajeros, incluyendo al conductor.",
            "Permite acoplar un remolque liviano con una MMA que sea inferior a 750 kilogramos (MMA total acoplada menor a 4,250 kg).",
            "El período de vigencia normal de la licencia Categoría 02 es de cuatro (4) años hasta que el titular cumpla sesenta y cinco (65) años de edad; a partir de dicho hito, la vigencia es de dos (2) años."
          ]
        }
      ]
    },
    {
      id: "vehiculo",
      titulo: "Bloque II: El Vehículo Liviano y sus Sistemas de Seguridad",
      introduccion: "Identificación de las estructuras fundamentales, motorización, mantenimiento preventivo de seguridad y la diferenciación teórica de sistemas activos y pasivos.",
      capitulos: [
        {
          numero: "04",
          titulo: "Estructuras Fundamentales del Motor y Mantenimiento",
          contenido: "El conductor liviano debe conocer el funcionamiento básico de su motor para diagnosticar fallas de riesgo. El motor de explosión (gasolina) y el de combustión (diésel) exigen revisiones meticulosas sobre fluidos y refrigerantes de cara a disipar el calor y evitar el sobrecalentamiento calórico destructivo.",
          indicaciones: [
            "Revisar el filtro de aire periódicamente, ya que se ensucia con mayor celeridad en verano que en invierno.",
            "Sustituir el filtro de combustible según los intervalos que indique el manual del fabricante para evitar atascar inyectores.",
            "Mantener el vaso de expansión del líquido refrigerante entre las marcas de máximo y mínimo, realizando la medida con el motor frío.",
            "Comprobar el nivel del aceite de motor con la varilla medidora en el cárter, siempre con el motor completamente parado y frío."
          ]
        },
        {
          numero: "05",
          titulo: "Transmisión, Frenado, Dirección y Labrado",
          contenido: "Los sistemas de tracción y el equipo de fricción detienen y dirigen la inercia del vehículo. Al pisar el pedal de freno, se desplaza el fluido hidráulico que empuja las pastillas contra los discos. Las ruedas constituyen la única unión del chasis con la vía, requiriendo un control de presión preciso y un labrado profundo para drenar agua e impedir deslizamientos peligrosos.",
          indicaciones: [
            "La presión de las ruedas o gomas debe verificarse obligatoriamente empleando un manómetro en frío por lo menos una o dos veces al mes.",
            "El Sistema Antibloqueo de Frenos (ABS) evita electrónicamente que las ruedas se bloqueen en frenadas brutales, asegurando gobernabilidad.",
            "La profundidad del dibujo o labrado del neumático debe supervisarse; circular con neumáticos desgastados anula el agarre.",
            "El sistema de suspensión mantiene la carrocería estable y absorbe las irregularidades terrestres para amortiguar el habitáculo."
          ]
        },
        {
          numero: "06",
          titulo: "Seguridad Activa en contraposición a Seguridad Pasiva",
          contenido: "Las directivas oficiales clasifican los sistemas de protección física en dos áreas fundamentales. La Seguridad Activa engloba todo lo que previene de forma directa la ocurrencia de una colisión, mientras que la Seguridad Pasiva aminora o frena los traumas y daños cinéticos en el conductor y ocupantes una vez producido el impacto inevitable.",
          indicaciones: [
            "Sistemas Activos de protección: ruedas, frenos, suspensión, dirección asistida, luces, y los controles de estabilidad (ESP).",
            "Sistemas Pasivos de amortiguación: chasis y carrocería de deformación progresiva programada, y las bolsas de aire o airbags.",
            "El cinturón de seguridad reduce de forma drástica un 45% a 50% de las muertes en plazas delanteras, y de 25% a 75% en asientos traseros.",
            "Los niños menores de seis (6) años deben viajar estrictamente en sillitas especiales infantiles; de 6 a 12 años, deben usar elevadores."
          ]
        }
      ]
    },
    {
      id: "tecnicas",
      titulo: "Bloque III: Técnicas de Conducción y Maniobras Seguras",
      introduccion: "Técnicas avanzadas de manejo preventivo, trazado de trayectorias, distancias de seguimiento y el método estandarizado para ejecutar maniobras.",
      capitulos: [
        {
          numero: "07",
          titulo: "Postura de Manejo, Control de Curvas y Derrapes",
          contenido: "Una posición correcta al volante es el cimiento de los reflejos dinámicos. El conductor debe ajustar el asiento para que sus piernas queden flexionadas levemente al pisar pedales a fondo, y colocar las manos en la postura de reloj de diez y diez o nueve y cuarto. Para incursionar en curvas, es imperativo desacelerar con anticipación para mantener la trayectoria uniforme.",
          indicaciones: [
            "Para trazar una curva, reduzca la velocidad antes del giro; ingrese por el exterior de la vía, aproxímese al vértice y acelere al salir.",
            "Ante un caso de aquaplaning en un charco acumulado, coger el volante con firmeza, dejar de acelerar y jamás pisar el freno de pie.",
            "En caso de derrape en el eje trasero, gire el volante suavemente hacia el mismo lado que derrapa la cola trasera sin acelerar.",
            "El reposacabezas debe estar perfectamente nivelado para impedir que el vaivén del impacto produzca el latigazo cervical."
          ]
        },
        {
          numero: "08",
          titulo: "El Método O-S-E y las Maniobras en Vías",
          contenido: "Cualquier maniobra voluntaria de cambio de posición en la calzada puede suscitar un percance si no se realiza bajo un método uniforme. El manual oficial INTRANT prescribe el acatamiento riguroso de tres fases consecutivas recogidas bajo el principio fundamental de Observar, Señalizar y Ejecutar.",
          indicaciones: [
            "Observar: Constatar la viabilidad directa visualizando por los cristales y retrovisores para mitigar la presencia de ángulos muertos.",
            "Señalizar: Indicar la intención de giro activando las luces direccionales intermitentes correspondientes con suficiente anticipación.",
            "Ejecutar: Realizar la maniobra de traslado o giro sin entorpecer ni vulnerar el derecho de paso de otros usuarios en calzadas.",
            "Queda prohibido retroceder o circular marcha atrás en todas las vías, salvo excepciones estrictas como maniobra de estacionamiento."
          ]
        },
        {
          numero: "09",
          titulo: "Manejo Preventivo y Conducción Eficiente",
          contenido: "La conducción preventiva se asienta sobre tres ejes fundamentales de previsión para atajar la imprudencia ajena: la observación regular, la anticipación oportuna y el dominio absoluto del espacio perimetral del vehículo. Por su parte, la conducción eficiente promueve un menor desgaste de componentes mecánicos.",
          indicaciones: [
            "Mantener una distancia mínima de seguridad de dos (2) segundos en zonas urbanas y tres (3) segundos completos en carreteras interurbanas.",
            "Sujetar la distancia de seguridad extendiendo la separación bajo condiciones climatológicas adversas como lluvias copiosas o neblinas.",
            "El manejo eficiente reduce de manera tangible el consumo de carburantes, los costes de reparaciones y las emisiones nocivas.",
            "Para eliminar los ángulos muertos o puntos ciegos, realice un movimiento rápido de hombros de reojo al cambiar de carril."
          ]
        }
      ]
    },
    {
      id: "normas",
      titulo: "Bloque IV: Reglas de Conducción y Normas de Tránsito",
      introduccion: "Ordenanzas expresas de circulación nacionales, tasas cuantificables de alcohol y límites máximos de velocidad dictaminados por la Ley 63-17.",
      capitulos: [
        {
          numero: "10",
          titulo: "Reglamentación de Alcohol y Sanciones por Ley",
          contenido: "La Ley 63-17 de Movilidad, Transporte Terrestre, Tránsito y Seguridad Vial sanciona de forma rigurosa la presencia e ingestión de alcohol al conducir. Los límites máximos tolerables son absolutos, variando y bajando a cero estricto en ciertas categorías para precautelar las lives humanas.",
          indicaciones: [
            "Conductor convencional u ordinario (vehículo liviano): Tasa máxima de 0.5 gr/l en sangre (0.25 mg/l en aire espirado).",
            "Sanciones por dar positivo en alcohol: De cinco (5) a diez (10) salarios mínimos gubernamentales y suspensión inmediata.",
            "Los conductores que transiten con un Permiso de Aprendizaje tienen Tasa CERO obligatoria de alcohol en aire y sangre.",
            "Tasa cero obligatoria aplicable formalmente a choferes de carga pesada, autobuses colectivos y transportistas de escolares."
          ]
        },
        {
          numero: "11",
          titulo: "Límites Máximos de Velocidad por Jerarquía",
          contenido: "El exceso de inercia imposibilita la respuesta física de frenado ante un imprevisto en la rodadura. La normativa nacional demarca límites máximos uniformes de velocidad que deben respetarse escrupulosamente en función de la naturaleza u orden de la calzada pública.",
          indicaciones: [
            "Zona urbana de tipo residencial y calles interiores: Límite estricto de 30 km/h.",
            "Zona de avenidas urbanas principales de múltiples carriles: Límite estricto de 60 km/h.",
            "Zona rural y carreteras secundarias interurbanas: Límite estricto de 60 km/h.",
            "Carreteras nacionales troncales, autopistas principales y autovías rápidas: Límite estricto de 120 km/h.",
            "Túneles cerrados, viaductos elevados e interconexiones de pasos a desnivel: Límite estricto de 60 km/h.",
            "Zonas escolares próximas a centros, colegios, iglesias y cementerios de flujo peatonal: Límite estricto de 20 km/h."
          ]
        },
        {
          numero: "12",
          titulo: "Disposiciones de Peajes y Obligatoriedad",
          contenido: "Las casetas de recaudación de peajes distribuidas a lo largo de las autopistas nacionales exigen detenciones programadas para el ordenamiento de flujos de tránsito y resguardo de la seguridad pública. Se regulan límites específicos de aproximación.",
          indicaciones: [
            "Velocidad de aproximación en carriles de peaje sentido cobro o pago manual: Máximo de 10 km/h.",
            "Velocidad de cruce libre en carriles automatizados o de peaje de sentido no pago: Máximo de 40 km/h.",
            "Es de carácter obligatorio viajar portando físicamente el marbete de placa DGII adherido al parabrisas del auto.",
            "La matrícula del vehículo habilitado debe reposar en forma de copia certificada o física dentro del habitáculo."
          ]
        }
      ]
    }
  ];

  const currentBlockData = BLOQUES.find((b) => b.id === activeBlock);

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Manual Oficial de Educación y Seguridad Vial
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          Compendio pedagógico unificado y transcrito con base fidedigna en las disposiciones viales del INTRANT de la República Dominicana.
        </p>
      </div>

      {/* Sub-navegación horizontal con estilo de portal estatal (subrayado azul institucional sin ningún emoji) */}
      <div className="border-b border-gray-200">
        <nav className="flex flex-wrap gap-2 -mb-px" aria-label="Manual Sections">
          {(["requisitos", "vehiculo", "tecnicas", "normas"] as ManualBlockType[]).map((sectionId) => {
            const isActive = activeBlock === sectionId;
            return (
              <button
                key={sectionId}
                id={`manual-tab-${sectionId}`}
                onClick={() => setActiveBlock(sectionId)}
                className={`py-3 px-4 font-serif text-xs font-bold uppercase tracking-wider transition-all duration-200 border-b-2 hover:text-rd-blue text-left select-none cursor-pointer outline-none ${
                  isActive
                    ? "border-rd-blue text-rd-blue bg-rd-blue/5 rounded-t-lg"
                    : "border-transparent text-gray-500 hover:border-gray-300"
                }`}
              >
                {sectionId === "requisitos" && "Requisitos Legales"}
                {sectionId === "vehiculo" && "El Vehículo"}
                {sectionId === "tecnicas" && "Técnicas de Conducción"}
                {sectionId === "normas" && "Reglas y Normas de Tránsito"}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Cuerpo editorial principal */}
      {currentBlockData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Izquierda: Introducción y Capítulos Editoriales */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <h3 className="font-serif text-base font-bold text-rd-darkblue mb-2">Introducción de la Sección</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light text-justify">
                {currentBlockData.introduccion}
              </p>
            </div>

            <div className="space-y-12">
              {currentBlockData.capitulos.map((cap) => (
                <div key={cap.numero} className="space-y-4 border-b border-gray-100 pb-8 last:border-b-0 last:pb-0">
                  <div className="flex items-start space-x-4">
                    <span className="font-mono text-2xl font-extrabold text-rd-blue bg-rd-blue/10 px-3 py-1 rounded-lg">
                      {cap.numero}
                    </span>
                    <div className="space-y-2 pt-1 flex-1">
                      <h3 className="font-serif text-lg font-bold text-rd-darkblue">
                        Capítulo {parseInt(cap.numero)}: {cap.titulo}
                      </h3>
                      <p className="text-gray-700 text-xs leading-relaxed text-justify font-sans font-light">
                        {cap.contenido}
                      </p>
                    </div>
                  </div>

                  {/* Bullet tips / Directivas de examen o sanciones */}
                  <div className="ml-0 sm:ml-16 bg-white border border-gray-150 rounded-lg p-5 space-y-3">
                    <h4 className="text-[10px] font-mono font-bold text-rd-blue uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rd-blue"></span>
                      Directrices de Evaluación e Infracciones del Manual
                    </h4>
                    <ul className="space-y-2">
                      {cap.indicaciones.map((ind, idx) => (
                        <li key={idx} className="text-xs text-gray-500 flex items-start gap-2 leading-relaxed font-sans">
                          <span className="text-rd-red font-bold select-none">•</span>
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Columna Derecha: Panel Lateral Explicativo / Institucional */}
          <div className="space-y-6">
            {/* Tarjeta de Resumen */}
            <div className="bg-rd-darkblue text-white rounded-xl p-6 border border-rd-blue/30 space-y-4 shadow-xs">
              <div className="border-b border-white/10 pb-2">
                <span className="text-[9px] font-mono font-semibold text-rd-red uppercase tracking-widest block">Consejo de Dirección</span>
                <h4 className="font-serif text-base font-bold">Infracciones y Puntos correspondientes</h4>
              </div>
              <p className="text-xs text-white/85 leading-relaxed font-light text-justify">
                Recuerde que el INTRANT aplica un sistema digitalizado de reducción de puntos asociados a su licencia. Acumular faltas suspenderá temporalmente su capacidad jurídica para transitar.
              </p>
              <div className="bg-white/10 rounded p-3 text-[11px] border border-white/15">
                <p className="font-mono text-white/95 leading-normal">
                  <strong>Nota Legal:</strong> La Ley 63-17 contempla multas gubernamentales oficiales proporcionales al salario mínimo del sector público dominicano.
                </p>
              </div>
            </div>

            {/* Tarjeta Informativa de Emergencias */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h4 className="font-serif text-base font-bold text-rd-darkblue border-b border-gray-100 pb-2">Asistencia Vial del MOPC</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-light text-justify">
                Si sufre un fallo mecánico, neumático pinchado o percance vial en cualquier autopista nacional troncal de la República Dominicana, comuníquese de inmediato con la COMIPOL.
              </p>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-150">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-gray-400 block uppercase">Número Directo Nacional COMIPOL</span>
                  <a href="tel:8296881000" className="text-xs font-extrabold text-rd-darkblue hover:underline tracking-wider font-mono">829-688-1000</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
