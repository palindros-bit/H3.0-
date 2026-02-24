import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  Users,
  Target,
  Shield,
  Activity,
  Globe,
  Cpu,
  Heart,
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  Newspaper,
  Calendar,
  Share2,
  Instagram,
  MapPin,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Scale,
  Thermometer,
  Zap
} from 'lucide-react';

// --- Types ---
interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

// --- Components ---

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/6/60/Escudo_de_la_Junta_de_Comunidades_de_Castilla-La_Mancha.svg" 
      alt="Junta de Comunidades de Castilla-La Mancha" 
      className="h-8 md:h-10 w-auto object-contain"
      referrerPolicy="no-referrer"
    />
    <div className="h-6 md:h-8 w-px bg-zinc-200"></div>
    <div className="flex items-baseline gap-0.5 font-display font-extrabold text-xl md:text-2xl tracking-tighter text-zinc-900">
      <span>h</span>
      <span className="relative inline-block">
        o
        <svg className="absolute -top-1 md:-top-1.5 left-0 w-full h-2 text-emerald-600" viewBox="0 0 24 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C7 4 17 4 20 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="text-emerald-600 ml-0.5">3.0</span>
    </div>
  </div>
);

const Section: React.FC<SectionProps> = ({ id, title, children, className = "" }) => (
  <section id={id} className={`py-24 ${className}`}>
    <div className="px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={`text-sm font-mono uppercase tracking-[0.3em] mb-12 border-l-2 pl-4 ${className.includes('bg-') && !className.includes('bg-white') && !className.includes('bg-zinc-50') ? 'text-white border-white' : 'text-emerald-600 border-emerald-600'}`}>
          {title}
        </h2>
        {children}
      </motion.div>
    </div>
  </section>
);

