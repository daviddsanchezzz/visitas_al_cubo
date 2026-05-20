import {
  ArrowRight,
  BadgeCheck,
  Brush,
  Check,
  ChevronRight,
  Clock3,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Users
} from "lucide-react";

const benefits = [
  {
    icon: Star,
    title: "Consigue mas resenas reales",
    description:
      "Pones el cubo en mesa o mostrador y activas opiniones reales justo en el momento de mayor satisfaccion."
  },
  {
    icon: Store,
    title: "Mejora tu visibilidad en Google",
    description:
      "Mas resenas de calidad mejoran tu posicion local y te hacen destacar frente a negocios similares."
  },
  {
    icon: QrCode,
    title: "Convierte cada punto fisico en captacion",
    description:
      "Cada mesa, barra o recepcion se transforma en un canal constante de reputacion y venta futura."
  },
  {
    icon: Brush,
    title: "Personalizado para tu marca",
    description:
      "Logo, nombre, mensaje y QR adaptados a tu estilo para que el cubo parezca parte de tu local."
  },
  {
    icon: Users,
    title: "Facil para cualquier cliente",
    description:
      "Escanear, puntuar y publicar. Sin apps ni friccion. Menos pasos, mas conversion."
  },
  {
    icon: Sparkles,
    title: "Perfecto para hosteleria y eventos",
    description:
      "Tambien funciona en caterings, ferias y acciones de marca donde necesitas impacto y recuerdo."
  }
];

const useCases = [
  {
    title: "Restaurantes y bares",
    copy: "Aumenta resenas al cierre de la experiencia en mesa.",
    tag: "Ticket medio + reputacion"
  },
  {
    title: "Caterings",
    copy: "Captura feedback y visibilidad en bodas, empresas y eventos.",
    tag: "Marca memorable"
  },
  {
    title: "Ferias",
    copy: "Lleva trafico del stand a Google y redes en segundos.",
    tag: "Lead instantaneo"
  },
  {
    title: "Eventos",
    copy: "Convierte asistentes satisfechos en recomendacion publica.",
    tag: "Mas prueba social"
  },
  {
    title: "Negocio local",
    copy: "Una pieza premium de mostrador para vender confianza diaria.",
    tag: "Visibilidad continua"
  }
];

const galleryItems = [
  {
    title: "Mesa de restaurante",
    subtitle: "Cubo QR junto al servicio para captar resenas al momento"
  },
  {
    title: "Mostrador de cafeteria",
    subtitle: "Diseño minimal con logo grabado en madera natural"
  },
  {
    title: "Stand de feria",
    subtitle: "Pieza visual de marca para dirigir trafico a Google"
  },
  {
    title: "Evento corporativo",
    subtitle: "Version personalizada para activacion y branding"
  }
];

const testimonials = [
  {
    name: "Casa Anita",
    role: "Restaurante",
    quote:
      "En pocas semanas pasamos de pedir resenas a tenerlas de forma natural en mesa. El cubo funciona y ademas queda espectacular.",
    score: "4,8"
  },
  {
    name: "In-Fusion Catering",
    role: "Catering",
    quote:
      "Nos llevamos el cubo a cada evento y multiplica la visibilidad de marca. Muy practico y super facil para el cliente.",
    score: "4,9"
  },
  {
    name: "Rock Fest BCN",
    role: "Evento",
    quote:
      "Conseguimos mas interaccion y comentarios reales durante la feria. Pieza premium y super personalizable.",
    score: "4,9"
  }
];

const faqs = [
  {
    question: "Se puede personalizar con mi logo?",
    answer:
      "Si. Grabamos tu logo, nombre comercial, QR y mensajes concretos para que la pieza represente fielmente tu marca."
  },
  {
    question: "Sirve para Google Reviews?",
    answer:
      "Si. Configuramos el QR para llevar directamente a tu ficha o accion objetivo y facilitar la publicacion de reseñas reales."
  },
  {
    question: "Cuanto tarda la produccion?",
    answer:
      "Normalmente entre 5 y 10 dias laborables segun volumen y nivel de personalizacion solicitado."
  },
  {
    question: "Puedo pedir varias unidades?",
    answer:
      "Claro. Trabajamos pedidos unitarios y tambien tiradas para cadenas, grupos de restauracion y activaciones de marca."
  },
  {
    question: "Se puede usar en eventos y ferias?",
    answer:
      "Totalmente. Es uno de los usos mas potentes para generar resenas, branding y captacion en espacios con mucho trafico."
  }
];

