export interface Pregunta {
  id: number;
  categoria: 'Requisitos' | 'Vehículo' | 'Técnicas' | 'Normas' | 'Señales';
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number;
  explicacion: string;
}

export const PREGUNTAS_BANCO: Pregunta[] = [
  // === REQUISITOS (9 preguntas) ===
  {
    id: 1,
    categoria: "Requisitos",
    pregunta: "¿Cuál es la edad mínima legal en la República Dominicana para solicitar una licencia de conducir oficial de Categoría 02 (Vehículos Livianos)?",
    opciones: ["16 años de edad", "18 años de edad", "21 años de edad", "17 años de edad, con autorización familiar"],
    respuestaCorrecta: 1,
    explicacion: "Según la Ley 63-17 y regulaciones directas del INTRANT, la edad mínima indispensable para tramitar la licencia de vehículos de motor livianos es de 18 años cumplidos."
  },
  {
    id: 2,
    categoria: "Requisitos",
    pregunta: "¿Qué documento inicial obligatorio se obtiene tras aprobar el examen teórico y que faculta para realizar prácticas de manejo físicas?",
    opciones: ["Certificado de Aptitud Psicológica", "Carnet de Aprendizaje", "Matrícula Temporal", "Licencia de Práctica Restringida"],
    respuestaCorrecta: 1,
    explicacion: "El Carnet de Aprendizaje es el único documento legal emitido por el INTRANT que te califica y faculta para transitar con fines de instrucción en las vías públicas."
  },
  {
    id: 3,
    categoria: "Requisitos",
    pregunta: "¿Qué vigencia temporal estándar tiene el carnet de aprendizaje dominicano de acuerdo con la institución rectora?",
    opciones: ["Tres (3) meses improrrogables", "Seis (6) meses", "Un (1) año calendario", "Es permanente hasta aprobar el práctico"],
    respuestaCorrecta: 1,
    explicacion: "El carnet de aprendizaje tiene una validez de seis (6) meses. Al caducar, de no haberse realizado el práctico, exige una renovación de impuestos."
  },
  {
    id: 4,
    categoria: "Requisitos",
    pregunta: "Durante las prácticas prácticas con Carnet de Aprendizaje activo, ¿con quién debe ir acompañado el titular obligatoriamente en el vehículo?",
    opciones: ["Con cualquier persona que sepa conducir", "Con un conductor que posea licencia de conducir vigente correspondiente a la categoría", "No requiere acompañante si transita de día", "Con un familiar directo titular de cédula"],
    respuestaCorrecta: 1,
    explicacion: "Por mandato de seguridad, el aprendiz debe estar acompañado de un conductor calificado (que tenga licencia definitiva categoría 02 o superior)."
  },
  {
    id: 5,
    categoria: "Requisitos",
    pregunta: "Si el postulante reprueba el examen de manejo práctico formal del INTRANT, ¿cuántos días mínimos de espera oficiales debe respetar para la nueva cita?",
    opciones: ["Cinco (5) días hábiles", "Quince (15) días laborables", "Treinta (30) días corridos", "Puede repetirlo al día siguiente"],
    respuestaCorrecta: 1,
    explicacion: "Se establece una ventana mínima de quince (15) días laborables tras una reprobación práctica para promover mayor tiempo de práctica y pulido de técnicas viales."
  },
  {
    id: 6,
    categoria: "Requisitos",
    pregunta: "¿Cuál de estos análisis médicos generales ya no es necesario llevar físicamente impreso porque se realiza directamente digitalizado en el INTRANT?",
    opciones: ["Tipificación de tipo de sangre", "Prueba de agudeza visual y examen de compatibilidades", "Prueba psicológica de reaccionabilidad", "Radiografía de tórax"],
    respuestaCorrecta: 1,
    explicacion: "Tanto la evaluación visual básica como la médica básica de compatibilidad de salud se realizan en los módulos internos de licencias de conducir."
  },
  {
    id: 7,
    categoria: "Requisitos",
    pregunta: "¿Qué organismo estatal central de RD tiene encomendada la rectoría, planificación y fiscalización de la movilidad terrestre total y licencias?",
    opciones: ["DIGESETT", "INTRANT", "MOPC (Obras Públicas)", "DGII"],
    respuestaCorrecta: 1,
    explicacion: "El Instituto Nacional de Tránsito y Transporte Terrestre (INTRANT) es el órgano rector. La DIGESETT ejerce la fiscalización en las calles (policía de tránsito)."
  },
  {
    id: 8,
    categoria: "Requisitos",
    pregunta: "¿Es la falta de seguro de responsabilidad civil vigente una causal legal para que las autoridades retengan su habilitación para transitar?",
    opciones: ["No, el seguro es opcional en RD", "Sí, portar el seguro de ley vencido es una infracción que autoriza retenciones viales bajo la Ley 63-17", "Solo para vehículos de transporte público", "Solo si causa un choque"],
    respuestaCorrecta: 1,
    explicacion: "La Ley 63-17 exige pólizas activas de responsabilidad civil. Su ausencia compromete el patrimonio de las partes y amerita la retención preventiva y multas."
  },
  {
    id: 9,
    categoria: "Requisitos",
    pregunta: "¿Cuál de los siguientes documentos oficiales acredita formalmente la identidad ciudadana obligatoria para tomar la capacitación teórica dominicana?",
    opciones: ["Carnet del seguro médico nacional", "Cédula de Identidad y Electoral física vigente", "Licencia de conducir internacional", "Contrato de servicios públicos"],
    respuestaCorrecta: 1,
    explicacion: "La Cédula de Identidad y Electoral es el documento base imprescindible para toda transacción civil, incluida la obtención del carnet de aprendizaje."
  },

  // === VEHÍCULO (9 preguntas) ===
  {
    id: 10,
    categoria: "Vehículo",
    pregunta: "¿Qué documento legal emitido por la DGII certifica los datos de propiedad y características de chasis de su vehículo liviano?",
    opciones: ["El marbete físico de placa", "La Matrícula Oficial del Vehículo", "El contrato de financiamiento automotriz", "La revista técnica vehicular"],
    respuestaCorrecta: 1,
    explicacion: "La Matrícula es el título oficial indiscutible que prueba quién es dueño del automóvil y especifica formalmente los códigos identificadores del chasis."
  },
  {
    id: 11,
    categoria: "Vehículo",
    pregunta: "¿Cómo se llama el impuesto anual unificado de circulación vehicular dominicano que obliga al uso de una calcomanía adhesiva en el cristal parabrisas?",
    opciones: ["Revista de seguridad vial", "Marbete", "Pase rápido estatal", "Peaje sombra"],
    respuestaCorrecta: 1,
    explicacion: "El 'Marbete' es el impuesto recaudado de forma anual por la DGII que acredita el derecho a la circulación de las unidades rodantes por el territorio nacional."
  },
  {
    id: 12,
    categoria: "Vehículo",
    pregunta: "¿De cuánto es el nivel de labrado recomendado mínimo en las bandas de rodadura de los neumáticos para evitar derrapes y pérdida de control sobre pavimento húmedo?",
    opciones: ["Cero punto cinco (0.5) milímetros", "Uno punto seis (1.6) milímetros", "Tres (3.0) milímetros", "No hay un mínimo legal"],
    respuestaCorrecta: 1,
    explicacion: "1.6 milímetros es el límite seguro de rozamiento e hidroevacuación. Con menos profundidad se corre el riesgo inmediato de aquaplaning bajo chubascos."
  },
  {
    id: 13,
    categoria: "Vehículo",
    pregunta: "Si al rodar por autopistas capta que el pedal de freno vibra en exceso o se hunde de manera esponjosa, ¿cuál es el potencial fallo?",
    opciones: ["Es normal en climas caribeños calurosos", "Aire en las líneas hidráulicas o desgaste absoluto de las pastillas e inminencia de discos deformados", "Sobrepresión neumática involuntaria", "Incompatibilidad de la gasolina utilizada"],
    respuestaCorrecta: 1,
    explicacion: "Un pedal esponjoso indica fluido hirviendo, aire en la línea o desgaste en los componentes de fricción. Requiere ingreso inmediato a taller."
  },
  {
    id: 14,
    categoria: "Vehículo",
    pregunta: "¿Qué función ejerce el sensor del testigo de batería roja luminoso en el tablero de instrumentos central del conductor?",
    opciones: ["Señala que la batería se está cargando a máxima velocidad", "Señala un fallo general del alternador o sistema de carga eléctrica que impide reponer la energía consumida", "Advierte sobre bujías quemadas", "Nos indica que debemos apagar el acondicionador de aire"],
    respuestaCorrecta: 1,
    explicacion: "Ese testigo significa que el auto funciona exclusivamente de la energía residual de la batería y que el alternador ha dejado de generar carga. El motor se apagará en breve."
  },
  {
    id: 15,
    categoria: "Vehículo",
    pregunta: "¿Cada cuánto tiempo o distancia debe verificar el nivel de varilla de aceite lubricante en el motor de su vehículo?",
    opciones: ["Solo en cada renovación de marbete anual", "Al menos una vez al mes o de camino a viajes interprovinciales por carretera", "Cada 50,000 kilómetros", "Cuando el capó emita ruidos mecánicos de metal chocar"],
    respuestaCorrecta: 1,
    explicacion: "Se debe revisar preventivamente al menos al mes o antes de viajes, cerciorándose de que el nivel esté entre los límites 'Min' y 'Max' marcados en la varilla."
  },
  {
    id: 16,
    categoria: "Vehículo",
    pregunta: "¿Qué tipo de luces del faro delantero están terminantemente prohibidas de instalar con carácter genérico por encandilar de modo temerario al tránsito opuesto?",
    opciones: ["Luces halógenas estándar amarillas", "Luces LED o Xenón de alta potencia genéricas o barras de luces tipo 'Leds' sin difusor legal", "Luces antiniebla bajas corporales", "Luces de ráfaga intermitentes estándar"],
    respuestaCorrecta: 1,
    explicacion: "La Ley 63-17 ilegaliza barras led no homologadas instaladas en parachoques o techos y bombillas xenón descalibradas porque producen deslumbramientos fatales en curvas."
  },
  {
    id: 17,
    categoria: "Vehículo",
    pregunta: "En vehículos tradicionales de cambios manuales o automáticos con tracción delantera, ¿dónde sufren mayor degradación de labrado los neumáticos?",
    opciones: ["En el eje trasero porque apoya la inercia", "En el eje delantero porque maneja tracción, dirección y peso de frenado", "Se desgastan exactamente iguales", "Solo se gastan del lateral derecho"],
    respuestaCorrecta: 1,
    explicacion: "Los neumáticos delanteros reciben la sobrecarga del torque del motor, el 70% del frenado y el rozamiento direccional. Se recomienda rotar los neumáticos periódicamente."
  },
  {
    id: 18,
    categoria: "Vehículo",
    pregunta: "¿Cuál es el principal uso e importancia del líquido refrigerante (antifreeze) en la República Dominicana dada su condición climática?",
    opciones: ["Sirve para evitar que se congele el motor", "Mantiene estable la temperatura del motor absorbiendo exceso de calor e impidiendo la oxidación de las galerías metálicas", "Ayuda a lubricar las pastillas de frenado delantero", "Suaviza los cambios de la transmisión hidráulica"],
    respuestaCorrecta: 1,
    explicacion: "El refrigerante evita la corrosión, el óxido interno y mantiene la temperatura de trabajo idónea del propulsor impidiendo calentamientos catastróficos."
  },

  // === TÉCNICAS DE CONDUCCIÓN (9 preguntas) ===
  {
    id: 19,
    categoria: "Técnicas",
    pregunta: "¿Cómo se define formalmente la Conducción Defensiva de acuerdo con manuales de educación vial?",
    opciones: ["Conducir despacio entorpeciendo el flujo de carriles rápidos", "Evitar salir de casa ante reportes meteorológicos", "Manejar atentos, anticipando posibles acciones imprudentes de otros y de condiciones adversas del camino", "Proteger el vehículo manteniéndolo siempre en el carril izquierdo de alta velocidad"],
    respuestaCorrecta: 2,
    explicacion: "Manejar defensivamente es anticipar el error de los demás. Evita accidentes asumiendo que un conductor puede saltase un alto o cambiar de carril de improviso."
  },
  {
    id: 20,
    categoria: "Técnicas",
    pregunta: "¿Qué significa aplicar la regla temporal de distancia de los '3 Segundos'?",
    opciones: ["Llegar en 3 segundos a los cruces para ganarle al cambio de señal", "La distancia mínima temporal respecto al auto de enfrente medida al pasar por un objeto estático de referencia", "Tardar 3 segundos en activar la bocina después de un semáforo verde", "Ajustar los tres espejos del auto en ese margen de tiempo"],
    respuestaCorrecta: 1,
    explicacion: "Sirve para evitar colisiones traseras. Permite contar tres segundos desde que el auto delantero cruza un poste hasta que pasas tú por dicho objeto."
  },
  {
    id: 21,
    categoria: "Técnicas",
    pregunta: "¿Cuál es el método adecuado para eliminar los ángulos conocidos comercialmente como los 'Puntos Ciegos' instrumentales de los espejos?",
    opciones: ["Subir el volumen del espejo cóncavo", "Girar la cabeza de forma rápida lateralmente hacia el hombro de la dirección deseada antes de proceder con el cambio de carril", "Utilizar las luces intermitentes continuamente", "Patinar las gomas brevemente"],
    respuestaCorrecta: 1,
    explicacion: "Un breve vistazo de reojo por el hombro desvela si tienes una motocicleta paralela a la puerta trasera que los espejos tradicionales no logran proyectar."
  },
  {
    id: 22,
    categoria: "Técnicas",
    pregunta: "Al presenciar lluvia copiosa repentina en autopista que crea charcos acumulados graves, ¿qué técnica debe aplicar de inmediato?",
    opciones: ["Acelerar a fondo para salir rápido del agua", "Reducir velocidad progresivamente sin dar frenazos violentos y aumentar la separación vehicular", "Encender los focos altos y mantener la velocidad", "Pisar el embrague y tirar ráfagas de bocina"],
    respuestaCorrecta: 1,
    explicacion: "El agua disminuye la fricción. Disminuir la velocidad de crucero mitiga pérdidas de adherencia y previene que el coche flote encima del agua descontrolado."
  },
  {
    id: 23,
    categoria: "Técnicas",
    pregunta: "¿Para qué sirve exactamente el sistema electrónico de asistencia de frenado ABS en frenadas de pánico o extremas?",
    opciones: ["Duplica la velocidad final del frenado", "Evita que las ruedas se bloqueen por completo, permitiendo al conductor continuar maniobrando la dirección del volante durante la desaceleración", "Detiene el auto de manera instantánea en 2 metros", "Apaga el motor de forma autónoma para evitar incendios"],
    respuestaCorrecta: 1,
    explicacion: "El ABS dosifica la presión del frenado de forma imperceptible evitando el bloqueo total de la rueda. Esto permite girar el volante y esquivar el obstáculo mientras frenas."
  },
  {
    id: 24,
    categoria: "Técnicas",
    pregunta: "Si conduce de noche en una carretera rural sin iluminación y vislumbra de frente luces altas que le ciegan parcialmente de frente, ¿dónde debe posar su enfoque de visión?",
    opciones: ["Directamente enfrente hacia el centro de los faros contrarios", "Enfocar el borde de acotamiento derecho y su línea blanca reflectora para guiarse sin quedar encandilado", "Mirar al techo o retrovisor", "Cerrar los ojos un segundo completo"],
    respuestaCorrecta: 1,
    explicacion: "La banda reflectiva derecha te provee de guía espacial. Conducir mirando a esa línea evita que la luz frontal de frente sature la retina de tus ojos."
  },
  {
    id: 25,
    categoria: "Técnicas",
    pregunta: "En una situación de frenada de gravedad donde el pedal de freno convencional falla totalmente en el pie, ¿cómo debe actuar para detener el auto de manera controlada?",
    opciones: ["Accionar violentamente y sostener el freno de mano trabado a fondo", "Reducir marchas progresivamente (freno de motor) y frotar las ruedas contra bordillos o aplicar el freno de mano gradualmente sin trabar ruedas", "Arrojarse del auto en marcha", "Apagar inmediatamente la llave de encendido trabando el volante"],
    respuestaCorrecta: 1,
    explicacion: "Reducir marchas va quitando velocidad gradualmente. El freno de mano se aplica de forma paulatina para que los neumáticos traseros no arrastren perdiendo dirección."
  },
  {
    id: 26,
    categoria: "Técnicas",
    pregunta: "Usted ingresa conduciendo en una curva pronunciada bastante estrecha, ¿cuál es la mejor dosificación cinética de aceleración?",
    opciones: ["Frenar bruscamente en el punto central de inflexión de la curva", "Desacelerar antes de entrar en la curva y retomar una aceleración suave y progresiva una vez dentro para ganar estabilidad centrífuga", "Entrar a máxima velocidad y pisar embrague", "Colocar el auto en Neutro antes del giro"],
    respuestaCorrecta: 1,
    explicacion: "Frenar fuertemente sobre la curva desplaza el peso desbalanceando el vehículo, propiciando derrapes graves. Desacelerar 'antes' de girar mantiene el agarre óptimo."
  },
  {
    id: 27,
    categoria: "Técnicas",
    pregunta: "¿Qué daño genera manejar un vehículo pesado o liviano sosteniendo de forma fija la mano descansando encima de la palanca de cambios manual?",
    opciones: ["Previene que los engranajes se desenganchen de golpe", "Genera un desgaste prematuro y excesivo e innecesario en los selectores de velocidades internos de la transmisión por presión constante", "Favorece la velocidad de reacción de marchas", "No afecta en absoluto ningún componente de fábrica"],
    respuestaCorrecta: 1,
    explicacion: "El peso mecánico continuado de tu mano sobre la palanca empuja selectores metálicos contra los engranajes en rotación, acelerando costosas visitas técnicas mecánicas."
  },

  // === NORMAS DE TRÁNSITO / LEY (9 preguntas) ===
  {
    id: 28,
    categoria: "Normas",
    pregunta: "¿Cuál es el límite máximo de velocidad permitido en autopistas troncales dominicanas de acuerdo con la Ley 63-17?",
    opciones: ["80 km/h", "100 km/h o lo señalizado expresamente en cada tramo", "120 km/h de manera uniforme", "No hay límites si no hay patrullas de AMET/DIGESETT"],
    respuestaCorrecta: 1,
    explicacion: "El límite genérico de autopistas ronda los 100 km/h, reduciéndose según señales locales de seguridad o cruces de poblados locales."
  },
  {
    id: 29,
    categoria: "Normas",
    pregunta: "¿Cuál es la tasa límite legal de alcohol en sangre permitida para conductores ordinarios en la República Dominicana según Ley 63-17?",
    opciones: ["Cero punto cinco (0.5) gramos por litro", "Cero punto dos (0.2) gramos por litro", "Un punto cero (1.0) gramos por litro", "No existe penalidad si maneja de forma sobria"],
    respuestaCorrecta: 0,
    explicacion: "La ley dominicana sanciona a partir de los 0.5 g/l de alcohol en sangre para conductores privados (ordinarios) y exige tasa nacional Cero (0.0 g/l) para choferes de transporte público o escolar."
  },
  {
    id: 30,
    categoria: "Normas",
    pregunta: "¿Quién ejerce la prioridad de paso legítima en una intersección de tipo rotonda circular dominicana si no hay semáforos activos?",
    opciones: ["El coche que planea ingresar primero con velocidad", "El vehículo que ya transita de manera física circulando en el interior de la rotonda", "La prioridad corresponde de forma uniforme al carril derecho", "Los vehículos oficiales de carga"],
    respuestaCorrecta: 1,
    explicacion: "La ley es clara: los vehículos que ya están dentro del anillo giratorio gozan de preferencia. Quienes deseen incorporarse deben realizar el ceder el paso."
  },
  {
    id: 31,
    categoria: "Normas",
    pregunta: "¿Está legalmente permitido utilizar dispositivos de telefonía móvil (celulares, tablets o pantallas) mientras se conduce bajo la legislación dominicana?",
    opciones: ["Sí, siempre y cuando sea para ver mapas GPS", "No, salvo que se utilice un sistema de manos libres integrado y homologado que no desvíe el enfoque visual obligatorio del camino", "Sí, los fines de semana está exento", "Solo para mensajes de texto rápidos en semáforos rojos"],
    respuestaCorrecta: 1,
    explicacion: "La manipulación física de mandos o visualización de pantallas distrae los sentidos viales y es una de las mayores causas de infracciones y siniestros en el país."
  },
  {
    id: 32,
    categoria: "Normas",
    pregunta: "¿Qué significa una línea amarilla continua doble trazada en el centro de la vía o avenida de dos sentidos?",
    opciones: ["Indica división de sentidos y prohíbe terminantemente realizar rebases o dobles adelantamientos a ambos sentidos por seguridad viales", "Señala que se aproxima una cabina de cobro de peaje", "Es una zona habilitada para parqueo en la vía pública", "Indica que se puede rebasar libremente si no vienen autos de frente"],
    respuestaCorrecta: 0,
    explicacion: "La doble línea continua es una barrera imaginaria inviolable. Adelantar con esta señalización es una infracción de tránsito severa y de alto riesgo."
  },
  {
    id: 33,
    categoria: "Normas",
    pregunta: "¿A qué distancia previa a realizar un giro o cambio de carril oficial debe activar las luces intermitentes direccionales en zona urbana dominicana?",
    opciones: ["Al menos cinco metros antes de realizar el giro", "Con no menos de treinta (30) metros de antelación para advertir a peatones y automotores de atrás", "Al mismo tiempo que inicia el giro de neumáticos", "No es obligatorio usar direccional de día"],
    respuestaCorrecta: 1,
    explicacion: "Activar el direccional a unos 30 metros de distancia previene frenadas inesperadas de alcance y da tiempo al entorno a darnos el paso ordenadamente."
  },
  {
    id: 34,
    categoria: "Normas",
    pregunta: "¿Cuál es la norma de la Ley 63-17 respecto al transporte de infantes menores de doce (12) años de edad en el vehículo?",
    opciones: ["Pueden ir sentados delante si van sujetos por el cinturón común", "Deben viajar obligatoriamente en los asientos traseros del vehículo y con dispositivos especiales de sujeción (sillas) infantiles homologados", "Pueden ir cargados por la madre en el asiento delantero", "No hay limitaciones legales para los infantes"],
    respuestaCorrecta: 1,
    explicacion: "Se prohíbe categóricamente ubicar niños menores de 12 años en el asiento del copiloto delantero debido al riesgo de lesiones graves provocadas por la explosión del airbag o por choques."
  },
  {
    id: 35,
    categoria: "Normas",
    pregunta: "En una vía semaforizada que cuenta con una flecha roja fija apuntando a la derecha ordinaria, ¿qué conducta debe asumir el conductor?",
    opciones: ["Puede girar despacio tras confirmar que no cruzan transeúntes", "Debe detenerse por completo y esperar a que la flecha cambie a color verde para poder doblar", "Es una sugerencia de giro lento", "Girar tocando bocina para pedir vía"],
    respuestaCorrecta: 1,
    explicacion: "Una flecha roja rige el canal físico específico. Detiene toda maniobra de manera incondicional hasta que las luces señalen el pase a verde."
  },
  {
    id: 36,
    categoria: "Normas",
    pregunta: "¿Cuál es el destino sancionador de quien sea captado transitando en sentido contrario de una calle o avenida de una sola vía autorizada?",
    opciones: ["Sanción con multas administrativas reguladas de salarios mínimos vigentes y acumulación de puntos negativos en su expediente", "Solo amonestación verbal verbalizada por el fiscal", "Inhabilitación de por vida de la licencia de conducir", "Se le decomisa el vehículo para subasta"],
    respuestaCorrecta: 0,
    explicacion: "Transitar en sentido opuesto atenta de forma temeraria contra la vida ajena, por lo que DIGESETT retiene la unidad viales, impone multas y quita puntos vehiculares."
  },

  // === SEÑALES DE TRÁNSITO (9 preguntas) ===
  {
    id: 37,
    categoria: "Señales",
    pregunta: "¿A qué tipología o categoría pertenecen los carteles viales que presentan formato circular de color blanco con bordes rojos y símbolos negros?",
    opciones: ["Señales Informativas de interés", "Señales Reglamentarias u obligatorias de tránsito", "Señales Preventivas de desvíos", "Señales Turísticas estatales"],
    respuestaCorrecta: 1,
    explicacion: "Las señales con borde rojo y fondo blanco norman deberes y prohibiciones viales. Una violación a ellas constituye una multa directa administrativa."
  },
  {
    id: 38,
    categoria: "Señales",
    pregunta: "¿Qué indica un cartel vial de formato romboidal de color amarillo con un pictograma negro de dos flechas curvas cruzadas?",
    opciones: ["Llegada al paso rápido del peaje nacional", "Doble sentido de circulación adelante o calle de doble vía próxima", "Prohibición de adelantar automóviles en zona urbana", "Habilitación de área peatonal comercial"],
    respuestaCorrecta: 1,
    explicacion: "Alerta de que el tramo de una vía única por el que transitaba se convertirá formalmente en un carril con dos flujos de circulación opuesta."
  },
  {
    id: 39,
    categoria: "Señales",
    pregunta: "¿Cómo se identifica a simple vista una Señal de tipo Informativas de atractivo turístico dominicano en carretera?",
    opciones: ["Carteles rectangulares de color azul con fondo blanco", "Carteles rectangulares de color marrón con letras, orlas y pictogramas de color blanco", "Carteles con forma hexagonal y franja amarilla fluorescente", "Placas triangulares reflectantes rojas"],
    respuestaCorrecta: 1,
    explicacion: "Las señales de corte cultural, turismo dominicano, balnearios, monumentos ecoturísticos usan fondo marrón con representaciones blancas."
  },
  {
    id: 40,
    categoria: "Señales",
    pregunta: "Si visualiza una señal preventiva de color amarillo que dibuja un neumático expulsando gravilla o un auto coleandose, ¿qué representa?",
    opciones: ["Zona de carreras callejeras autorizadas", "Pavimento resbaladizo o calzada deslizante temporal", "Próxima estación de lavado de autos", "Peligro de baches profundos"],
    respuestaCorrecta: 1,
    explicacion: "Informa sobre tramos proclives a pérdidas de tracción bajo agua u aceites derramados. Exige reducción drástica viales de velocidad de crucero."
  },
  {
    id: 41,
    categoria: "Señales",
    pregunta: "¿Cuál es el color predominante característico universalmente aceptado para carteles informativos generales (aeropuerto, hospital, estaciones)?",
    opciones: ["Amarillo brillante", "Azul reflectante con leyendas blancas", "Fosforescente violeta", "Marrón chocolate"],
    respuestaCorrecta: 1,
    explicacion: "El azul se utiliza mundialmente para servicios urbanos (servicios, estacionamientos oficiales, telefonía, puestos de primeros auxilios sanitarios)."
  },
  {
    id: 42,
    categoria: "Señales",
    pregunta: "Una señal de formato octogonal roja que ostenta la palabra legible 'PARE' (o ALTO), ¿qué acción obliga legalmente a tomar al chofer?",
    opciones: ["Reducir la velocidad y mirar despacio antes de seguir", "Obliga a detener la marcha por completo (velocidad cero) antes de la línea de pare y ceder el paso previo a reiniciar marcha", "Solo es obligatorio si ve que viene otro auto de frente", "Representa un aviso de cruce escolar exclusivamente"],
    respuestaCorrecta: 1,
    explicacion: "Cero velocidad. No basta deslizar despacio; el coche debe detener la inercia del motor por completo y validar la seguridad del cruce para seguir viales."
  },
  {
    id: 43,
    categoria: "Señales",
    pregunta: "¿Qué significa una señal reglamentaria circular blanca con borde rojo que contiene un número romano o número seguido de 'km/h' con una barra diagonal roja cruzada?",
    opciones: ["Que es obligatorio circular a esa velocidad exacta", "Término o fin de la restricción de velocidad máxima que estaba vigente previamente en este tramo carretero", "Falla detectada en el tacógrafo electrónico", "Límite para camiones con remolque únicamente"],
    respuestaCorrecta: 1,
    explicacion: "La franja diagonal gris o roja tachando una restricción de velocidad anterior señala el cese de dicha prohibición, retornando a las velocidades genéricas."
  },
  {
    id: 44,
    categoria: "Señales",
    pregunta: "¿Qué significa encontrarse con una señal amarilla en forma de triángulo invertido con un borde rojo amplio?",
    opciones: ["Zona militar restringida dominicana", "Señal de CEDER EL PASO, donde debe frenar y ceder la prioridad al tránsito transversal", "Zona de derrumbes rocosos próxima en Jarabacoa", "Aviso de cruce ferroviario deshabilitado en cañaverales"],
    respuestaCorrecta: 1,
    explicacion: "El triángulo invertido representa la consigna universal de ceder el paso. Indica que no tienes la prelación viales y debes acoplarlos con seguridad."
  },
  {
    id: 45,
    categoria: "Señales",
    pregunta: "Si en un carril encuentra flechas pintadas de blanco en el asfalto que apuntan hacia adelante y hacia un lateral simultáneamente, ¿qué indican?",
    opciones: ["Que el carril es exclusivo para dar giros bruscos", "Carril de opción mixta, que le faculta tanto para continuar recto de frente como para realizar el desvío indicado", "Que la pista se encuentra cerrada en 100 metros", "Parada permitida de autobuses de la OMSA"],
    respuestaCorrecta: 1,
    explicacion: "Vías polivalentes. Brinda la opción normativa de seguir tu curso de frente o incorporarse ordenadamente a la vía lateral adjunta."
  }
];
