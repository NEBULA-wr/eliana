export interface Articulo {
  numero: string;
  concepto: string;
  resumen: string;
  sanciones: string;
  reglaExtra: string;
}

export const ARTICULOS_DATA: Articulo[] = [
  {
    numero: "Art. 256",
    concepto: "Tasa de Alcoholemia y Conducción Ebria",
    resumen: "Se prohíbe de forma total conducir bajo los efectos del alcohol en República Dominicana. La tasa nacional máxima permitida en aire espirado es de 0.25 mg/l (o 0.5 g/l en sangre) para chóferes ordinarios livianos.",
    sanciones: "Sancionado con multas de cinco (5) a diez (10) salarios mínimos vigentes oficiales, reducción de puntos en la licencia, prisión preventiva y la inmovilización del vehículo.",
    reglaExtra: "Tasa Cero Absoluto (0.0 g/L) obligatoria de forma rigurosa para conductores profesionales de carga pública, autobuses escolares y motoconchos."
  },
  {
    numero: "Art. 251",
    concepto: "Obligatoriedad del Cinturón de Seguridad",
    resumen: "Es imperativo e inalienable que todos los ocupantes de un vehículo liviano en marcha utilicen correctamente el cinturón de seguridad abdominal y de hombros. Los infantes menores de 12 años deben ir sentados estrictamente atrás en sillines adaptados.",
    sanciones: "Infracción tipificada como multa de uno (1) a tres (3) salarios mínimos oficiales de RD del sector público centralizado.",
    reglaExtra: "Aplica de forma íntegra tanto para los ocupantes de los asientos delanteros como traseros."
  },
  {
    numero: "Art. 222",
    concepto: "Límites Generales de Velocidad Nacionales",
    resumen: "Establece los topes de inercia y velocidad uniformes según la jerarquía de las calzadas para evitar la siniestralidad vial: en autopistas hasta 100 km/h; en avenidas principales urbanas a 60 km/h; en calles residenciales a 40 km/h; y en cercanía de centros escolares a 20 km/h reglamentarios.",
    sanciones: "Infracción de desacato calificada con multas de uno (1) a tres (3) salarios mínimos gubernamentales.",
    reglaExtra: "Exceder los límites de velocidad en un 50% duplica automáticamente la sanción y retiene la licencia temporalmente."
  },
  {
    numero: "Art. 253",
    concepto: "Uso Obligatorio de Casco en Motocicletas",
    resumen: "Los conductores y pasajeros de motocicletas (motores, motoconchos) deben transitar provistos en todo momento de cascos protectores homologados debidamente abrochados por seguridad.",
    sanciones: "Sanción directa con multa equivalente a un (1) salario mínimo sectorial público del INTRANT.",
    reglaExtra: "Queda prohibido transportar niños menores de ocho (8) años de edad en la parte posterior de las motocicletas."
  },
  {
    numero: "Art. 268",
    concepto: "Uso Temerario de Dispositivos Celulares",
    resumen: "Se ilegaliza la manipulación física directa, hablar o chatear por teléfonos móviles, tablets o consolas manuales al conducir, con el objeto de atajar la peligrosa distracción visual y auditiva de reflejos.",
    sanciones: "Infracción con multa de uno (1) a tres (3) salarios mínimos oficiales del estado dominicano.",
    reglaExtra: "La única exención contempla el uso de sistemas telemáticos de manos libres homologados plenamente integrados al tablero sin audífonos."
  },
  {
    numero: "Art. 258",
    concepto: "Obligatoriedad del Seguro de Ley Vigente",
    resumen: "Todo vehículo motorizado para transitar debe estar cubierto de forma activa por una póliza vigente que responda por daños materiales y corporales causados a terceros en choques o percances terrestres.",
    sanciones: "Multas directas y orden de retención inmediata del vehículo por los oficiales de la DIGESETT.",
    reglaExtra: "La matrícula original o su copia notariada y el marbete anual vigente de placa DGII deben viajar físicamente en el habitáculo del carro."
  }
];