function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 175 50"
      className="h-10 w-auto"
      role="img"
      aria-label="Visitas al Cubo"
    >
      {/* Cara izquierda — tono medio visible sobre fondo oscuro */}
      <polygon points="2,13 22,25 22,48 2,37" fill="#7a4820" />
      {/* Cara superior */}
      <polygon points="22,2 42,13 22,25 2,13" fill="#f0e4b6" />
      {/* Cara derecha */}
      <polygon points="42,13 42,37 22,48 22,25" fill="#c8a030" />

      {/* Aristas en arena claro para que sean visibles sobre el fondo oscuro */}
      <polygon
        points="22,2 42,13 42,37 22,48 2,37 2,13"
        fill="none"
        stroke="#f2eadf"
        strokeWidth="0.7"
        strokeOpacity="0.35"
        strokeLinejoin="round"
      />
      <line x1="22" y1="25" x2="42" y2="13" stroke="#f2eadf" strokeWidth="0.7" strokeOpacity="0.35" />
      <line x1="22" y1="25" x2="2"  y2="13" stroke="#f2eadf" strokeWidth="0.7" strokeOpacity="0.35" />
      <line x1="22" y1="25" x2="22" y2="48" stroke="#f2eadf" strokeWidth="0.7" strokeOpacity="0.35" />

      {/* VISITAS³ */}
      <text
        x="52" y="30"
        fontFamily="'Sora', Arial, sans-serif"
        fontWeight="800"
        fontSize="20"
        fill="#e8c040"
        letterSpacing="0.5"
      >VISITAS³</text>

      {/* AL CUBO */}
      <text
        x="53" y="45"
        fontFamily="'Sora', Arial, sans-serif"
        fontWeight="400"
        fontSize="13"
        fill="#ffffff"
        letterSpacing="7"
      >AL CUBO</text>
    </svg>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-grain text-espresso">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-espresso/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <a href="#inicio" className="flex-shrink-0">
            <Logo />
          </a>

          <div className="hidden items-center gap-6 text-sm font-semibold text-sand/80 md:flex">
            <a href="#beneficios" className="transition hover:text-wood">Beneficios</a>
            <a href="#personalizacion" className="transition hover:text-wood">Personalizacion</a>
            <a href="#casos" className="transition hover:text-wood">Casos de uso</a>
            <a href="#faq" className="transition hover:text-wood">FAQ</a>
          </div>

          <a
            href="https://wa.me/34600000000?text=Hola%20Visitas%20al%20Cubo%2C%20quiero%20informacion"
            className="inline-flex items-center gap-2 rounded-full bg-wood px-4 py-2 text-sm font-bold text-espresso transition hover:bg-sand"
          >
            WhatsApp
            <ChevronRight className="h-4 w-4" />
          </a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:px-8 md:pt-16">
          <div className="flex flex-col justify-center">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-amber-950/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-walnut">
              <BadgeCheck className="h-4 w-4" />
              Personalizado · Premium · Ideal para Google Reviews
            </span>

            <h1 className="font-heading text-4xl font-extrabold leading-tight text-espresso md:text-6xl">
              Mas reseñas reales.
              <br />
              Mas confianza.
              <br />
              Mas ventas.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-amber-950/80">
              El cubo de madera QR que convierte cada mesa y mostrador en una oportunidad de visibilidad. Tu clave para
              destacar en Google con un gesto sencillo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#presupuesto"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-ivory shadow-card transition hover:bg-walnut"
              >
                Pedir presupuesto
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/34600000000?text=Quiero%20mi%20cubo%20QR%20personalizado"
                className="inline-flex items-center gap-2 rounded-full border border-amber-950/20 bg-white/70 px-6 py-3 text-sm font-bold text-espresso transition hover:border-amber-950/40"
              >
                Hablar por WhatsApp
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 text-sm text-amber-950/75 sm:grid-cols-3">
              <div className="rounded-2xl border border-amber-950/10 bg-white/70 px-4 py-3">
                <p className="font-heading text-xl font-extrabold text-espresso">+11k</p>
                <p>Seguidores en Instagram</p>
              </div>
              <div className="rounded-2xl border border-amber-950/10 bg-white/70 px-4 py-3">
                <p className="font-heading text-xl font-extrabold text-espresso">100%</p>
                <p>Madera natural premium</p>
              </div>
              <div className="rounded-2xl border border-amber-950/10 bg-white/70 px-4 py-3">
                <p className="font-heading text-xl font-extrabold text-espresso">24h</p>
                <p>Respuesta comercial rapida</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-wood/35 via-sand/40 to-ember/20 blur-2xl" />
            <div className="rounded-[2rem] border border-amber-950/10 bg-ivory/80 p-4 shadow-card backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="wood-tile relative min-h-[360px] rounded-3xl border border-amber-950/10 bg-gradient-to-br from-[#f0d7b7] to-[#d5a977] p-6 shadow-soft">
                  <span className="inline-flex rounded-full bg-ivory/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-espresso">
                    Mockup hero · Cubo QR personalizado
                  </span>
                  <div className="mt-6 w-40 rounded-2xl border border-amber-950/20 bg-walnut/95 p-4 text-center text-ivory shadow-soft">
                    <QrCode className="mx-auto h-14 w-14" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em]">Escanea</p>
                  </div>
                  <div className="absolute bottom-6 right-6 rounded-2xl border border-amber-950/15 bg-ivory/90 px-4 py-3 text-right">
                    <p className="font-heading text-2xl font-black">34,50 EUR</p>
                    <p className="text-xs font-semibold text-amber-900/70">Personalizado desde 1 unidad</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-3xl border border-amber-950/10 bg-white/75 p-5 shadow-soft">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-walnut">Como funciona</p>
                    <p className="font-heading text-xl font-black">Escanea el QR</p>
                    <p className="font-heading text-xl font-black">Puntua el servicio</p>
                    <p className="font-heading text-xl font-black">Obten reseñas reales</p>
                  </div>
                  <div className="rounded-3xl border border-amber-950/10 bg-espresso p-5 text-ivory shadow-soft">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-100/80">Microcopy de confianza</p>
                    <p className="mt-2 text-sm">
                      Hecho en madera premium. Diseño artesanal. Funciona en hosteleria, retail y eventos.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-amber-950/10 bg-white/80 p-5 shadow-soft">
                    <p className="text-sm font-semibold text-amber-950/70">"Mas visibilidad, mas confianza, mas clientes"</p>
                    <div className="mt-3 flex items-center gap-1 text-amber-700">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="beneficios" className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Beneficios principales</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold md:text-4xl">La forma mas simple de mejorar tu presencia local</h2>
            </div>
            <p className="max-w-xl text-sm text-amber-950/75">
              Diseñado para captar reseñas sin esfuerzo y convertir clientes satisfechos en nuevas ventas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-3xl border border-amber-950/10 bg-white/70 p-6 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-walnut">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-amber-950/75">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="rounded-[2rem] border border-amber-950/10 bg-gradient-to-br from-white/80 to-sand/70 p-8 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Como funciona</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold">En 3 pasos, sin complicaciones</h2>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["1", "Escanea el QR", "El cliente usa su movil y accede directo a la accion."],
                ["2", "Puntua el servicio", "Deja su valoracion en segundos, justo tras la experiencia."],
                ["3", "Mejora tu reputacion", "Recibes reseñas reales que impulsan visibilidad y conversion."]
              ].map(([step, title, text]) => (
                <div key={step} className="rounded-3xl border border-amber-950/10 bg-ivory px-5 py-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-espresso font-heading text-sm font-extrabold text-ivory">
                    {step}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-amber-950/75">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="personalizacion" className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-amber-950/10 bg-white/70 p-8 shadow-soft">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Personalizacion</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">Tu cubo, tu marca, tu mensaje</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-amber-950/80">
                Disenamos cada cubo para integrarse en tu local o evento con acabados premium y presencia de marca real.
              </p>
              <ul className="mt-6 grid gap-3 text-sm font-semibold text-amber-950/85 sm:grid-cols-2">
                {[
                  "Logo grabado",
                  "Nombre del negocio",
                  "QR integrado",
                  "Mensajes personalizados",
                  "Versiones para restauracion",
                  "Versiones para ferias y caterings"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 rounded-xl bg-sand/70 px-3 py-2">
                    <Check className="h-4 w-4 text-walnut" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="wood-tile rounded-3xl border border-amber-950/10 bg-gradient-to-br from-[#f0d2aa] to-[#d9aa76] p-6 shadow-soft">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Mockup de personalizacion</p>
                <p className="mt-3 font-heading text-2xl font-black">Logo + QR + claim grabado</p>
              </div>
              <div className="rounded-3xl border border-amber-950/10 bg-espresso p-6 text-ivory shadow-soft">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-100/80">Preparado para escalar</p>
                <p className="mt-3 text-sm leading-relaxed">
                  Estructura pensada para ampliar a catalogo, packs por volumen y venta ecommerce.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="casos" className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Casos de uso</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold">Una pieza fisica util para cada contexto</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {useCases.map((item) => (
              <article key={item.title} className="rounded-3xl border border-amber-950/10 bg-white/70 p-5 shadow-soft">
                <p className="inline-flex rounded-full bg-sand px-3 py-1 text-xs font-bold uppercase tracking-wide text-walnut">
                  {item.tag}
                </p>
                <h3 className="mt-4 font-heading text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm text-amber-950/75">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Galeria / Mockups</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">El cubo en contexto real</h2>
            </div>
            <p className="max-w-md text-sm text-amber-950/75">Placeholders descriptivos listos para sustituir por fotos reales de producto.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {galleryItems.map((item, index) => (
              <article
                key={item.title}
                className="wood-tile relative overflow-hidden rounded-[1.75rem] border border-amber-950/10 bg-gradient-to-br from-[#f0d8b8] via-[#e9c18f] to-[#d29a63] p-6 shadow-soft"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Mockup {index + 1}</p>
                <h3 className="mt-3 font-heading text-2xl font-black text-espresso">{item.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-amber-950/80">{item.subtitle}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="rounded-[2rem] border border-amber-950/10 bg-white/75 p-8 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">Prueba social</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold">Mas visibilidad. Mas confianza. Mas clientes.</h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-amber-950/10 bg-sand/70 p-5">
                <p className="font-heading text-3xl font-black">+37%</p>
                <p className="text-sm text-amber-950/75">Incremento medio estimado de reseñas en negocios activos</p>
              </div>
              <div className="rounded-2xl border border-amber-950/10 bg-sand/70 p-5">
                <p className="font-heading text-3xl font-black">+29%</p>
                <p className="text-sm text-amber-950/75">Mejora de conversion en clientes nuevos por reputacion local</p>
              </div>
              <div className="rounded-2xl border border-amber-950/10 bg-sand/70 p-5">
                <p className="font-heading text-3xl font-black">3 seg</p>
                <p className="text-sm text-amber-950/75">Tiempo aproximado para iniciar la accion con el QR</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="rounded-2xl border border-amber-950/10 bg-ivory p-5">
                  <p className="font-heading text-lg font-extrabold">{testimonial.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-900/70">{testimonial.role}</p>
                  <p className="mt-3 text-sm text-amber-950/80">"{testimonial.quote}"</p>
                  <p className="mt-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-walnut">
                    <Star className="h-3.5 w-3.5 fill-current" /> {testimonial.score} en Google
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="presupuesto" className="mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-amber-950/10 bg-espresso p-8 text-ivory shadow-card md:p-12">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-wood/30 blur-3xl" />
            <div className="absolute -bottom-14 -left-12 h-44 w-44 rounded-full bg-ember/30 blur-3xl" />

            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-100/80">CTA final</p>
              <h2 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold leading-tight md:text-5xl">
                Convierte tus mesas en reseñas reales y ventas desde esta semana
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-amber-100/85">
                Te ayudamos a definir el diseño perfecto para tu negocio y te enviamos propuesta en menos de 24h.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/34600000000?text=Hola%2C%20quiero%20presupuesto%20para%20mis%20cubos%20QR"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-espresso transition hover:bg-sand"
                >
                  Hablar por WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href="mailto:hola@visitasalcubo.com?subject=Solicitud%20de%20presupuesto%20-%20Visitas%20al%20Cubo"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-100/30 px-6 py-3 text-sm font-bold text-ivory transition hover:border-amber-100/60"
                >
                  Pedir presupuesto ahora
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 grid gap-3 text-xs font-semibold text-amber-100/85 sm:grid-cols-3">
                <p className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Acabado premium artesanal
                </p>
                <p className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" /> Produccion flexible por volumen
                </p>
                <p className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4" /> Asesoria de personalizacion incluida
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto w-full max-w-7xl px-5 pb-20 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-walnut">FAQ</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold">Preguntas frecuentes</h2>

          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-amber-950/10 bg-white/70 p-5 shadow-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold">
                  {faq.question}
                  <span className="rounded-full bg-sand p-1 transition group-open:rotate-180">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm text-amber-950/80">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-950/10 bg-white/50">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-amber-950/75 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-semibold">Visitas al Cubo - Cubos de madera QR personalizados para negocios que quieren vender mas.</p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wide">
            <span className="rounded-full bg-sand px-3 py-1">Personalizado</span>
            <span className="rounded-full bg-sand px-3 py-1">Premium</span>
            <span className="rounded-full bg-sand px-3 py-1">Google Reviews</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