const NavItem: React.FC<{ href: string; label: string; onClick?: () => void }> = ({ href, label, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-sm font-medium text-zinc-500 hover:text-emerald-600 transition-colors uppercase tracking-widest"
  >
    {label}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dimensions = [
    {
      title: "Salud Participativa",
      desc: "Las personas como motor del cambio. Implicación activa de la ciudadanía en el cuidado de la salud.",
      icon: <Users className="w-5 h-5" />
    },
    {
      title: "Salud Personalizada",
      desc: "Evolución hacia la individualización basada en genética, clínica y factores sociales.",
      icon: <Activity className="w-5 h-5" />
    },
    {
      title: "Salud Poblacional",
      desc: "Enfoque integral 'One Health' conectando salud humana, ambiental y animal.",
      icon: <Globe className="w-5 h-5" />
    },
    {
      title: "Salud Preventiva",
      desc: "Cambio de paradigma: potenciar hábitos saludables y educación para evitar la enfermedad.",
      icon: <Shield className="w-5 h-5" />
    },
    {
      title: "Salud Perdurable",
      desc: "Sistema inclusivo y sostenible, preparado para los retos del futuro sin comprometer la equidad.",
      icon: <Heart className="w-5 h-5" />
    },
    {
      title: "Salud Predictiva",
      desc: "Uso de IA, gobernanza del dato y digitalización para anticiparse a la enfermedad.",
      icon: <Cpu className="w-5 h-5" />
    },
    {
      title: "Atención Integral",
      desc: "Superación de la fragmentación asistencial centrada en la dignidad de la persona.",
      icon: <Target className="w-5 h-5" />
    }
  ];

  const retos = [
    { text: "Envejecimiento progresivo de la población", icon: <TrendingUp className="w-4 h-4" /> },
    { text: "Baja densidad y dispersión territorial", icon: <MapPin className="w-4 h-4" /> },
    { text: "Aumento de la cronicidad y pluripatología", icon: <Activity className="w-4 h-4" /> },
    { text: "Gestión eficiente de recursos", icon: <BarChart3 className="w-4 h-4" /> },
    { text: "Exigencias de calidad y seguridad asistencial", icon: <ShieldCheck className="w-4 h-4" /> },
    { text: "Reducción de desigualdades en salud", icon: <Scale className="w-4 h-4" /> },
    { text: "Impacto del cambio climático", icon: <Thermometer className="w-4 h-4" /> },
    { text: "Transformación digital e IA", icon: <Zap className="w-4 h-4" /> }
  ];

  const news = [
    {
      date: "22 Feb 2026",
      title: "El Hospital de Talavera acoge el XXVI Curso de Actualización en Cirugía dedicado a la cirugía hepática y el trasplante",
      url: "https://www.castillalamancha.es/actualidad/notasdeprensa/el-hospital-de-talavera-acoge-el-xxvi-curso-de-actualizaci%C3%B3n-en-cirug%C3%ADa-dedicado-la-cirug%C3%ADa-hep%C3%A1tica"
    },
    {
      date: "21 Feb 2026",
      title: "Todos los centros de salud de la Gerencia de Tomelloso obtienen la acreditación IHAN en apoyo a la lactancia materna",
      url: "https://www.castillalamancha.es/actualidad/notasdeprensa/todos-los-centros-of-salud-de-la-gerencia-de-tomelloso-obtienen-la-acreditaci%C3%B3n-ihan-en-support-la"
    },
    {
      date: "20 Feb 2026",
      title: "El Gobierno de Castilla-La Mancha sitúa la humanización del dolor pediátrico como eje estratégico del modelo asistencial",
      url: "https://www.castillalamancha.es/actualidad/notasdeprensa/el-gobierno-de-castilla-la-mancha-sit%C3%BAa-la-humanizaci%C3%B3n-del-dolor-pedi%C3%A1trico-como-eje-estrat%C3%A9gico"
    },
    {
      date: "20 Feb 2026",
      title: "El Gobierno de Castilla-La Mancha pone en marcha un nuevo servicio telefónico para mejorar la accesibilidad al Programa de Detección Precoz de Cáncer de Mama",
      url: "https://www.castillalamancha.es/actualidad/notasdeprensa/el-gobierno-de-castilla-la-mancha-pone-en-marcha-un-nuevo-servicio-telef%C3%B3nico-para-mejorar-la"
    }
  ];

  const handleShare = (e: React.MouseEvent, title: string, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: title,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      alert('Enlace copiado al portapapeles');
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-zinc-100 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center">
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 ml-16">
            <NavItem href="#retos" label="Retos" />
            <NavItem href="#objetivos" label="Objetivos" />
            <NavItem href="#podcast" label="Podcast" />
            <NavItem href="#noticias" label="Noticias" />
            <NavItem href="#h30" label="H3.0" />
          </div>

          <div className="hidden md:flex ml-auto">
            <a
              href="#participa"
              className="bg-emerald-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition-all uppercase tracking-widest shadow-sm"
            >
              Participa
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 ml-auto" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 items-center">
              <NavItem href="#participa" label="Participa" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#retos" label="Retos" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#objetivos" label="Objetivos" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#podcast" label="Podcast" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#noticias" label="Noticias" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#h30" label="H3.0" onClick={() => setIsMenuOpen(false)} />
              <a
                href="https://participacion.castillalamancha.es/node/1936"
                className="w-full text-center bg-emerald-600 text-white py-4 rounded-xl font-bold"
              >
                PARTICIPAR AHORA
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Proceso Abierto
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-8">
            Construyendo el futuro de la salud en <span className="text-emerald-600">Castilla-La Mancha</span>.
          </h1>
          <p className="text-xl text-zinc-500 leading-relaxed mb-10">
            El Plan de Salud H3.0 es una apuesta por un sistema sanitario más moderno, humano y eficaz. Un modelo preventivo, innovador y centrado en ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#participa"
              className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group"
            >
              Participar en el proceso <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://sanidad.castillalamancha.es/ciudadanos/plan-de-salud-clm"
              target="_blank"
              rel="noreferrer"
              className="border border-zinc-200 text-zinc-600 px-8 py-4 rounded-2xl font-bold hover:bg-zinc-50 transition-all text-center"
            >
              Explorar el Plan
            </a>
          </div>
        </motion.div>
      </header>

      {/* Participa Section */}
      <Section id="participa" title="Participa">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-display font-bold mb-6">Tu voz es el motor del cambio.</h3>
            <p className="text-zinc-500 text-lg leading-relaxed mb-8">
              La Consejería de Sanidad anima a toda la ciudadanía a aportar ideas y perspectivas. Queremos construir entre todos un sistema preparado para los desafíos del futuro.
            </p>
            <div className="p-8 bg-zinc-50 rounded-3xl border border-zinc-100">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Users className="text-emerald-600" /> Proceso Bidireccional
              </h4>
              <p className="text-zinc-600 text-sm leading-relaxed">
                No eres solo un receptor de servicios, sino un agente activo en la toma de decisiones y el diseño de políticas públicas.
              </p>
              <a
                href="https://participacion.castillalamancha.es/node/1936"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-emerald-600 font-bold hover:underline"
              >
                Acceder a la plataforma de participación <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-emerald-50 rounded-[40px] overflow-hidden">
              <img
                src="https://picsum.photos/seed/health-clm/800/800"
                alt="Participación ciudadana"
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-zinc-100 max-w-xs">
              <p className="text-sm italic text-zinc-600">
                "Un sistema sanitario más moderno, humano, eficaz."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Retos Section */}
      <Section id="retos" title="Retos" className="bg-zinc-900 text-white rounded-[60px] my-12">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-4xl font-display font-bold mb-8">Desafíos estructurales para una nueva era.</h3>
            <p className="text-zinc-400 text-lg mb-12">
              Identificamos los factores clave que condicionan el diseño del Plan H3.0 y la evolución de nuestra sociedad.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {retos.map((reto, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 border border-white/10 rounded-xl hover:bg-white/5 transition-colors flex items-center gap-3"
              >
                <div className="text-emerald-500 shrink-0">
                  {reto.icon}
                </div>
                <p className="text-sm font-medium">{reto.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Objetivos Section */}
      <Section id="objetivos" title="Objetivos" className="bg-[#78a3c8] text-white rounded-[60px] my-12">
        <div className="max-w-4xl">
          <h3 className="text-4xl font-display font-bold mb-8 leading-tight">
            Proteger y promover la salud mediante un enfoque <span className="italic opacity-90">One Health</span>.
          </h3>
          <p className="text-white/80 text-xl mb-12">
            Entendemos la salud como un fenómeno complejo influido por determinantes sociales, ambientales, económicos y culturales.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold">Prevención</h4>
              <p className="text-white/70 text-sm">Sistema preventivo e innovador alineado con los desafíos actuales.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold">Ciudadanía</h4>
              <p className="text-white/70 text-sm">Centrado en las personas y en garantizar generaciones más saludables.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold">Sostenibilidad</h4>
              <p className="text-white/70 text-sm">Viabilidad del sistema a largo plazo sin comprometer la equidad.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* H3.0 / Dimensiones Section */}
      <Section id="h30" title="H3.0: Dimensiones">
        <div className="mb-16">
          <h3 className="text-4xl font-display font-bold mb-4">Siete dimensiones estratégicas.</h3>
          <p className="text-zinc-500 text-lg">El elemento vertebrador que nos acompaña hacia el nuevo modelo sanitario.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dimensions.map((dim, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 bg-white border border-zinc-100 rounded-[32px] shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center mb-6">
                {dim.icon}
              </div>
              <h4 className="text-xl font-display font-bold mb-3">{dim.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">{dim.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Principles Banner */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <div className="bg-emerald-600 rounded-[45px] p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-mono uppercase tracking-[0.3em] mb-8 opacity-80">Nuestros Principios</h3>
            <div className="flex flex-wrap gap-x-12 gap-y-6 text-2xl md:text-4xl font-display font-bold">
              <span>Equidad</span>
              <span className="opacity-50">Calidad</span>
              <span>Seguridad</span>
              <span className="opacity-50">Sostenibilidad</span>
              <span>Humanización</span>
            </div>
            <p className="mt-12 text-emerald-100 max-w-xl text-lg">
              Apostamos por una <span className="text-white font-bold">salud proactiva, participativa y basada en el conocimiento</span>.
            </p>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </div>

      {/* Podcast Section */}
      <Section id="podcast" title="Podcast" className="bg-[#78a3c8] text-white rounded-[60px] my-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-display font-bold mb-6">Escucha 'Castilla-La Mancha es Salud'.</h3>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Sigue nuestro podcast oficial para conocer de cerca las historias, innovaciones y protagonistas que están transformando la sanidad en nuestra región.
            </p>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-white/20 rounded-full text-xs font-bold text-white uppercase tracking-widest">
                Nuevos episodios semanalmente
              </div>
            </div>
          </div>
          <div className="w-full">
            <iframe 
              style={{ borderRadius: '24px' }}
              src="https://open.spotify.com/embed/show/1FhRBmAhUadyY4uLWTtHx8?utm_source=generator&theme=0" 
              width="100%" 
              height="352" 
              frameBorder="0" 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </Section>

      {/* Noticias Section */}
      <Section id="noticias" title="Noticias">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-4xl font-display font-bold mb-4">Actualidad</h3>
            <p className="text-zinc-500 text-lg">Mantente informado sobre las últimas novedades del Plan de Salud H3.0 y el sistema sanitario de Castilla-La Mancha.</p>
          </div>
          <a 
            href="https://sanidad.castillalamancha.es/saladeprensa/notas-de-prensa" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:underline group"
          >
            Ver todas las noticias <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {news.map((item, i) => (
            <motion.a
              key={i}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 5 }}
              className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all flex flex-col gap-4 group relative"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono uppercase tracking-wider">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </div>
                <button
                  onClick={(e) => handleShare(e, item.title, item.url)}
                  className="p-2 rounded-full hover:bg-white text-zinc-400 hover:text-emerald-600 transition-colors"
                  title="Compartir"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-lg font-display font-bold leading-snug group-hover:text-emerald-700 transition-colors pr-8">
                {item.title}
              </h4>
              <div className="mt-auto flex items-center gap-1 text-emerald-600 text-sm font-bold">
                Leer más <ChevronRight className="w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-zinc-50 py-24 px-6 md:px-12 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <Logo className="mb-6" />
            <p className="text-zinc-500 max-w-sm mb-8">
              Una iniciativa de la Consejería de Sanidad de Castilla-La Mancha para transformar nuestro sistema de salud.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/saludclm" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 hover:bg-emerald-600 hover:text-white transition-all"
                title="Instagram @saludclm"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest">Navegación</h5>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#participa" className="hover:text-emerald-600 transition-colors">Participa</a></li>
              <li><a href="#retos" className="hover:text-emerald-600 transition-colors">Retos</a></li>
              <li><a href="#objetivos" className="hover:text-emerald-600 transition-colors">Objetivos</a></li>
              <li><a href="#podcast" className="hover:text-emerald-600 transition-colors">Podcast</a></li>
              <li><a href="#noticias" className="hover:text-emerald-600 transition-colors">Noticias</a></li>
              <li><a href="#h30" className="hover:text-emerald-600 transition-colors">Dimensiones H3.0</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest">Contacto</h5>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>Consejería de Sanidad</li>
              <li>Castilla-La Mancha</li>
              <li><a href="https://participacion.castillalamancha.es/node/1936" className="text-emerald-600 font-bold">Plataforma de Participación</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between gap-4 text-xs text-zinc-400 uppercase tracking-widest">
          <p>© 2026 Plan de Salud H3.0 Castilla-La Mancha</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-900 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Accesibilidad</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
