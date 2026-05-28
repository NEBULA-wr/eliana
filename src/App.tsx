import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// Importar las vistas de rutas personalizadas
import Inicio from "./routes/inicio";
import Manual from "./routes/manual";
import Senales from "./routes/senales";
import Practica from "./routes/practica";
import Examen from "./routes/examen";
import Escuelas from "./routes/escuelas";
import Leyes from "./routes/leyes";
import PreguntasFrecuentes from "./routes/preguntas";
import Contacto from "./routes/contacto";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sincronizar ruta con hash de navegación
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const path = hash.replace("#", "") || "/";
      setCurrentRoute(path);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    // Ejecución inicial
    handleHashChange();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  // Manejo de SEO Dinámico por Ruta (Modificando Document Head)
  useEffect(() => {
    let title = "Educación Vial RD — Manual de Conducción y Seguridad Vial del INTRANT";
    let desc = "Portal educativo oficial de recursos, manuales, catálogo de señales de tránsito de la República Dominicana, simulador de examen teórico y directorio de escuelas de choferes.";

    switch (currentRoute) {
      case "/":
        title = "Educación Vial RD — Manual de Conducción Categoría 02 del INTRANT";
        desc = "Bienvenido a Educación Vial RD. Recursos didácticos basados en el manual oficial del INTRANT para capacitarse en educación vial, simular exámenes, consultar leyes y escuelas.";
        break;
      case "/manual":
        title = "Manual Oficial de Conducción Categoría 02 — Educación Vial RD";
        desc = "Estudie el manual didáctico de educación y seguridad vial para vehículos livianos del INTRANT dividido en bloques pedagógicos interactivos.";
        break;
      case "/senales":
        title = "Catálogo Oficial de Señales de Tránsito — Educación Vial RD";
        desc = "Explore todas las señales de tránsito reguladoras, preventivas e informativas con ilustraciones oficiales de alta calidad de la República Dominicana.";
        break;
      case "/practica":
        title = "Modo de Práctica de Examen Teórico (Leyes y Normas) — Educación Vial RD";
        desc = "Practique preguntas de opción múltiple con retroalimentación inmediata de las categorías esenciales del manual vial.";
        break;
      case "/examen":
        title = "Simulador del Examen Teórico de Conducir (INTRANT) — Educación Vial RD";
        desc = "Ponga a prueba su conocimiento con nuestro simulador de examen idéntico al del INTRANT: 20 preguntas aleatorias, 15 minutos de tiempo.";
        break;
      case "/escuelas":
        title = "Directorio Nacional de Escuelas de Choferes Homologadas — Educación Vial RD";
        desc = "Directorio geolocalizado de las escuelas de conducción autorizadas de República Dominicana, incluyendo parques de educación vial infantil.";
        break;
      case "/leyes":
        title = "Guía Pedagógica de la Ley de Tránsito 63-17 — Educación Vial RD";
        desc = "Revise el resumen estructurado de las multas de tránsito, límites de velocidad, límites de alcohol en sangre y cinturón de seguridad de la Ley 63-17.";
        break;
      case "/preguntas-frecuentes":
        title = "Preguntas Frecuentes e Inquietudes del Ciudadano — Educación Vial RD";
        desc = "Preguntas y respuestas sobre carnet de aprendizaje, licencias definitivas, escuelas de choferes y exámenes teóricos.";
        break;
      case "/contacto":
        title = "Ventanilla de Consultas y Oficinas de Servicios — Educación Vial RD";
        desc = "Formule sus consultas teóricas viales o localice las sedes oficiales del INTRANT provinciales.";
        break;
    }

    // Actualizar Título
    document.title = title;

    // Actualizar Meta Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", desc);
  }, [currentRoute]);

  // Lista de Enlaces Navegación
  const NAV_LINKS = [
    { label: "Inicio", path: "/" },
    { label: "Señales", path: "/senales" },
    { label: "Simulador Examen", path: "/examen" },
    { label: "Escuelas", path: "/escuelas" },
    { label: "Contacto", path: "/contacto" }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#333333] font-sans">
      {/* 2. HEADER PRINCIPAL - Limpio y Profesional */}
      <header className="bg-white border-b border-gray-100 px-4 sm:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <svg className="w-12 h-12 bg-rd-darkblue rounded-xl p-2.5 text-white shadow-md active:scale-95 transition-all select-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Shield template */}
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" className="stroke-white" fill="none" />
            {/* Center dividing vertical highway stripe */}
            <line x1="12" y1="6" x2="12" y2="18" stroke="#ce1126" strokeWidth="2.5" />
            <line x1="12" y1="10" x2="12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
            {/* Steering wheel silhouette */}
            <circle cx="12" cy="12" r="5" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
          <div className="leading-tight text-center md:text-left">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-rd-darkblue tracking-tight">Educación Vial RD</h1>
            <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Capacitación y Guía de Conducción</p>
          </div>
        </div>
        
        {/* Botones rápidos en el Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/examen")}
            className="bg-rd-blue text-white px-5 py-2 text-xs font-bold uppercase tracking-widest rounded shadow-xs hover:bg-rd-darkblue transition-all cursor-pointer select-none outline-none"
          >
            Simulador de Examen
          </button>
          <button
            onClick={() => navigate("/manual")}
            className="bg-white border border-gray-300 text-gray-700 px-5 py-2 text-xs font-bold uppercase tracking-widest rounded shadow-xs hover:bg-gray-50 transition-all cursor-pointer select-none outline-none"
          >
            Ver Manual Categoría 02
          </button>
        </div>
      </header>

      {/* 3. BARRA DE NAVEGACIÓN HORIZONTAL */}
      <nav className="bg-gray-50 border-b border-gray-200 sticky top-0 z-40 px-4 sm:px-10 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex overflow-x-auto whitespace-nowrap gap-1 sm:gap-6 py-3 scrollbar-none w-full text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <button
                  key={link.path}
                  id={`nav-link-${link.path.replace("/", "") || "home"}`}
                  onClick={() => navigate(link.path)}
                  className={`pb-1 transition-all duration-200 cursor-pointer select-none outline-none text-xs font-bold uppercase tracking-wider relative ${
                    isActive
                      ? "text-rd-blue border-b-2 border-rd-blue"
                      : "text-gray-500 hover:text-rd-blue"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 4. CONTENIDO PRINCIPAL CON RUTA ACTIVA */}
      <main className="flex-1 py-10 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
          >
            {currentRoute === "/" && <Inicio onNavigate={navigate} />}
            {currentRoute === "/manual" && <Manual />}
            {currentRoute === "/senales" && <Senales />}
            {currentRoute === "/practica" && <Practica />}
            {currentRoute === "/examen" && <Examen />}
            {currentRoute === "/escuelas" && <Escuelas />}
            {currentRoute === "/leyes" && <Leyes />}
            {currentRoute === "/preguntas-frecuentes" && <PreguntasFrecuentes />}
            {currentRoute === "/contacto" && <Contacto />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. FOOTER DE LA GUÍA */}
      <footer className="bg-gray-50 text-gray-600 border-t border-gray-200 pt-12 pb-8 px-4 sm:px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-200 pb-10 text-sm">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <svg className="w-10 h-10 bg-rd-darkblue rounded-lg p-2 text-white shadow-sm select-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" className="stroke-white" fill="none" />
                <line x1="12" y1="6" x2="12" y2="18" stroke="#ce1126" strokeWidth="2.5" />
                <line x1="12" y1="10" x2="12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="12" cy="12" r="5" stroke="#ffffff" strokeWidth="1.5" />
              </svg>
              <div>
                <h4 className="font-serif font-extrabold text-rd-darkblue tracking-tight text-base">Educación Vial RD</h4>
                <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase font-bold">Guía de Conducción</p>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed font-light text-justify">
              Recurso educativo de educación vial enfocado en proveer materiales interactivos y cuestionarios de autoevaluación basados exclusivamente en el Manual del Conductor de Categoría 02.
            </p>
          </div>

          {/* Servicios */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-rd-darkblue text-sm uppercase tracking-wider border-b border-gray-200 pb-1.5">Unidades y Prácticas</h4>
            <ul className="space-y-2 text-xs text-gray-500 font-light">
              <li className="hover:text-rd-blue transition cursor-pointer" onClick={() => navigate("/manual")}>• Manual de Conducción</li>
              <li className="hover:text-rd-blue transition cursor-pointer" onClick={() => navigate("/senales")}>• Catálogo de Señales</li>
              <li className="hover:text-rd-blue transition cursor-pointer" onClick={() => navigate("/practica")}>• Modo de Práctica</li>
              <li className="hover:text-rd-blue transition cursor-pointer" onClick={() => navigate("/examen")}>• Simulador de Examen</li>
              <li className="hover:text-rd-blue transition cursor-pointer" onClick={() => navigate("/escuelas")}>• Directorio de Escuelas</li>
            </ul>
          </div>

          {/* Temáticas del Manual */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-rd-darkblue text-sm uppercase tracking-wider border-b border-gray-200 pb-1.5">Bloques de Estudio</h4>
            <ul className="space-y-2 text-xs text-gray-500 font-light">
              <li>• Bloque I: Requisitos para Conducción</li>
              <li>• Bloque II: El Vehículo y su Mecánica</li>
              <li>• Bloque III: Técnicas de Conducción</li>
              <li>• Bloque IV: Reglas y Normas Específicas</li>
            </ul>
          </div>

          {/* Aviso académico obligatorio */}
          <div className="space-y-3 bg-gray-150 p-5 rounded-xl border border-gray-200 self-start md:-mt-2">
            <h4 className="text-xs font-mono font-bold text-rd-darkblue uppercase tracking-wider">Aviso Informativo</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed text-justify font-light">
              Este sitio web se ha diseñado exclusivamente para fines de apoyo didáctico y guía de estudio basada en el manual de conducción general. No representa un portal oficial gubernamental.
            </p>
          </div>
        </div>

        {/* Derechos de Autor */}
        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[11px] text-gray-400 font-mono">
          <p>© {new Date().getFullYear()} Educación Vial RD. Todos los derechos reservados.</p>
          <p className="uppercase">Educación Vial y Guía del Manual del Conductor</p>
        </div>
      </footer>
    </div>
  );
}
