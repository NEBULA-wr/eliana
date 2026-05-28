export interface Escuela {
  id: number;
  nombre: string;
  provincia: string;
  direccion: string;
  telefono: string;
  correo?: string;
  sitioWeb?: string;
  aptoAdultos: boolean;
  aptoJovenes: boolean;
  aptoNinos: boolean; // Parque vial infantil o educación infantil
  descripcion: string;
}

export const ESCUELAS_DATA: Escuela[] = [
  {
    id: 1,
    nombre: "Escuela de Choferes Melido",
    provincia: "Santo Domingo",
    direccion: "Av. 27 de Febrero casi esq. Ortega y Gasset, Ensanche Naco",
    telefono: "809-563-1200",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Una de las escuelas con mayor tradición en el país, habilitada por el INTRANT. Cuenta con simuladores modernos de conducción y vehículos de doble pedal."
  },
  {
    id: 2,
    nombre: "Escuela de Choferes Central, S.A.",
    provincia: "Distrito Nacional",
    direccion: "Av. Winston Churchill No. 45, Santo Domingo, D.N.",
    telefono: "809-541-4545",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Ofrece capacitación integral teórica y práctica bajo metodologías aprobadas. Flota vehicular de transmisión manual y automática."
  },
  {
    id: 3,
    nombre: "Escuela de Choferes Avance",
    provincia: "Distrito Nacional",
    direccion: "Av. Rómulo Betancourt No. 1312, Bella Vista",
    telefono: "809-533-3330",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Especialistas en conducción defensiva corporativa y residencial de alta seguridad. Cursos dirigidos a jóvenes que obtienen su primer carnet."
  },
  {
    id: 4,
    nombre: "Parque de Educación Vial INTRANT",
    provincia: "Santo Domingo",
    direccion: "Parque Mirador Este, Santo Domingo Este (Frente a la Av. Ecológica)",
    telefono: "809-368-6200",
    aptoAdultos: false,
    aptoJovenes: true,
    aptoNinos: true,
    descripcion: "Iniciativa pública del estado dedicada a la simulación didáctica vial para niños y adolescentes. Cuenta con pistas en miniatura, semáforos a escala y carritos de simulación pedagógica."
  },
  {
    id: 5,
    nombre: "Escuela de Choferes Caperán",
    provincia: "Santo Domingo",
    direccion: "Av. Charles de Gaulle No. 18, Santo Domingo Este",
    telefono: "809-591-1191",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Servicio confiable con recogidas a domicilio en toda la zona Oriental. Instructores certificados por el departamento de licencias del estado."
  },
  {
    id: 6,
    nombre: "Escuela de Conducción Dominicana (ESCONDOM)",
    provincia: "Distrito Nacional",
    direccion: "Av. Gustavo Mejía Ricart No. 80, Ensanche Quisqueya",
    telefono: "809-363-2222",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Cursos intensivos los fines de semana. Avalados para dictar la inducción teórica reglamentaria."
  },
  {
    id: 7,
    nombre: "Escuela de Choferes Santiago",
    provincia: "Santiago",
    direccion: "Calle Del Sol No. 120, Villa Olga, Santiago de los Caballeros",
    telefono: "809-582-4114",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "La institución líder del Cibao. Conducción defensiva teórica de primer nivel, instructores altamente calificados de la provincia."
  },
  {
    id: 8,
    nombre: "Escuela de Conducción Cibao",
    provincia: "Santiago",
    direccion: "Av. Juan Pablo Duarte casi esq. Estrella Sadhalá",
    telefono: "809-581-2233",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Vehículos compactos ideales para aprender a parquearse en zonas estrechas de la hidalga ciudad de los Caballeros."
  },
  {
    id: 9,
    nombre: "Parque de Educación Vial Infantil Santiago",
    provincia: "Santiago",
    direccion: "Entorno del Parque Central de Santiago, Av. Bartolomé Colón",
    telefono: "809-582-2002",
    aptoAdultos: false,
    aptoJovenes: true,
    aptoNinos: true,
    descripcion: "Instalación diseñada a nivel municipal para la alfabetización vial infantil de escuelas y campamentos de verano del Cibao."
  },
  {
    id: 10,
    nombre: "Escuela de Choferes La Vega",
    provincia: "La Vega",
    direccion: "Calle Pedro A. Rivera No. 88, La Vega",
    telefono: "809-573-4554",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Referente vegano de instrucción vial. Programas especializados en la geografía montañosa del Cibao central."
  },
  {
    id: 11,
    nombre: "Parque Vial Temático Infantil La Vega",
    provincia: "La Vega",
    direccion: "Calle Balilo Gómez, Sector El Prado, La Vega",
    telefono: "809-242-1234",
    aptoAdultos: false,
    aptoJovenes: true,
    aptoNinos: true,
    descripcion: "Parque municipal de simulación y recreación vial urbana infantil donde los niños conducen bicicletas y monopatines respetando señales y agentes escolares."
  },
  {
    id: 12,
    nombre: "Escuela de Choferes San Pedro",
    provincia: "San Pedro de Macorís",
    direccion: "Av. Francisco Alberto Caamaño No. 200, San Pedro de Macorís",
    telefono: "809-529-8800",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Instrucción vial para choferes livianos de la Sultana del Este. Clases de educación vial adaptadas a la nueva Ley estatal dominicana."
  },
  {
    id: 13,
    nombre: "Escuela de Choferes Higueyana Premium",
    provincia: "La Altagracia",
    direccion: "Calle Gastón F. Deligne No. 42, Salvaleón de Higüey",
    telefono: "809-554-1515",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Preparación de choferes para el sector servicios turísticos de la provincia, enfatizando en la tolerancia nocturna y autopistas interurbanas rápidas."
  },
  {
    id: 14,
    nombre: "Bávaro Driving Academy",
    provincia: "La Altagracia",
    direccion: "Av. Barceló, Plaza San Juan, Bávaro - Punta Cana",
    telefono: "809-686-1122",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Capacitación bilingüe adaptada a estándares internacionales. Conveniente para residentes del polo turístico de Punta Cana."
  },
  {
    id: 15,
    nombre: "Escuela de Choferes Puerto Plata",
    provincia: "Puerto Plata",
    direccion: "Calle Beller No. 12, Puerto Plata",
    telefono: "809-970-1010",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Enseñamos a conductores a desplazarse por la costa norte con seguridad y pleno dominio bajo condiciones atmosféricas adversas."
  },
  {
    id: 16,
    nombre: "Escuela de Choferes Romana",
    provincia: "La Romana",
    direccion: "Calle Santa Rosa No. 45, La Romana",
    telefono: "809-550-9898",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Ofrece clases especializadas con flota moderna. Cuenta con teoría en aulas climatizadas previo al examen presencial que realiza INTRANT."
  },
  {
    id: 17,
    nombre: "Escuela de Choferes Cristóbal",
    provincia: "San Cristóbal",
    direccion: "Av. Constitución No. 14, San Cristóbal",
    telefono: "809-528-4444",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Excelentes instructores dedicados a la alfabetización vial y preparación práctica de chóferes en autopistas de entrada a la capital del país."
  },
  {
    id: 18,
    nombre: "Escuela de Conducción del Nordeste",
    provincia: "Duarte",
    direccion: "Calle Castillo esq. Mella, San Francisco de Macorís",
    telefono: "809-588-4411",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Habilitada oficialmente para capacitar teórica y físicamente a choferes con vehículos modernos en la provincia Duarte."
  },
  {
    id: 19,
    nombre: "Escuela de Choferes Azuana",
    provincia: "Azua",
    direccion: "Calle Emilio Prud'Homme No. 34, Azua de Compostela",
    telefono: "809-521-3322",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Formación de conductores en el Sur de la República Dominicana, enfocada en regulaciones viales, virajes correctos y límites de velocidad."
  },
  {
    id: 20,
    nombre: "Escuela de Choferes Barahonera",
    provincia: "Barahona",
    direccion: "Av. Casandra Damirón No. 8, Barahona",
    telefono: "809-524-1199",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Clases prácticas de conducción teórica y en carretera para toda la zona costera del Suroeste."
  },
  {
    id: 21,
    nombre: "Escuela de Choferes Peravia",
    provincia: "Peravia",
    direccion: "Calle Presidente Billini No. 55, Baní",
    telefono: "809-528-9011",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Aprenda a conducir de forma segura. Especialistas de Baní en la conducción defensiva de automóviles de motor ecológicos y familiares."
  },
  {
    id: 22,
    nombre: "Escuela de Choferes San Juan",
    provincia: "San Juan",
    direccion: "Av. Independencia No. 110, San Juan de la Maguana",
    telefono: "809-557-4589",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "El centro de capacitación vial predilecto del Granero del Sur. Programas avalados por el INTRANT."
  },
  {
    id: 23,
    nombre: "Escuela de Choferes Espaillat",
    provincia: "Espaillat",
    direccion: "Calle Sánchez No. 22, Moca",
    telefono: "809-578-8765",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Instructores mocanos licenciados que imparten lecciones de estacionamiento paralelo y manejo de cruces urbanos complejos."
  },
  {
    id: 24,
    nombre: "Escuela de Choferes Bonao (Nouel)",
    provincia: "Monseñor Nouel",
    direccion: "Av. Libertad No. 78, Bonao",
    telefono: "809-525-4433",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Ofrece lecciones a domicilio y cursos teóricos semanales adaptándose a la nueva ley de tránsito dominicana."
  },
  {
    id: 25,
    nombre: "Escuela de Choferes Sánchez Ramírez",
    provincia: "Sánchez Ramírez",
    direccion: "Calle Mella No. 12, Cotuí",
    telefono: "809-585-1155",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Formación vial dedicada a conductores livianos y técnicos comerciales en la provincia minera."
  },
  {
    id: 26,
    nombre: "Escuela de Conducción Samaná",
    provincia: "Samaná",
    direccion: "Av. La Marina No. 5, Santa Bárbara de Samaná",
    telefono: "809-538-3030",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Servicio de adiestramiento adaptado a la geografía montañosa y curvas cerradas de la hermosa península de Samaná."
  },
  {
    id: 27,
    nombre: "Escuela de Choferes María Trinidad Sánchez",
    provincia: "María Trinidad Sánchez",
    direccion: "Calle Duarte No. 44, Nagua",
    telefono: "809-584-2100",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Enseñanza responsable con unidades de freno de doble pedal para la total seguridad de los estudiantes de Nagua."
  },
  {
    id: 28,
    nombre: "Escuela de Choferes Hermanas Mirabal",
    provincia: "Hermanas Mirabal",
    direccion: "Calle Doroteo Antonio Tapia, Salcedo",
    telefono: "809-577-1234",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Aprenda las reglas de derecho de paso, preferencias y cortesía vial con los mejores profesionales en Salcedo."
  },
  {
    id: 29,
    nombre: "Escuela de Choferes Valverde (Mao)",
    provincia: "Valverde",
    direccion: "Calle Estanislao Reyes, Mao",
    telefono: "809-572-8989",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Cursos prácticos enfocados en técnicas mecánicas preventivas y conducción segura en el Noroeste."
  },
  {
    id: 30,
    nombre: "Escuela de Choferes Monte Cristi viales",
    provincia: "Monte Cristi",
    direccion: "Calle Duarte casi esq. Mella, San Fernando de Monte Cristi",
    telefono: "809-579-2211",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Instrucción vial personalizada con amplio conocimiento de autopistas rápidas en la zona fronteriza y costera."
  },
  {
    id: 31,
    nombre: "Escuela de Choferes Fronteriza Dajabón",
    provincia: "Dajabón",
    direccion: "Calle Beller No. 101, Dajabón",
    telefono: "809-579-8877",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Capacitación práctica orientada al control de vehículos en calles de alto flujo de personas y mercados de la frontera."
  },
  {
    id: 32,
    nombre: "Escuela de Choferes Sabaneta (Santiago Rodríguez)",
    provincia: "Santiago Rodríguez",
    direccion: "Calle Próceres de la Restauración, Sabaneta",
    telefono: "809-580-1122",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Una academia líder en la serranía, dedicada a capacitar de forma prudente a toda la comunidad de Sabaneta."
  },
  {
    id: 33,
    nombre: "Escuela de Choferes Elías Piña",
    provincia: "Elías Piña",
    direccion: "Calle Estanislao de las Rosas, Comendador",
    telefono: "809-527-3311",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Formación de choferes enfocada en la paciencia y el respeto absoluto a las señales reglamentarias rurales dominicanas."
  },
  {
    id: 34,
    nombre: "Escuela de Choferes San José de Ocoa",
    provincia: "San José de Ocoa",
    direccion: "Calle Andrés Pimentel No. 9, San José de Ocoa",
    telefono: "809-558-2233",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Adiestramiento vial enfocado en conducción en climas con neblina, descensos de pendientes pronunciadas y curvas de montaña."
  },
  {
    id: 35,
    nombre: "Escuela de Choferes Monte Plata Expreso",
    provincia: "Monte Plata",
    direccion: "Calle Arzobispo Meriño No. 15, Monte Plata",
    telefono: "809-551-8899",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Instructores que guían al alumno en el manejo en carreteras secundarias con alta vegetación y visibilidad de fauna cruzándose en la vía."
  },
  {
    id: 36,
    nombre: "Escuela de Choferes Hato Mayor",
    provincia: "Hato Mayor",
    direccion: "Calle San Antonio, Hato Mayor del Rey",
    telefono: "809-553-2211",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Capacitación práctica y teórica adaptada a las necesidades de la zona ganadera y citrícola del Este."
  },
  {
    id: 37,
    nombre: "Escuela de Choferes El Seibo",
    provincia: "El Seibo",
    direccion: "Calle General Santana No. 34, Santa Cruz de El Seibo",
    telefono: "809-552-3020",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "La institución educativa vial de referencia seibana, preparando conductores íntegros y responsables."
  },
  {
    id: 38,
    nombre: "Escuela de Choferes Pedernales Futuro",
    provincia: "Pedernales",
    direccion: "Calle Libertad esq. Genaro Pérez Rocha, Pedernales",
    telefono: "809-524-8787",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Brinda la inducción teórico-práctica para conductores que viajan por las carreteras del nuevo desarrollo turístico del Suroeste."
  },
  {
    id: 39,
    nombre: "Escuela de Choferes Independencia (Jimaní)",
    provincia: "Independencia",
    direccion: "Calle Duarte No. 12, Jimaní",
    telefono: "809-527-2244",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Instructores enfocados en la seguridad vial de automóviles ligeros en la zona del Lago Enriquillo."
  },
  {
    id: 40,
    nombre: "Escuela de Choferes Bahoruco (Neiba)",
    provincia: "Bahoruco",
    direccion: "Calle Ángel Miro, Neiba",
    telefono: "809-527-9911",
    aptoAdultos: true,
    aptoJovenes: true,
    aptoNinos: false,
    descripcion: "Aprenda a conducir cómodamente en Neiba. Clases los fines de semana con cobertura en toda la provincia."
  }
];
