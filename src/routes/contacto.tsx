import React, { useState } from "react";

export default function Contacto() {
  const [cedula, setCedula] = useState("");
  const [asunto, setAsunto] = useState("Dudas con el Permiso de Aprendizaje");
  const [mensaje, setMensaje] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");

  const OFICINAS = [
    {
      regional: "Centro de Asistencia Central (Santo Domingo)",
      direccion: "Av. Tiradentes No. 7, Ensanche Naco, Distrito Nacional",
      horario: "Lunes a Viernes, 8:00 AM — 4:00 PM",
      telefono: "809-368-6200 ext. 1000"
    },
    {
      regional: "Centro de Asistencia Norte (Santiago)",
      direccion: "Av. Juan Pablo Duarte esq. Estrella Sadhalá, Edif. Central",
      horario: "Lunes a Viernes, 8:00 AM — 4:00 PM",
      telefono: "809-582-4114 ext. 200"
    },
    {
      regional: "Centro de Asistencia Cibao Central (La Vega)",
      direccion: "Calle Pedro A. Rivera No. 88, Edif. Licencias",
      horario: "Lunes a Viernes, 8:00 AM — 3:00 PM",
      telefono: "809-573-4554"
    },
    {
      regional: "Centro de Asistencia Este (San Pedro de Macorís)",
      direccion: "Calle Francisco Alberto Caamaño No. 200, Frente al Cabildo",
      horario: "Lunes a Viernes, 8:00 AM — 3:00 PM",
      telefono: "809-529-8800"
    }
  ];

  // Formateo de Cédula Dominicana: 11 dígitos divididos con guiones (001-1234567-8)
  const handleCedulaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, ""); // Dejar solo números
    if (val.length <= 11) {
      let formatted = val;
      if (val.length > 3 && val.length <= 10) {
        formatted = `${val.substring(0, 3)}-${val.substring(3)}`;
      } else if (val.length > 10) {
        formatted = `${val.substring(0, 3)}-${val.substring(3, 10)}-${val.substring(10, 11)}`;
      }
      setCedula(formatted);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cedula || !mensaje || cedula.replace(/-/g, "").length < 11) {
      alert("Por favor complete su Cédula válida (11 dígitos) y redacte un mensaje.");
      return;
    }

    setIsSubmitting(true);
    
    // Simular envío de 1.2s
    setTimeout(() => {
      const generatedTicket = `AV-${2026}-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketNumber(generatedTicket);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setMensaje("");
    }, 1200);
  };

  const handleResetForm = () => {
    setSubmitSuccess(false);
    setCedula("");
    setAsunto("Dudas con el Permiso de Aprendizaje");
    setMensaje("");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Cabecera */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-rd-darkblue">
          Ventanilla de Contacto y Centros de Asistencia
        </h1>
        <p className="text-gray-650 text-sm mt-1">
          Formule de manera directa sus consultas técnicas viales dirigidas a la mesa de asistencia, o localice nuestras sedes recomendadas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Columna Izquierda (Lg: 3 cols): Formulario de Entrada */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-xl font-bold text-rd-darkblue flex items-center gap-2 border-b border-gray-100 pb-3">
                <span>Formulario de Solicitud de Información (FSU)</span>
              </h3>

              {!submitSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Cédula y Asunto en Fila */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Cédula */}
                    <div className="space-y-1.5">
                      <label htmlFor="cedula-input" className="text-xs font-bold text-gray-700 block uppercase font-mono">
                        Cédula de Identidad *
                      </label>
                      <input
                        type="text"
                        id="cedula-input"
                        value={cedula}
                        onChange={handleCedulaChange}
                        placeholder="001-1234567-8"
                        required
                        className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue tracking-wider font-mono"
                      />
                      <span className="text-[10px] text-gray-400 font-mono block">Formato nacional obligatorio de 11 dígitos.</span>
                    </div>

                    {/* Asunto */}
                    <div className="space-y-1.5">
                      <label htmlFor="asunto-select" className="text-xs font-bold text-gray-700 block uppercase font-mono">
                        Motivo de Consulta
                      </label>
                      <select
                        id="asunto-select"
                        value={asunto}
                        onChange={(e) => setAsunto(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue"
                      >
                        <option>Dudas de Requisitos de Licencia</option>
                        <option>Trámites del Permiso de Aprendizaje</option>
                        <option>Fallas en el Simulador Examen Teórico</option>
                        <option>Directorio de Escuelas de Choferes</option>
                        <option>Preguntas sobre el Manual de Estudio</option>
                        <option>Asistencia Vial General / Mecánica</option>
                      </select>
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div className="space-y-1.5 pt-2">
                    <label htmlFor="mensaje-area" className="text-xs font-bold text-gray-700 block uppercase font-mono">
                      Redacción Detallada de su Solicitud *
                    </label>
                    <textarea
                      id="mensaje-area"
                      rows={5}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Escriba de forma detallada las precisiones de su consulta..."
                      required
                      className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-rd-blue font-sans text-justify leading-relaxed placeholder-gray-400"
                    ></textarea>
                  </div>

                  {/* Informaciones de Seguridad */}
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-[11px] text-gray-500 font-light flex items-center gap-2.5">
                    <span className="font-bold text-rd-blue text-xs font-mono uppercase shrink-0">[Informativo]</span>
                    <span className="text-justify leading-relaxed">De acuerdo con las normativas viales de protección de datos, sus informaciones personales están protegidas de forma confidencial y solo serán procesadas con fines de asistencia de capacitación vial.</span>
                  </div>

                  {/* Botones de Envío */}
                  <div className="pt-4 text-right">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-rd-blue hover:bg-rd-blue/95 text-white font-bold px-8 py-3 rounded-lg text-xs tracking-wider uppercase shadow-xs cursor-pointer select-none transition-all outline-none"
                    >
                      {isSubmitting ? "Enviando Registro..." : "Enviar Consulta"}
                    </button>
                  </div>
                </form>
              ) : (
                /* ÉXITO AL ENVIAR */
                <div className="space-y-6 py-4 text-center animate-fade-in select-none">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl font-extrabold">
                    ✓
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-2xl text-rd-darkblue">Solicitud Registrada</h4>
                    <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">Mesa de Asistencia al Conductor</p>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-250 rounded-xl p-5 max-w-md mx-auto space-y-3 font-sans">
                    <div className="flex justify-between items-center text-xs font-mono border-b border-emerald-100 pb-2">
                      <span className="text-emerald-800 font-bold">CÓDIGO DE SEGUIMIENTO</span>
                      <span className="text-rd-red font-bold">{ticketNumber}</span>
                    </div>
                    <p className="text-xs text-emerald-950 text-justify leading-relaxed font-light">
                      Hemos asignado su caso en la mesa de asistencia vial. Un instructor de capacitación de conducción evaluará sus precisiones y responderá en un lapso no superior a 48 horas laborables.
                    </p>
                  </div>

                  <button
                    onClick={handleResetForm}
                    className="bg-white border border-gray-250 text-gray-750 hover:text-rd-blue hover:border-rd-blue font-bold px-6 py-2.5 rounded-lg text-xs transition duration-200 select-none cursor-pointer outline-none"
                  >
                    Formular Otra Consulta
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Columna Derecha (Lg: 2 cols): Oficinas */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl overflow-hidden h-36 border border-gray-150 shadow-xs">
            <img 
              src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=500&q=80" 
              alt="Mesa de ayuda y soporte telefónico" 
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="bg-rd-darkblue text-white rounded-2xl p-6 border border-rd-blue/20 relative overflow-hidden space-y-4 shadow-xs">
            <span className="text-[10px] font-mono font-bold text-rd-red uppercase tracking-widest block">Canales Directos</span>
            <h3 className="font-serif text-xl font-bold">Asistencia Telefónica</h3>
            <p className="text-xs text-white/85 leading-relaxed font-light text-justify">Para llamadas recomendadas en la resolución de dudas técnicas del manual de conducción.</p>
            
            <div className="space-y-3.5 pt-2 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="font-bold text-rd-red uppercase text-[10px]">[Teléfono]</span>
                <div>
                  <a href="tel:8093686200" className="font-extrabold hover:underline">809-368-6200</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-bold text-rd-red uppercase text-[10px]">[Correo]</span>
                <div>
                  <a href="mailto:soporte@asistenciavial.edu.do" className="font-extrabold hover:underline">soporte@asistenciavial.edu.do</a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif font-bold text-rd-darkblue text-lg border-b border-gray-100 pb-1.5 flex items-center justify-between">
              <span>Sedes viales de Capacitación</span>
            </h4>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {OFICINAS.map((of, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-xl p-4 space-y-2.5 hover:border-rd-blue hover:shadow-xs transition-all duration-350"
                >
                  <h5 className="font-serif font-bold text-rd-darkblue text-sm border-l-2 border-l-rd-blue pl-2">
                    {of.regional}
                  </h5>
                  <div className="space-y-1.5 text-xs text-gray-600 pl-2 leading-relaxed">
                    <p><span className="font-semibold">Dirección:</span> {of.direccion}</p>
                    <p><span className="font-semibold">Horario:</span> {of.horario}</p>
                    <p><span className="font-semibold">Teléfono:</span> {of.telefono}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
