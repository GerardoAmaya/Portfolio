import type { Locale } from "@/i18n/routing";

/** Tipo de proyecto, para los filtros de /projects. Un proyecto puede tener varios. */
export type ProjectCategory = "ai" | "fullstack" | "backend" | "frontend";

export const PROJECT_CATEGORIES: ProjectCategory[] = ["ai", "fullstack", "backend", "frontend"];

/** Un tramo del resumen: una frase y de 3 a 4 viñetas cortas */
export type BriefSection = { lead: string; points: string[] };

/**
 * Resumen escaneable de un caso de estudio largo. Sale solo del texto completo
 * del mismo proyecto, con sus cifras tal cual; `**...**` las resalta.
 * src/data/projects.test.ts vigila los largos y que no aparezcan cifras nuevas.
 */
export type CaseBrief = {
  /** Una frase de 30 palabras como mucho */
  problem: string;
  solution: BriefSection;
  outcome: BriefSection;
};

export type Project = {
  slug: string;
  categories: ProjectCategory[];
  year: string;
  /** Fecha ISO del último cambio real al caso de estudio; alimenta el sitemap */
  updatedAt: string;
  cover: string;
  stack: string[];
  videoUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  /** Enlaces adicionales al repo y a la demo (por ejemplo, un bot), con su etiqueta por idioma */
  extraLinks?: { href: string; label: Record<Locale, string> }[];
  /**
   * Acceso de prueba a la demo, para que quien visita no se quede en el login.
   * Solo para cuentas de solo lectura cuya contraseña ya es pública.
   */
  demoLogin?: { hint: Record<Locale, string>; password: string };
  /**
   * Capturas del carrusel del caso de estudio, en orden. Si hay, ocupan el lugar
   * de la portada en esa página; la portada sigue en las tarjetas.
   */
  /** `animated`: WebP o GIF animado; se sirve tal cual, sin pasar por el optimizador */
  gallery?: {
    src: string;
    alt: Record<Locale, string>;
    animated?: boolean;
    /** Video MP4 de la diapositiva; `src` es entonces su póster */
    video?: string;
  }[];
  featured?: boolean;
  i18n: Record<
    Locale,
    {
      title: string;
      tagline: string;
      role: string;
      problem: string;
      solution: string;
      outcome: string;
    }
  >;
  /**
   * Resumen para los casos largos: las tarjetas muestran esto y el texto
   * completo de `i18n` queda detrás de «Leer el caso completo». `i18n` no se
   * recorta porque también es lo que sabe el asistente (lib/ask/context.ts).
   */
  brief?: Record<Locale, CaseBrief>;
};

export const projects: Project[] = [
  {
    slug: "dental-care-ai",
    categories: ["ai", "fullstack"],
    year: "2026",
    updatedAt: "2026-12-02",
    cover: "/projects/dental-care-ai-portada.webp",
    // Videos grabados de la demo en vivo, a 30 fps
    gallery: [
      {
        src: "/projects/dental-care-ai-landing-poster.webp",
        video: "/projects/dental-care-ai-landing.mp4",
        alt: {
          es: "La portada: un dictado marca los hallazgos en la boca 3D y suma el presupuesto, y la IA lee una radiografía",
          en: "The home page: a dictation marks findings on the 3D mouth and adds up the quote, then the AI reads a radiograph",
        },
      },
      {
        src: "/projects/dental-care-ai-dictado-poster.webp",
        video: "/projects/dental-care-ai-dictado.mp4",
        alt: {
          es: "Dictado: el dentista escribe lo que ve y la IA propone cuatro hallazgos con las palabras que los respaldan",
          en: "Dictation: the dentist types what they see and the AI proposes four findings with the words behind each one",
        },
      },
      {
        src: "/projects/dental-care-ai-radiografia-poster.webp",
        video: "/projects/dental-care-ai-radiografia.mp4",
        alt: {
          es: "La IA lee una panorámica sintética, encuentra 2 de 3 caries ocultas sin falsas alarmas y lo deja para confirmar",
          en: "The AI reads a synthetic panoramic, finds 2 of 3 hidden caries with no false alarms and leaves it to confirm",
        },
      },
      {
        src: "/projects/dental-care-ai-boca-3d-poster.webp",
        video: "/projects/dental-care-ai-boca-3d.mp4",
        alt: {
          es: "La boca en 3D, generada en código: cada etiqueta resalta su pieza y la cámara gira a las vistas rápidas",
          en: "The mouth in 3D, generated in code: each label highlights its tooth and the camera turns to the quick views",
        },
      },
      {
        src: "/projects/dental-care-ai-expediente.webp",
        alt: {
          es: "El expediente: odontograma 2D con atajos de teclado, el historial de la pieza y el presupuesto",
          en: "The patient record: a keyboard-first 2D odontogram, the tooth's history and the running quote",
        },
      },
      {
        src: "/projects/dental-care-ai-movil.webp",
        alt: {
          es: "El link del paciente en el celular: su plan con el total, cada tratamiento en palabras simples y la etapa por firmar",
          en: "The patient link on a phone: the plan total, each treatment in plain words and the stage ready to sign",
        },
      },
      {
        src: "/projects/dental-care-ai-presentacion.webp",
        alt: {
          es: "En el sillón, el plan a pantalla completa, un tratamiento a la vez",
          en: "In the chair, the plan goes full screen, one treatment at a time",
        },
      },
      {
        src: "/projects/dental-care-ai-panel.webp",
        alt: {
          es: "El panel de la clínica: consultas, lo firmado y lo cobrado por mes, y la aceptación de planes",
          en: "The clinic dashboard: visits, money signed and collected per month, and plan acceptance",
        },
      },
      {
        src: "/projects/dental-care-ai-inicio.webp",
        alt: {
          es: "El inicio de la clínica: a quién dar seguimiento hoy y la lista de pacientes con el estado de su plan",
          en: "The clinic home: who to follow up today and the patient list with each plan's status",
        },
      },
    ],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Claude AI",
      "three.js",
      "Stripe",
      "Google Cloud Run",
      "Terraform",
    ],
    repoUrl: "https://github.com/GerardoAmaya/dental-care-ai",
    liveUrl: "https://web-548809583346.us-east1.run.app",
    featured: true,
    i18n: {
      es: {
        title: "Dental Care AI",
        tagline:
          "Software para clínicas dentales asistido por IA: la consulta se vuelve un plan de tratamiento que el paciente entiende, firma y paga desde su celular.",
        role: "Fullstack Software AI Engineer",
        problem:
          "En una clínica dental pequeña el plan vive en la cabeza del dentista y en una ficha de papel. El paciente se va con un número y una idea vaga de qué está pagando, y por eso los planes se posponen. La clínica, a su vez, no sabe cuántos planes se aceptan ni cuánto trabajo aceptado sigue sin hacerse. Proyecto de portafolio: todos los pacientes son ficticios.",
        solution:
          "La regla es que la IA propone y el dentista confirma: nada de lo que dice el modelo llega al expediente sin que el dentista lo revise. El dentista dicta lo que ve y Claude lo convierte en hallazgos con salida estructurada, en streaming y validados otra vez contra el catálogo FDI; lo ambiguo queda como «no entendido». También lee una radiografía panorámica y sugiere caries, marcadas como sugerencia y nunca como diagnóstico. Los hallazgos son eventos inmutables (un trigger rechaza UPDATE y DELETE incluso al dueño de la tabla), y el odontograma 2D, la boca en 3D y la línea de tiempo son proyecciones de esos eventos. Los dientes 3D se generan en código, sin modelos que licenciar ni descargar. Cada clínica queda aislada dos veces: un filtro explícito en cada consulta y row level security forzada en PostgreSQL, con un rol de API que no puede saltársela. El paciente recibe un link por WhatsApp, confirma su fecha de nacimiento, ve su boca en 3D y cada tratamiento explicado en palabras simples, firma cada etapa (PDF sellado con PAdES) y la paga con Stripe Checkout en modo de prueba; el dinero se guarda en centavos enteros. Monorepo con Next.js 16 y NestJS 12 en Cloud Run, Prisma 7, PostgreSQL en Neon e infraestructura con Terraform.",
        outcome:
          "En línea en Cloud Run, en español e inglés, con tema claro y oscuro. El dictado acertó 12 de 12 casos de prueba (dos fuera del catálogo y uno con inyección de prompt), con una mediana de 2.1 s. En panorámicas sintéticas la IA encontró 19 de 24 caries ocultas en el nivel difícil y 24 de 24 en el fácil, sin falsas alarmas; son imágenes sintéticas y no radiografías reales, y así se dice. La boca 3D pesa 0 bytes de modelos y 241 KB comprimidos de three.js, que se cargan solo donde se usan, y se ve en unos 2.0 s en un celular con la CPU 4 veces más lenta. La portada carga en 0.5 a 0.6 s. Cada push corre 117 pruebas unitarias, 87 de API contra PostgreSQL con RLS y 48 en navegador, y cada categoría del OWASP Top 10 tiene su control y su prueba. Las decisiones con alternativas reales quedan escritas en 19 ADR.",
      },
      en: {
        title: "Dental Care AI",
        tagline:
          "AI-assisted software for dental clinics: the visit becomes a treatment plan the patient understands, signs and pays for from their phone.",
        role: "Fullstack Software AI Engineer",
        problem:
          "In a small dental clinic the plan lives in the dentist's head and on a paper chart. The patient leaves with a number and a vague idea of what it pays for, which is why plans get postponed. The clinic, in turn, has no view of how many plans get accepted or how much accepted work is still undone. Portfolio project: every patient is fictitious.",
        solution:
          'The rule is that the AI proposes and the dentist confirms: nothing the model says reaches the record until the dentist checks it. The dentist dictates what they see and Claude turns it into findings with structured output, streamed and checked again against the FDI catalog; anything ambiguous lands in "not understood". It also reads a panoramic radiograph and suggests caries, labeled as a suggestion and never a diagnosis. Findings are immutable events (a trigger refuses UPDATE and DELETE even for the table owner), and the 2D odontogram, the 3D mouth and the timeline are projections of those events. The 3D teeth are generated in code, with no models to license or download. Each clinic is isolated twice: an explicit filter in every query and row level security forced in PostgreSQL, with an API role that cannot bypass it. The patient gets a WhatsApp link, confirms their birth date, sees their mouth in 3D and every treatment in plain words, signs each stage (PDF sealed with PAdES) and pays it through Stripe Checkout in test mode; money is stored in integer cents. A monorepo with Next.js 16 and NestJS 12 on Cloud Run, Prisma 7, PostgreSQL on Neon and infrastructure in Terraform.',
        outcome:
          "Live on Cloud Run, in Spanish and English, with light and dark themes. Dictation got 12 of 12 test cases exactly right (two out of catalog and one prompt injection), with a median of 2.1 s. On synthetic panoramics the AI found 19 of 24 hidden caries in the hard tier and 24 of 24 in the easy one, with no false alarms; they are synthetic images, not real radiographs, and it says so. The 3D mouth weighs 0 bytes of models and 241 KB gzipped of three.js, loaded only where it is used, and shows in about 2.0 s on a phone with the CPU slowed 4x. The home page loads in 0.5 to 0.6 s. Every push runs 117 unit tests, 87 API tests against PostgreSQL with RLS and 48 browser runs, and every OWASP Top 10 category has its control and its test. Decisions with real alternatives are written down in 19 ADRs.",
      },
    },
    brief: {
      es: {
        problem:
          "El plan vive en la cabeza del dentista: el paciente se va con un número que no entiende y la clínica no sabe cuántos planes se aceptan.",
        solution: {
          lead: "La IA propone y el dentista confirma: Claude convierte el dictado en hallazgos y lee la radiografía, pero nada entra al expediente sin revisión.",
          points: [
            "Hallazgos como eventos inmutables; el odontograma 2D y la boca 3D son proyecciones.",
            "Dientes 3D generados en código: cero modelos que licenciar o descargar.",
            "Cada clínica aislada dos veces: filtro en la API y row level security.",
            "El paciente ve su plan en el celular, firma con PAdES y paga con Stripe.",
          ],
        },
        outcome: {
          lead: "En línea en Cloud Run, en español e inglés, con cada cifra medida y sus límites dichos.",
          points: [
            "Dictado: **12 de 12** casos exactos, con una mediana de **2.1 s**.",
            "Panorámicas sintéticas: **19 de 24** caries en el nivel difícil, sin falsas alarmas.",
            "La boca 3D: **0 bytes** de modelos y unos **2.0 s** en un celular lento.",
            "**117** pruebas unitarias, **87** de API y **48** en navegador en cada push.",
          ],
        },
      },
      en: {
        problem:
          "The plan lives in the dentist's head: the patient leaves with a number they don't understand, and the clinic can't tell how many plans get accepted.",
        solution: {
          lead: "The AI proposes and the dentist confirms: Claude turns dictation into findings and reads the radiograph, but nothing reaches the record unchecked.",
          points: [
            "Findings are immutable events; the 2D odontogram and 3D mouth are projections.",
            "3D teeth generated in code: zero models to license or download.",
            "Each clinic isolated twice: a filter in the API and row level security.",
            "The patient sees the plan on their phone, signs with PAdES and pays with Stripe.",
          ],
        },
        outcome: {
          lead: "Live on Cloud Run, in Spanish and English, with every figure measured and its limits stated.",
          points: [
            "Dictation: **12 of 12** cases exact, with a median of **2.1 s**.",
            "Synthetic panoramics: **19 of 24** caries found in the hard tier, no false alarms.",
            "The 3D mouth: **0 bytes** of models and about **2.0 s** on a slow phone.",
            "**117** unit tests, **87** API tests and **48** browser runs on every push.",
          ],
        },
      },
    },
  },
  {
    slug: "airspace-wear",
    categories: ["fullstack", "frontend", "ai"],
    year: "2026",
    updatedAt: "2026-12-02",
    cover: "/projects/airspace-wear-portada.webp",
    // Las tres primeras son videos grabados del sitio en vivo, a 30 fps; el carrito, captura del sitio en vivo
    gallery: [
      {
        src: "/projects/airspace-wear-home-poster.webp",
        video: "/projects/airspace-wear-home.mp4",
        alt: {
          es: "La portada: el Jordan 4 Travis Scott en 3D, con su secuencia cinematográfica",
          en: "The home page: the Jordan 4 Travis Scott in 3D, with its cinematic sequence",
        },
      },
      {
        src: "/projects/airspace-wear-producto-3d-poster.webp",
        video: "/projects/airspace-wear-producto-3d.mp4",
        alt: {
          es: "Ficha de producto: el modelo 3D gira en su plataforma al arrastrarlo",
          en: "Product page: the 3D model turns on its platform as you drag it",
        },
      },
      {
        src: "/projects/airspace-wear-hangar-poster.webp",
        video: "/projects/airspace-wear-hangar.mp4",
        alt: {
          es: "Hangar 360°: un avatar animado se prueba el par y la ropa que elijas",
          en: "Hangar 360°: an animated avatar tries on the pair and apparel you pick",
        },
      },
      {
        src: "/projects/airspace-wear-carrito-stripe.webp",
        alt: {
          es: "El carrito con la tarjeta de prueba de Stripe lista para copiar: se paga con Stripe Checkout en modo de prueba",
          en: "The cart with the Stripe test card ready to copy: payment runs through Stripe Checkout in test mode",
        },
      },
      {
        src: "/projects/airspace-wear-estilista.webp",
        alt: {
          es: "El estilista con IA vive en el robot: recomienda productos del catálogo y cuenta cómo van tus pedidos",
          en: "The AI stylist lives in the robot: it recommends catalog products and tells you how your orders are doing",
        },
      },
      {
        src: "/projects/airspace-wear-destacados.webp",
        alt: {
          es: "Destacados de la temporada: cada par se abre para verlo en 3D",
          en: "Season highlights: every pair opens to be seen in 3D",
        },
      },
      {
        src: "/projects/airspace-wear-ropa.webp",
        alt: {
          es: "Ropa para combinar con los pares, también en 3D",
          en: "Apparel to match the pairs, also in 3D",
        },
      },
      {
        src: "/projects/airspace-wear-balones.webp",
        alt: {
          es: "Los balones oficiales de 5 Mundiales en una banda que se arrastra",
          en: "The official balls of 5 World Cups on a draggable belt",
        },
      },
      {
        src: "/projects/airspace-wear-club.webp",
        alt: {
          es: "AIRSPACE Club: cuenta para guardar favoritos, seguir pedidos y enterarse primero",
          en: "AIRSPACE Club: an account to save favorites, track orders and hear first",
        },
      },
      {
        src: "/projects/airspace-wear-movil.webp",
        alt: {
          es: "En el celular: portada, ficha de producto y Hangar 360°",
          en: "On phones: home, product page and Hangar 360°",
        },
      },
    ],
    stack: [
      "Next.js",
      "React Three Fiber",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Claude AI",
      "Better Auth",
      "Stripe",
      "GSAP",
      "Vercel",
    ],
    repoUrl: "https://github.com/GerardoAmaya/airspace-wear",
    liveUrl: "https://airspace-wear-web.vercel.app",
    featured: true,
    i18n: {
      es: {
        title: "AIRSPACE Wear",
        tagline:
          "Tienda multimarca de tenis, ropa y balones construida alrededor del 3D: giras cada producto, lo pones en tu cuarto con realidad aumentada, vistes un avatar 360°, le preguntas a un estilista con IA y pagas con Stripe.",
        role: "Fullstack Software AI Engineer · 3D Web",
        problem:
          "Una foto plana no dice cómo se ve un tenis desde atrás, a tamaño real o puesto con el resto del outfit. El reto era una tienda donde el producto se pueda tocar: girarlo, verlo en tu espacio y probártelo, sin que el 3D vuelva lenta la página ni secuestre el scroll, y que funcione igual en un celular modesto.",
        solution:
          "Fichas de producto en 3D con React Three Fiber: secuencias que corren solas, puntos de interés alcanzables con teclado y modelos que giran al arrastrarlos o con las flechas. Realidad aumentada con model-viewer (WebXR en Android, Quick Look en iOS, a tamaño real). El Hangar 360° viste un avatar animado de Mixamo con el par y la ropa compatible. Compra completa con Stripe Checkout en modo de prueba: el navegador solo manda producto, talla y cantidad; la API pone cada precio desde la base de datos, crea el pedido y la sesión de Stripe, y un webhook firmado lo marca como pagado, sin cobrar dos veces. Cada pedido tiene número de rastreo y una línea de tiempo de 5 pasos en «Mis pedidos», y solo su dueño puede leerlo. El estilista con IA (Claude) vive en un robot flotante: recomienda solo productos del catálogo, te cuenta cómo van tus pedidos si iniciaste sesión, responde en tu idioma y tiene una demo guionada sin conexión. Monorepo con API en NestJS, Prisma y PostgreSQL y contratos zod compartidos.",
        outcome:
          "En línea en Vercel: catálogo de 81 productos (sneakers, tacos, ropa y balones) con búsqueda, filtros, orden y carrito; inicio de sesión con Google (Better Auth) y pago con la tarjeta de prueba 4242 de Stripe, que el carrito muestra lista para copiar. No se cobra dinero real: la API rechaza llaves de producción. Pasó una revisión de seguridad contra el OWASP Top 10 y el OWASP API Security Top 10: Content Security Policy, CORS solo para la web, límites por IP y por usuario, y pruebas de regresión para precios alterados, la firma del webhook y la idempotencia. Todo en español e inglés, con tema claro y oscuro sin destello al cargar. El movimiento respeta «reducir movimiento» y tiene un modo ligero para equipos modestos. Los modelos 3D pasan por un pipeline propio (gltf-transform, meshoptimizer) y cada recurso de terceros está acreditado con su licencia.",
      },
      en: {
        title: "AIRSPACE Wear",
        tagline:
          "A multi-brand store for sneakers, apparel and soccer balls, built around 3D: turn every product in your hand, place it in your room with AR, dress a 360° avatar, ask an AI stylist what to wear and pay with Stripe.",
        role: "Fullstack Software AI Engineer · 3D Web",
        problem:
          "A flat photo can't tell you how a sneaker looks from behind, at real size or with the rest of your outfit. The challenge was a store where the product can be handled: turned, seen in your space and tried on, without 3D slowing the page down or hijacking the scroll, and working just as well on a modest phone.",
        solution:
          '3D product pages with React Three Fiber: cinematic sequences that play on their own, hotspots you can reach by keyboard and models you turn by dragging or with the arrow keys. AR with model-viewer (WebXR on Android, Quick Look on iOS, at real size). Hangar 360° dresses an animated Mixamo avatar in the pair and compatible apparel. A full purchase with Stripe Checkout in test mode: the browser only sends product, size and quantity; the API prices every line from the database, creates the order and the Stripe session, and a signed webhook marks it paid, never charging twice. Every order gets a tracking number and a 5-step timeline in "My orders", and only its owner can read it. The AI stylist (Claude) lives in a floating robot: it recommends catalog products only, tells you how your orders are doing when you are signed in, answers in your language and has a scripted demo offline. A monorepo with a NestJS, Prisma and PostgreSQL API and shared zod contracts.',
        outcome:
          "Live on Vercel: a catalog of 81 products (sneakers, cleats, apparel and balls) with search, filters, sorting and a cart; Google sign-in (Better Auth) and payment with Stripe's 4242 test card, which the cart shows ready to copy. No real money moves: the API refuses live keys. It passed a security review against the OWASP Top 10 and the OWASP API Security Top 10: a Content Security Policy, CORS limited to the web, per-IP and per-user rate limits, and regression tests for tampered prices, the webhook signature and idempotency. Everything in Spanish and English, with light and dark themes and no flash on load. Motion respects reduced-motion settings and has a lite mode for modest devices. 3D models go through a custom pipeline (gltf-transform, meshoptimizer) and every third-party asset is credited with its license.",
      },
    },
    brief: {
      es: {
        problem:
          "Una foto plana no dice cómo se ve un tenis desde atrás, a tamaño real o puesto con el resto del outfit.",
        solution: {
          lead: "Una tienda completa construida alrededor del 3D: giras el producto, lo pones en tu cuarto, vistes un avatar y pagas con Stripe.",
          points: [
            "Fichas 3D con React Three Fiber y realidad aumentada a tamaño real.",
            "Stripe Checkout en modo de prueba: los precios salen solo de la base de datos.",
            "Webhook firmado e idempotente; cada pedido con rastreo de **5** pasos.",
            "Estilista con IA (Claude) que recomienda del catálogo y sigue tus pedidos.",
          ],
        },
        outcome: {
          lead: "En línea en Vercel, en español e inglés, con tema claro y oscuro y un modo ligero para equipos modestos.",
          points: [
            "Catálogo de **81** productos con búsqueda, filtros, carrito y login con Google.",
            "Pago con la tarjeta de prueba **4242** de Stripe: no se cobra dinero real.",
            "Revisión de seguridad contra el **OWASP Top 10**, con pruebas de regresión.",
            "Modelos 3D optimizados con un pipeline propio y licencias acreditadas.",
          ],
        },
      },
      en: {
        problem:
          "A flat photo can't tell you how a sneaker looks from behind, at real size or with the rest of your outfit.",
        solution: {
          lead: "A full store built around 3D: turn the product, place it in your room, dress an avatar and pay with Stripe.",
          points: [
            "3D product pages with React Three Fiber and real-size AR.",
            "Stripe Checkout in test mode: prices come from the database only.",
            "Signed, idempotent webhook; every order gets **5**-step tracking.",
            "An AI stylist (Claude) that recommends from the catalog and follows your orders.",
          ],
        },
        outcome: {
          lead: "Live on Vercel, in Spanish and English, with light and dark themes and a lite mode for modest devices.",
          points: [
            "A catalog of **81** products with search, filters, a cart and Google sign-in.",
            "Payment with Stripe's **4242** test card: no real money moves.",
            "Security review against the **OWASP Top 10**, with regression tests.",
            "3D models optimized by a custom pipeline, with every license credited.",
          ],
        },
      },
    },
  },
  {
    slug: "docu-flow",
    categories: ["ai", "fullstack"],
    updatedAt: "2026-12-02",
    year: "2026",
    cover: "/projects/docu-flow-portada.webp",
    gallery: [
      {
        src: "/projects/docu-flow-landing-poster.webp",
        video: "/projects/docu-flow-landing.mp4",
        alt: {
          es: "La portada: una factura de ejemplo se lee campo por campo y lo dudoso queda marcado",
          en: "The home page: a sample invoice is read field by field and anything doubtful gets flagged",
        },
      },
      {
        src: "/projects/docu-flow-revision-poster.webp",
        video: "/projects/docu-flow-revision.mp4",
        alt: {
          es: "Revisión de una foto degradada: la lupa muestra de dónde salió el proveedor, se corrige y queda verificado",
          en: "Reviewing a degraded photo: the lens shows where the vendor came from, it gets corrected and verified",
        },
      },
      {
        src: "/projects/docu-flow-analista-poster.webp",
        video: "/projects/docu-flow-analista.mp4",
        alt: {
          es: "El Analista IA responde el mes con más facturación con cifras exactas sacadas de SQL, y su gráfico",
          en: "The AI analyst answers which month billed the most, with exact SQL figures and a chart",
        },
      },
      {
        src: "/projects/docu-flow-panel.webp",
        alt: {
          es: "El panel: total facturado, documentos que pasaron sin revisión y lo que espera confirmación",
          en: "The dashboard: total billed, documents that passed without review and what awaits confirmation",
        },
      },
      {
        src: "/projects/docu-flow-categorias.webp",
        alt: {
          es: "Gasto por categoría: cada factura se clasifica en la misma llamada que la lee",
          en: "Spending by category: each invoice is classified in the same call that reads it",
        },
      },
      {
        src: "/projects/docu-flow-proveedores.webp",
        alt: {
          es: "Mapa de proveedores: las variantes de un mismo nombre se unifican antes de sumar",
          en: "Vendor map: variants of the same name are merged before adding up",
        },
      },
      {
        src: "/projects/docu-flow-excel.webp",
        alt: {
          es: "El Excel exportado: resumen con gráficos nativos y totales que se recalculan",
          en: "The exported Excel file: a summary with native charts and totals that recalculate",
        },
      },
      {
        src: "/projects/docu-flow-movil.webp",
        alt: {
          es: "En el celular: revisión con lupa, calendario de gasto y categorías en tema oscuro",
          en: "On phones: review with the lens, a spending calendar and categories in dark mode",
        },
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Celery",
      "Claude AI",
      "Next.js",
      "Docker",
      "Google Cloud",
      "Vercel",
    ],
    repoUrl: "https://github.com/GerardoAmaya/docu-flow",
    liveUrl: "https://docu-flow-nine-xi.vercel.app",
    featured: true,
    i18n: {
      es: {
        title: "DocuFlow OCR",
        tagline:
          "Convierte facturas escaneadas en datos contables verificables: OCR, extracción con LLM y revisión humana con la confianza de cada campo medida, no supuesta.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Una PyME recibe facturas en tres formatos a la vez: PDFs de facturación electrónica, PDFs escaneados y fotos tomadas con el celular. Pasarlas al sistema contable es digitación manual. Automatizarla es fácil de empezar y difícil de terminar, porque tanto el OCR como el modelo se equivocan, y lo hacen sin avisar.",
        solution:
          "Construí un pipeline asíncrono con Celery y Redis en el que cada campo extraído lleva su score de confianza y su procedencia: los que no superan el umbral entran a una cola de revisión humana en lugar de contaminar la base. Tesseract con preprocesamiento OpenCV para las fotos con sombra, Claude Haiku 4.5 para la extracción y Claude Sonnet 5 para las respuestas, y PostgreSQL 16 con pgvector para guardar datos estructurados y vectores en un solo motor. El chat separa las preguntas semánticas, que van por búsqueda híbrida y RAG con citas a la página exacta, de las de agregación, que van por SQL: un recuperador top-k solo ve una muestra del corpus y respondería con seguridad sobre un subconjunto. Medido: el RAG sumó $1,298.96 con las 7 facturas que le tocó ver, y el total real sobre las 12 es $1,881.06. Por eso las cifras las responde el Analista IA del panel (Claude Haiku 5.5 con tool use), que elige entre consultas SQL fijas y redacta con lo que devuelven. Cada factura se clasifica en una categoría de gasto en la misma llamada que la lee, las variantes de un proveedor se unifican por trigramas antes de sumar, las facturas electrónicas de Hacienda (DTE) entran como JSON sin OCR ni modelo, y todo se descarga en un Excel con resumen, gráficos y totales que se recalculan. Las cuentas entran con Google por invitación, cada una en su propio espacio, con cupos que ajusta el admin.",
        outcome:
          "Medido sobre 120 campos con etiquetas de referencia: 93.3% de exactitud cuando el sistema responde y apenas 1.7% de fallos silenciosos, a un costo de 0.0045 USD por documento. Ante documentos ilegibles se abstiene en lugar de inventar, y lo que no resuelve queda en la cola de revisión. Demo pública en Vercel, sin registro y en español e inglés, con 12 facturas ya procesadas; la API corre en una máquina e2-micro de Google Cloud.",
      },
      en: {
        title: "DocuFlow OCR",
        tagline:
          "Turns scanned invoices into verifiable accounting data: OCR, LLM extraction and human review with per-field confidence measured, not assumed.",
        role: "Fullstack Software AI Engineer",
        problem:
          "A small business receives invoices in three formats at once: e-invoicing PDFs, scanned PDFs and photos taken on a phone. Getting them into the accounting system means manual data entry. Automating it is easy to start and hard to finish, because both the OCR and the model make mistakes, and they make them silently.",
        solution:
          "Built an async pipeline on Celery and Redis where every extracted field carries its confidence score and provenance: anything below the threshold goes to a human review queue instead of polluting the database. Tesseract with OpenCV preprocessing for shadowed phone photos, Claude Haiku 4.5 for extraction and Claude Sonnet 5 for answers, and PostgreSQL 16 with pgvector to keep structured data and embeddings in a single engine. The chat splits semantic questions, answered through hybrid search and RAG with citations to the exact page, from aggregation questions, answered with SQL: a top-k retriever only ever sees a sample of the corpus and would answer confidently about a subset. Measured: RAG added up $1,298.96 from the 7 invoices it happened to see, while the real total across all 12 is $1,881.06. So figures are answered by the dashboard's AI analyst (Claude Haiku 5.5 with tool use), which picks among fixed SQL queries and writes from what they return. Each invoice is classified into a spending category in the same call that reads it, variants of a vendor name are merged by trigram similarity before adding up, Salvadoran e-invoices (DTE) come in as JSON with no OCR or model, and everything downloads as an Excel file with a summary, charts and totals that recalculate. Accounts sign in with Google by invitation, each in its own workspace, with quotas the admin sets.",
        outcome:
          "Measured across 120 fields against ground-truth labels: 93.3% accuracy when the system answers and just 1.7% silent failures, at 0.0045 USD per document. Faced with illegible documents it abstains rather than inventing, and whatever it cannot resolve lands in the review queue. Public demo on Vercel, no sign-up, in Spanish and English, with 12 invoices already processed; the API runs on a Google Cloud e2-micro machine.",
      },
    },
    brief: {
      es: {
        problem:
          "Una PyME recibe facturas en tres formatos y las pasa a mano al sistema contable; automatizarlo cuesta terminarlo, porque el OCR y el modelo se equivocan sin avisar.",
        solution: {
          lead: "Un pipeline asíncrono con Celery y Redis en el que cada campo lleva su confianza y procedencia, y lo que no supera el umbral va a revisión humana.",
          points: [
            "Claude Haiku 4.5 extrae; el Analista IA responde las cifras con consultas SQL fijas.",
            "Categorías de gasto, proveedores unificados, facturas DTE de Hacienda y Excel.",
            "PostgreSQL 16 con pgvector: datos estructurados y vectores en un solo motor.",
            "Preguntas semánticas por RAG, citando la página exacta; las de agregación, por SQL.",
          ],
        },
        outcome: {
          lead: "Medido sobre 120 campos con etiquetas de referencia.",
          points: [
            "**93.3%** de exactitud cuando el sistema responde.",
            "Apenas **1.7%** de fallos silenciosos.",
            "**0.0045 USD** por documento.",
            "El RAG solo sumó **$1,298.96**; con SQL, el total real es **$1,881.06**.",
          ],
        },
      },
      en: {
        problem:
          "A small business receives invoices in three formats and keys them in by hand; automating it is hard to finish because both OCR and model make mistakes silently.",
        solution: {
          lead: "An async pipeline on Celery and Redis where every field carries its confidence and provenance, and anything below the threshold goes to human review.",
          points: [
            "Claude Haiku 4.5 extracts; the AI analyst answers figures with fixed SQL queries.",
            "Spending categories, merged vendors, Salvadoran DTE e-invoices and Excel export.",
            "PostgreSQL 16 with pgvector: structured data and embeddings in a single engine.",
            "Semantic questions go through RAG citing the exact page; aggregation questions, through SQL.",
          ],
        },
        outcome: {
          lead: "Measured across 120 fields against ground-truth labels.",
          points: [
            "**93.3%** accuracy when the system answers.",
            "Just **1.7%** silent failures.",
            "**0.0045 USD** per document.",
            "RAG alone added up **$1,298.96**; with SQL, the real total is **$1,881.06**.",
          ],
        },
      },
    },
  },
  // Videos grabados del sitio en vivo; las pantallas del demo vienen del README del repo
  {
    slug: "hiremind-ai",
    categories: ["ai", "fullstack"],
    year: "2026",
    updatedAt: "2026-12-09",
    cover: "/projects/hiremind-portada.webp",
    gallery: [
      {
        src: "/projects/hiremind-landing-poster.webp",
        video: "/projects/hiremind-landing.mp4",
        alt: {
          es: "La portada y la entrevista de ejemplo, de la primera pregunta al veredicto",
          en: "The home page and the sample interview, from the first question to the verdict",
        },
      },
      {
        src: "/projects/hiremind-sala-voz.webp",
        alt: {
          es: "La sala de voz: Lucía, el avatar 3D que conduce la ronda conductual",
          en: "The voice room: Lucía, the 3D avatar who runs the behavioral round",
        },
      },
      {
        src: "/projects/hiremind-informe.webp",
        alt: {
          es: "El informe: puntaje ponderado por ronda y un veredicto dentro de la banda de ese puntaje",
          en: "The report: a weighted score per round and a verdict inside that score's band",
        },
      },
      {
        src: "/projects/hiremind-etapas-poster.webp",
        video: "/projects/hiremind-etapas.mp4",
        alt: {
          es: "Las cinco etapas de la entrevista: voz, reto, calificación, defensa e informe",
          en: "The five stages of the interview: voice, challenge, grading, defense and report",
        },
      },
      {
        src: "/projects/hiremind-code-review.webp",
        alt: {
          es: "Code review con IA: cada dimensión de la rúbrica cita la línea de código que la respalda",
          en: "AI code review: every rubric dimension cites the line of code behind it",
        },
      },
      {
        src: "/projects/hiremind-empleos-poster.webp",
        video: "/projects/hiremind-empleos.mp4",
        alt: {
          es: "La página de empleos de cada empresa, con filtros y el proceso explicado paso a paso",
          en: "Each company's careers page, with filters and the process explained step by step",
        },
      },
      {
        src: "/projects/hiremind-panel.webp",
        alt: {
          es: "El panel del reclutador, con avisos cuando un candidato avanza",
          en: "The recruiter dashboard, with notifications when a candidate moves forward",
        },
      },
      {
        src: "/projects/hiremind-vacante.webp",
        alt: {
          es: "Una vacante pública: salario, modalidad, duración del proceso y aplicación en la misma página",
          en: "A public job posting: salary, work mode, process length and the application on the same page",
        },
      },
      {
        src: "/projects/hiremind-movil.webp",
        alt: {
          es: "En el celular: portada, entrevista de ejemplo y página de empleos",
          en: "On phones: home, sample interview and careers page",
        },
      },
    ],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Claude AI",
      "Gemini Live",
      "three.js",
      "GitHub Actions",
      "Google Cloud Run",
      "Cloudflare R2",
      "Vercel",
    ],
    repoUrl: "https://github.com/GerardoAmaya/hiremind",
    liveUrl: "https://hiremind-gamaya.vercel.app",
    extraLinks: [
      {
        href: "https://hiremind-gamaya.vercel.app/careers/techteam-solutions",
        label: {
          es: "Ver la página de empleos",
          en: "See the careers page",
        },
      },
    ],
    featured: true,
    i18n: {
      es: {
        title: "HireMind AI",
        tagline:
          "Entrevistas técnicas conducidas por IA de punta a punta: una ronda por voz con un avatar 3D, un reto real con tests ocultos, code review, defensa del propio código y un informe donde cada puntaje cita su evidencia.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Una entrevista técnica consume horas de gente senior y aun así termina en opiniones: cada entrevistador pregunta distinto, el reto se califica a ojo y el informe no dice de dónde salió cada nota. El reto era automatizar el proceso completo sin perder el rigor: que cada puntaje se pueda rastrear hasta una línea de código, un test o un minuto del audio, y que la decisión final siga siendo de una persona.",
        solution:
          "El reclutador crea la vacante con un asistente de 4 pasos y envía un link; el resto lo conduce la IA. Lucía, un avatar 3D, hace la ronda conductual voz a voz sobre Gemini Live, a través de un gateway WebSocket propio que protege la llave y el prompt, con subtítulos y un modo 2D si no hay WebGL. La evaluación se hace después, sobre la transcripción completa, y cada cita debe aparecer textual en ella. Para el reto de 1 hora, Claude genera 3 historias de usuario, los tests ocultos y una solución de referencia, y el reto solo se publica si los tests pasan con la referencia y fallan con la plantilla vacía. Una GitHub App crea el repo privado del candidato; los tests viven cifrados en R2 y corren en GitHub Actions, que firma el resultado. El code review de la IA tiene que apuntar a una línea real del diff: lo que no se puede verificar se descarta. Después otro avatar defiende el trabajo con el candidato y resalta en pantalla las líneas de las que habla. El informe da un puntaje ponderado y un veredicto que la IA solo puede elegir dentro de la banda de su puntaje; una persona decide al final y puede ajustarlo, con historial. El mismo motor califica puestos de QA, producto, RRHH, contabilidad y auditoría con un caso en Excel o un entregable escrito. Monorepo con Next.js 16, NestJS, Prisma 7 y PostgreSQL en Neon.",
        outcome:
          "En línea, en español e inglés: la web en Vercel, la API y la voz en Cloud Run. El demo abre una empresa de ejemplo con una entrevista completa ya calificada, sin registro, y cada empresa tiene su página de empleos con su marca. Es multiempresa: cada consulta pasa por row level security en PostgreSQL además del filtro de la aplicación. Cada PR corre una batería de 31 controles mapeados al OWASP Top 10 y al OWASP API Security Top 10 contra el stack real. Corre en capas gratuitas: lo único de pago por uso es la API de Claude, con tope mensual, cuotas por empresa y un cortacircuitos que pasa a un modelo de respaldo. El candidato da su consentimiento antes de que se grabe y puede borrar sus datos desde su propio link.",
      },
      en: {
        title: "HireMind AI",
        tagline:
          "Technical interviews run by AI end to end: a voice round with a 3D avatar, a real challenge graded by hidden tests, code review, a defense of the candidate's own code and a report where every score cites its evidence.",
        role: "Fullstack Software AI Engineer",
        problem:
          "A technical interview takes hours from senior people and still ends in opinions: every interviewer asks something different, the challenge is graded by eye and the report doesn't say where each score came from. The challenge was to automate the whole process without losing rigor: every score traceable to a line of code, a test or a minute of audio, with the final decision still made by a person.",
        solution:
          "The recruiter creates the job with a 4-step wizard and sends a link; the AI runs the rest. Lucía, a 3D avatar, holds the behavioral round voice to voice on Gemini Live, through a custom WebSocket gateway that protects the key and the prompt, with captions and a 2D mode when there is no WebGL. The evaluation happens afterwards, over the full transcript, and every quote must appear in it word for word. For the 1-hour challenge, Claude generates 3 user stories, the hidden tests and a reference solution, and the challenge is only published if the tests pass with the reference and fail with the empty template. A GitHub App creates the candidate's private repo; the tests live encrypted in R2 and run in GitHub Actions, which signs the result. The AI code review has to point to a real line of the diff: anything that can't be verified is dropped. Then another avatar defends the work with the candidate and highlights on screen the lines it is talking about. The report gives a weighted score and a verdict the AI can only pick inside its score's band; a person decides in the end and can adjust it, with history. The same engine grades QA, product, HR, accounting and audit roles with an Excel case or a written deliverable. A monorepo with Next.js 16, NestJS, Prisma 7 and PostgreSQL on Neon.",
        outcome:
          "Live, in Spanish and English: the web on Vercel, the API and voice on Cloud Run. The demo opens a sample company with a full interview already graded, no sign-up, and every company gets its own branded careers page. It is multi-tenant: every query goes through row level security in PostgreSQL on top of the application filter. Every PR runs a suite of 31 controls mapped to the OWASP Top 10 and the OWASP API Security Top 10 against the real stack. It runs on free tiers: the only pay-per-use piece is the Claude API, with a monthly cap, per-company quotas and a circuit breaker that falls back to another model. The candidate consents before anything is recorded and can delete their data from their own link.",
      },
    },
    brief: {
      es: {
        problem:
          "Una entrevista técnica gasta horas de gente senior y termina en opiniones: el informe no dice de dónde salió cada nota.",
        solution: {
          lead: "La IA conduce la entrevista completa, de la ronda por voz al informe, y cada puntaje cita su evidencia.",
          points: [
            "Ronda conductual voz a voz con un avatar 3D sobre Gemini Live.",
            "Reto de **1 hora** con tests ocultos validados contra una solución de referencia.",
            "Code review que debe citar una línea real del diff, o se descarta.",
            "Veredicto dentro de la banda del puntaje; una persona decide al final.",
          ],
        },
        outcome: {
          lead: "En línea en Vercel y Cloud Run, en español e inglés, con un demo que no pide registro.",
          points: [
            "**31** controles mapeados a OWASP corren en cada PR contra el stack real.",
            "Multiempresa: row level security en PostgreSQL además del filtro de la aplicación.",
            "Corre en capas gratuitas; el gasto en Claude tiene tope mensual y cortacircuitos.",
            "El mismo motor califica QA, producto, RRHH, contabilidad y auditoría.",
          ],
        },
      },
      en: {
        problem:
          "A technical interview takes hours from senior people and ends in opinions: the report doesn't say where each score came from.",
        solution: {
          lead: "The AI runs the whole interview, from the voice round to the report, and every score cites its evidence.",
          points: [
            "A voice-to-voice behavioral round with a 3D avatar on Gemini Live.",
            "A **1-hour** challenge with hidden tests validated against a reference solution.",
            "A code review that must cite a real diff line, or it is dropped.",
            "A verdict inside the score's band; a person decides in the end.",
          ],
        },
        outcome: {
          lead: "Live on Vercel and Cloud Run, in Spanish and English, with a demo that needs no sign-up.",
          points: [
            "**31** controls mapped to OWASP run on every PR against the real stack.",
            "Multi-tenant: row level security in PostgreSQL on top of the application filter.",
            "Runs on free tiers; Claude spend has a monthly cap and a circuit breaker.",
            "The same engine grades QA, product, HR, accounting and audit roles.",
          ],
        },
      },
    },
  },
  {
    slug: "bosque-alto",
    categories: ["fullstack", "frontend", "ai"],
    year: "2026",
    updatedAt: "2026-11-30",
    cover: "/projects/bosque-alto-portada.webp",
    gallery: [
      {
        src: "/projects/bosque-alto-calle-poster.webp",
        video: "/projects/bosque-alto-calle.mp4",
        alt: {
          es: "La portada: intro aérea y la calle del residencial en movimiento, con sus tres modelos",
          en: "The home page: an aerial intro and the residential street in motion, with its three models",
        },
      },
      {
        src: "/projects/bosque-alto-entrar-poster.webp",
        video: "/projects/bosque-alto-entrar.mp4",
        alt: {
          es: "Al tocar una casa la cámara vuela hacia ella, el techo se levanta y la maqueta 3D toma el control",
          en: "Tapping a house flies the camera to it, the roof lifts and the 3D model takes over",
        },
      },
      {
        src: "/projects/bosque-alto-pisos-poster.webp",
        video: "/projects/bosque-alto-pisos.mp4",
        alt: {
          es: "Dos plantas de verdad: en la Maquilishuat la planta alta se levanta para mostrar la baja",
          en: "Two real floors: in the Maquilishuat the upper floor lifts to show the one below",
        },
      },
      {
        src: "/projects/bosque-alto-plano.webp",
        alt: {
          es: "Plano 2D con las dos plantas lado a lado y sus medidas",
          en: "2D floor plan with both floors side by side and their measurements",
        },
      },
      {
        src: "/projects/bosque-alto-modelos-poster.webp",
        video: "/projects/bosque-alto-modelos.mp4",
        alt: {
          es: "Landing en 3D en vivo: las maquetas giran y se arrastran",
          en: "Live 3D landing: the models turn and can be dragged",
        },
      },
      {
        src: "/projects/bosque-alto-disponibilidad-poster.webp",
        video: "/projects/bosque-alto-disponibilidad.mp4",
        alt: {
          es: "Las 48 casas se levantan con el scroll, coloreadas según su disponibilidad",
          en: "The 48 houses rise with the scroll, colored by availability",
        },
      },
      {
        src: "/projects/bosque-alto-asesor.webp",
        alt: {
          es: "Asesor IA: con tu ingreso y tu prima calcula qué casas te alcanzan y cuánto pagarías al mes",
          en: "AI advisor: from your income and down payment it works out which houses you can afford and the monthly payment",
        },
      },
      {
        src: "/projects/bosque-alto-movil.webp",
        alt: {
          es: "En el celular: portada, visor con hoja deslizable y modelos",
          en: "On phones: home, viewer with a bottom sheet and models",
        },
      },
    ],
    stack: [
      "Next.js",
      "React Three Fiber",
      "three.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Claude AI",
      "Blender",
      "zustand",
      "Vercel",
    ],
    repoUrl: "https://github.com/GerardoAmaya/bosque-inmobiliaria",
    liveUrl: "https://bosque-inmobiliaria.vercel.app",
    featured: true,
    i18n: {
      es: {
        title: "Bosque Alto",
        tagline:
          "Sitio de venta para un residencial de casas en Santa Tecla: una calle fotorrealista en movimiento, maquetas 3D que se recorren espacio por espacio y un asesor con IA que calcula qué casa puedes pagar.",
        role: "Fullstack Software AI Engineer · 3D Web",
        problem:
          "Vender casas que todavía no existen: quien compra necesita verlas, recorrerlas y saber si le alcanza, y un render fijo no responde ninguna de esas preguntas. Proyecto de portafolio: la marca, el inventario y los precios son ficticios.",
        solution:
          "Next.js 16 con three.js, React Three Fiber y drei. Al tocar una casa, la cámara vuela hacia ella, el techo se levanta y el último cuadro del video coincide con la maqueta 3D, que toma el control sin cortes; las maquetas y sus shaders se preparan antes del clic. La calle, la intro y los vuelos se renderizan con Blender por script. El asesor usa Claude con herramientas deterministas: busca casas y calcula la cuota y la capacidad de compra según tu salario y tu prima, con streaming, límite de uso y verificación de origen.",
        outcome:
          "En línea en Vercel, en español e inglés. Dos plantas de verdad con plano 2D acotado, una landing 3D en vivo donde las 48 casas se levantan con el scroll según su disponibilidad, y una versión pensada para celular: calle en banda tocable, vuelo de entrada en video vertical y visor con hoja deslizable. Videos y maquetas se descargan por etapas para no trabarse con datos móviles, y pruebas de punta a punta en Chrome cubren transiciones, plantas e idioma.",
      },
      en: {
        title: "Bosque Alto",
        tagline:
          "Sales site for a residential development in Santa Tecla: a photorealistic street in motion, 3D models you walk through room by room and an AI advisor that works out which house you can afford.",
        role: "Fullstack Software AI Engineer · 3D Web",
        problem:
          "Selling houses that don't exist yet: buyers need to see them, walk through them and know whether they can afford them, and a still render answers none of that. Portfolio project: the brand, inventory and prices are fictional.",
        solution:
          "Next.js 16 with three.js, React Three Fiber and drei. Tapping a house flies the camera to it, lifts the roof, and the last video frame matches the 3D model, which takes over seamlessly; models and their shaders are prepared before the click. The street, intro and flights are rendered with Blender by script. The advisor uses Claude with deterministic tools: it finds houses and computes the monthly payment and purchasing power from your salary and down payment, with streaming, rate limiting and origin checks.",
        outcome:
          "Live on Vercel, in Spanish and English. Two real floors with a dimensioned 2D plan, a live 3D landing where the 48 houses rise with the scroll by availability, and a phone-first version: a tappable street strip, a vertical entry-flight video and a viewer with a bottom sheet. Videos and models download in stages to avoid stalling on mobile data, and end-to-end Chrome tests cover transitions, floors and language.",
      },
    },
  },
  {
    slug: "smart-report-ia",
    categories: ["ai", "fullstack"],
    year: "2026",
    updatedAt: "2026-12-02",
    // Nombre nuevo en cada cambio: /projects/* se sirve con caché inmutable de un año
    cover: "/projects/smart-report-ia-portada.webp",
    gallery: [
      {
        src: "/projects/smart-report-ia-bienvenida-poster.webp",
        video: "/projects/smart-report-ia-bienvenida.mp4",
        alt: {
          es: "La presentación: tres reportes del mismo bache; el código junta dos y deja el tercero como dudoso",
          en: "The landing page: three reports of the same pothole; the code groups two and flags the third as doubtful",
        },
      },
      {
        src: "/projects/smart-report-ia-bot-dic.webp",
        alt: {
          es: "El bot: foto y ubicación, la propuesta del modelo para confirmar y el aviso de cierre con la foto del arreglo",
          en: "The bot: photo and location, the model's proposal to confirm, and the closing notice with the repair photo",
        },
      },
      {
        src: "/projects/smart-report-ia-entrada-dic.webp",
        alt: {
          es: "La entrada: Google para quien trabaja y contraseña para quien viene a mirar",
          en: "The login: Google for staff and a password for visitors who just want to look",
        },
      },
      {
        src: "/projects/smart-report-ia-resumen-dic.webp",
        alt: {
          es: "El resumen, con «Lo que acaba de pasar»: un feed en vivo sobre los avisos de Postgres",
          en: "The summary with “What just happened”, a live feed on top of Postgres notifications",
        },
      },
      {
        src: "/projects/smart-report-ia-caso-dic.webp",
        alt: {
          es: "Un caso cerrado de punta a punta: la foto del reporte, el despacho y la foto del arreglo, obligatoria para cerrar",
          en: "A case closed end to end: the report photo, the dispatch and the repair photo, which is required to close it",
        },
      },
      {
        src: "/projects/smart-report-ia-mapa-3d-dic.webp",
        alt: {
          es: "Mapa 3D con MapLibre: edificios en relieve y los casos como columnas, rojas donde hay algo urgente",
          en: "3D map with MapLibre: buildings in relief and cases as columns, red where something is urgent",
        },
      },
      {
        src: "/projects/smart-report-ia-asistente-dic.webp",
        alt: {
          es: "«Pregúntale al tablero»: el asistente contesta con los datos del sistema y solo puede mirar",
          en: "“Ask the dashboard”: the assistant answers with the system's data and can only look",
        },
      },
      {
        src: "/projects/smart-report-ia-movil-dic.webp",
        alt: {
          es: "En el celular: la cola, un caso cerrado y el resumen, con la navegación abajo",
          en: "On phones: the queue, a closed case and the summary, with navigation at the bottom",
        },
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Claude AI",
      "Telegram Bot API",
      "Next.js",
      "MapLibre",
      "Cloudflare R2",
      "Docker",
      "Oracle Cloud",
      "Playwright",
    ],
    repoUrl: "https://github.com/GerardoAmaya/smart-report-ia",
    liveUrl: "https://smart-report-sv.duckdns.org",
    extraLinks: [
      {
        href: "https://t.me/smartreport_sv_bot",
        label: { es: "Probar el bot", en: "Try the bot" },
      },
      {
        href: "https://smart-report-sv.duckdns.org/bienvenida",
        label: { es: "Ver la presentación", en: "See the overview" },
      },
    ],
    // Usuario de solo lectura; la contraseña es pública en el README del proyecto
    demoLogin: {
      hint: {
        es: "Tablero con usuario de prueba de solo lectura (incluye 10 preguntas al día al asistente): en «Usuario de prueba», contraseña",
        en: "Read-only demo access to the dashboard (includes 10 questions a day to the assistant): under “Usuario de prueba”, password",
      },
      password: "demo-Are2G6f1pOvg",
    },
    featured: true,
    i18n: {
      es: {
        title: "Smart Report AI",
        tagline:
          "Reportes ciudadanos de la vía pública en El Salvador: se reporta por Telegram en menos de un minuto y quien despacha ve los reportes repetidos agrupados, con la evidencia a la vista.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Hay dos personas con necesidades opuestas. Quien reporta está parado frente al hueco, con prisa, y no va a instalar una app. Quien despacha mira el sistema ocho horas y su problema no es recibir reportes, sino saber cuáles son el mismo: cuatro fotos del mismo hueco son cuatro órdenes de trabajo para una sola cuadrilla. Y casi nadie construye la parte que sostiene todo lo demás, el aviso de vuelta, sin el cual nadie reporta una segunda vez.",
        solution:
          "El principio es que el modelo propone, el código decide, y lo que no se puede sostener se informa. Claude Haiku 4.5 mira la foto y propone categoría y urgencia con salida por esquema, y el bot pide confirmación antes de aceptarla: clasificar en silencio y equivocarse manda una cuadrilla de agua a arreglar una luminaria. La agrupación no la decide el modelo sino código: se agrupa por la categoría que confirmó una persona y por la distancia medida con PostGIS, y la huella perceptual de la foto se anota como evidencia pero no fuerza la unión, porque una imagen idéntica a 60 m puede ser un reenvío. Hay tres salidas y no dos (agrupado, dudoso o solo), porque separar dos reportes del mismo caso es molesto, pero juntar dos problemas distintos esconde uno: lo que queda en el límite se marca como dudoso, con el motivo, esperando a una persona. La ubicación se pide con el botón nativo de Telegram porque la compresión de la plataforma borra los metadatos de la foto, y si el modelo falla o se queda sin saldo, el bot pide la categoría con botones y el reporte entra igual. En el tablero, «Pregúntale al tablero», que se abre desde un robot flotante, contesta preguntas como «¿qué quedó pendiente?» con los datos del sistema y enlaces a cada caso, pero solo puede mirar: el modelo elige entre consultas escritas en código, que corren en una transacción de solo lectura, y asignar o cerrar sigue siendo cosa de una persona. Donde el sistema duda, «Comparar las fotos» le pide al modelo una segunda mirada a las dos imágenes: sugiere, y decide la persona. El tablero suma un mapa 3D hecho con el mismo MapLibre, sin librerías de 3D, un feed de «lo que acaba de pasar» que se mueve con los mismos avisos de Postgres, y en el celular cambia de forma para que la cuadrilla despache desde la calle. Sin Redis y sin bus de mensajes: la cola es una tabla con FOR UPDATE SKIP LOCKED y el tablero se actualiza por SSE sobre LISTEN/NOTIFY de Postgres.",
        outcome:
          "Está en producción y se puede probar: el bot de Telegram y el tablero, con un usuario de prueba de solo lectura. Corre en una sola máquina ARM de Oracle Cloud Always Free con Docker Compose y Caddy, y todo lo que la rodea (Cloudflare R2, DuckDNS, OpenFreeMap, GitHub Actions) está en niveles gratuitos permanentes: la infraestructura cuesta USD 0 al mes y el único costo es el modelo, USD 0,0018 medidos por foto, porque se le manda la miniatura y no el original. El asistente del tablero tiene tope diario por persona, así que el acceso público no puede gastar más de unos USD 0,07 al día. El ciclo real está cerrado de punta a punta en producción: un reporte mandado desde un teléfono (calle anegada en Mejicanos) recorrió propuesta de categoría, confirmación, asignación, «en curso» y cierre con foto del arreglo, y los avisos llegaron de vuelta; comprobado en los datos y no solo en la pantalla. El cierre no se permite sin foto de evidencia, porque un cierre sin evidencia es una afirmación que nadie puede comprobar. 339 pruebas y 14 recorridos de Playwright corren en CI contra el sistema levantado. Una página de presentación explica qué es, cómo funciona y qué está medido, con un ejemplo animado de tres reportes y la conversación del bot armada con sus propios textos. Las fases de clasificación y agrupación siguen abiertas a propósito: su verificación pide 200 fotos etiquetadas y 200 reportes agrupados a mano, y el código que las mide avisa cuando la muestra no alcanza en vez de dar un número.",
      },
      en: {
        title: "Smart Report AI",
        tagline:
          "Citizen reports of street hazards in El Salvador: reporting takes under a minute over Telegram, and dispatchers see duplicate reports already grouped, with the evidence in plain sight.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Two people with opposite needs. Whoever reports is standing in front of the pothole, in a hurry, and will not install an app. Whoever dispatches stares at the system eight hours a day, and their problem is not receiving reports but knowing which ones are the same: four photos of one pothole are four work orders for a single crew. And almost nobody builds the piece that holds the rest up (the notification back), without which no one ever reports twice.",
        solution:
          "The principle is that the model proposes, the code decides, and whatever cannot be supported is disclosed. Claude Haiku 4.5 looks at the photo and proposes category and urgency with schema-constrained output, and the bot asks for confirmation before accepting it: classifying silently and getting it wrong sends a water crew to fix a streetlight. Grouping is decided by code, not the model: reports are grouped by the category a person confirmed and by distance measured with PostGIS, and the photo's perceptual hash is recorded as evidence but never forces a merge, because an identical image 60 m away may be a resend. There are three outcomes rather than two (grouped, doubtful or alone), because splitting two reports of the same case is annoying but merging two distinct problems hides one: anything borderline is flagged as doubtful, with the reason, waiting on a human. Location is requested through Telegram's native button because the platform's compression strips the photo's metadata, and if the model fails or runs out of credit, the bot asks for the category with buttons and the report still gets in. On the dashboard, “Ask the dashboard”, opened from a floating robot, answers questions such as “what is still pending?” with the system's data and links to each case, but it can only look: the model picks among queries written in code that run in a read-only transaction, and assigning or closing stays with a person. Where the system is in doubt, “Compare the photos” asks the model for a second look at both images: it suggests, and the person decides. The dashboard adds a 3D map built with the same MapLibre and no 3D library, a “what just happened” feed driven by the same Postgres notifications, and on phones it changes shape so crews can dispatch from the street. No Redis and no message bus: the queue is a table with FOR UPDATE SKIP LOCKED, and the dashboard updates over SSE on top of Postgres LISTEN/NOTIFY.",
        outcome:
          'It is in production and can be tried: the Telegram bot and the dashboard, with a read-only demo user. It runs on a single Oracle Cloud Always Free ARM machine with Docker Compose and Caddy, and everything around it (Cloudflare R2, DuckDNS, OpenFreeMap, GitHub Actions) sits on permanent free tiers: infrastructure costs USD 0 a month and the only cost is the model, a measured USD 0.0018 per photo, because it receives the thumbnail rather than the original. The dashboard assistant has a daily cap per person, so public access cannot spend more than about USD 0.07 a day. The real cycle is closed end to end in production: a report sent from a phone (a flooded street in Mejicanos) went through category proposal, confirmation, assignment, "in progress" and closure with a photo of the repair, and the notifications came back; verified in the data, not just on screen. Closing is blocked without an evidence photo, because a closure with no evidence is a claim nobody can check. 339 tests and 14 Playwright journeys run in CI against the running system. A landing page explains what it is, how it works and what is measured, with an animated example of three reports and the bot conversation built from its own texts. The classification and grouping phases stay open on purpose: their verification needs 200 hand-labeled photos and 200 hand-grouped reports, and the code that measures them reports an insufficient sample instead of producing a number.',
      },
    },
    brief: {
      es: {
        problem:
          "Quien reporta tiene prisa y no va a instalar una app; quien despacha necesita saber qué reportes son el mismo; y sin aviso de vuelta, nadie reporta una segunda vez.",
        solution: {
          lead: "El modelo propone y el código decide: Claude Haiku 4.5 mira la foto y sugiere categoría y urgencia, y el bot pide confirmación antes de aceptarla.",
          points: [
            "Agrupa el código, no el modelo: por categoría confirmada y distancia medida con PostGIS.",
            "Tres salidas, no dos: agrupado, dudoso o solo; lo dudoso espera a una persona.",
            "«Pregúntale al tablero» contesta con los datos del sistema, pero solo puede mirar.",
            "Sin Redis: la cola es una tabla de Postgres con FOR UPDATE SKIP LOCKED.",
          ],
        },
        outcome: {
          lead: "En producción y con el ciclo real cerrado de punta a punta: un reporte desde un teléfono llegó al cierre con foto del arreglo, y los avisos llegaron de vuelta.",
          points: [
            "La infraestructura cuesta **USD 0** al mes: todo está en niveles gratuitos permanentes.",
            "El único costo es el modelo: **USD 0,0018** medidos por foto.",
            "**339 pruebas** y **14 recorridos** de Playwright corren en CI contra el sistema levantado.",
            "Clasificación y agrupación siguen abiertas a propósito: sin muestra suficiente, no hay número.",
          ],
        },
      },
      en: {
        problem:
          "Reporters are in a hurry and will not install an app; dispatchers need to know which reports are the same; and without a notification back, no one reports twice.",
        solution: {
          lead: "The model proposes and the code decides: Claude Haiku 4.5 looks at the photo and suggests category and urgency, and the bot asks for confirmation first.",
          points: [
            "Code, not the model, groups reports: by confirmed category and distance measured with PostGIS.",
            "Three outcomes, not two: grouped, doubtful or alone; doubtful cases wait on a human.",
            "“Ask the dashboard” answers with the system's data, but it can only look.",
            "No Redis: the queue is a Postgres table with FOR UPDATE SKIP LOCKED.",
          ],
        },
        outcome: {
          lead: "In production, with the real cycle closed end to end: a report sent from a phone reached closure with a repair photo, and the notifications came back.",
          points: [
            "Infrastructure costs **USD 0** a month: everything sits on permanent free tiers.",
            "The only cost is the model: a measured **USD 0.0018** per photo.",
            "**339 tests** and **14 Playwright journeys** run in CI against the running system.",
            "Classification and grouping stay open on purpose: no number without a large enough sample.",
          ],
        },
      },
    },
  },
  {
    slug: "waypoint",
    categories: ["ai", "fullstack"],
    year: "2026",
    updatedAt: "2026-09-15",
    cover: "/projects/waypoint-inicio.jpg",
    gallery: [
      {
        src: "/projects/waypoint-inicio.jpg",
        alt: {
          es: "La entrada: se describe el viaje en una frase y Waypoint AI arma el recorrido",
          en: "The start screen: describe the trip in one sentence and Waypoint AI builds the route",
        },
      },
      {
        src: "/projects/waypoint-cover.jpg",
        alt: {
          es: "Un itinerario de dos días: paradas, horarios y traslados, con la ruta en el mapa",
          en: "A two-day itinerary: stops, times and transfers, with the route on the map",
        },
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Claude AI",
      "Next.js",
      "Leaflet",
      "Vercel",
      "Docker",
    ],
    repoUrl: "https://github.com/GerardoAmaya/waypoint",
    liveUrl: "https://frontend-weld-eta-54.vercel.app",
    featured: true,
    i18n: {
      es: {
        title: "Waypoint AI",
        tagline:
          "Planificador de viajes conversacional por El Salvador: el modelo traduce la frase del usuario a restricciones y un motor determinista las hace cumplir, sobre lugares y distancias reales.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Armar un viaje de varios días exige cruzar a mano lugares, distancias y horarios. Pedírselo directo a un modelo de lenguaje falla justo en lo que importa: «odio madrugar» se vuelve una sugerencia que a veces ignora, y los lugares que devuelve pueden no existir.",
        solution:
          "Partí el problema en dos: el modelo traduce la frase en lenguaje natural a restricciones, y un motor determinista las hace cumplir. Eso lo vuelve medible: dado un conjunto de restricciones se comprueba automáticamente si el itinerario las respeta, y lo que no se pudo cumplir viaja en la respuesta como violación con su magnitud en vez de esconderse. El catálogo sale de OpenStreetMap y se consulta con PostGIS; las distancias vienen de una sola llamada a la matriz de OpenRouteService por itinerario, cacheadas por par, porque el cupo real que reporta la cabecera es la décima parte del que publica la tabla de planes. Un invariante geométrico descarta las celdas donde la ruta por carretera mide menos que la línea recta: tres paradas enganchadas al mismo nodo vial devolvían cero kilómetros marcados como medida real.",
        outcome:
          "Sobre un banco de 26 casos: 25 cumplen todas las restricciones duras, cero lugares inventados en 321 paradas generadas y cero de 240 paradas fuera de horario. El factor de desvío (1.45) y las velocidades (35 a 62 km/h según el tramo) se midieron contra 812 pares reales en lugar de elegirse a ojo. Catálogo de 5.786 lugares activos, 743 tests en el backend y 55 en el frontend. Demo pública en línea.",
      },
      en: {
        title: "Waypoint AI",
        tagline:
          "Conversational trip planner for El Salvador: the model turns the user's sentence into constraints and a deterministic engine enforces them, over real places and real distances.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Planning a multi-day trip means cross-referencing places, distances and opening hours by hand. Handing the job straight to a language model fails exactly where it matters: “I hate early mornings” becomes a suggestion it sometimes ignores, and the places it returns may not exist.",
        solution:
          "Split the problem in two: the model translates the natural-language request into constraints, and a deterministic engine enforces them. That makes it measurable: given a set of constraints you can check automatically whether the itinerary respects them, and whatever could not be satisfied travels back in the response as a violation with its magnitude instead of being hidden. The catalog comes from OpenStreetMap and is queried with PostGIS; distances come from a single OpenRouteService matrix call per itinerary, cached per pair, because the quota the response header reports is a tenth of the one the plan table advertises. A geometric invariant discards cells where the road route measures less than the straight line: three stops snapped to the same road node were returning zero kilometres flagged as a real measurement.",
        outcome:
          "Across a 26-case benchmark: 25 satisfy every hard constraint, zero invented places over 321 generated stops and zero out of 240 stops outside opening or daylight hours. The detour factor (1.45) and the speeds (35 to 62 km/h depending on leg length) were measured against 812 real pairs rather than picked by feel. Catalog of 5,786 active places, 743 backend tests and 55 on the frontend. Public demo live.",
      },
    },
    brief: {
      es: {
        problem:
          "Armar un viaje de varios días exige cruzar a mano lugares, distancias y horarios; un modelo de lenguaje a veces ignora «odio madrugar» y devuelve lugares que pueden no existir.",
        solution: {
          lead: "El problema se parte en dos: el modelo traduce la frase a restricciones y un motor determinista las hace cumplir.",
          points: [
            "Medible: se comprueba automáticamente si el itinerario respeta cada restricción.",
            "Lo incumplido viaja en la respuesta como violación, con su magnitud, sin esconderse.",
            "Catálogo de OpenStreetMap en PostGIS y una sola matriz de OpenRouteService por itinerario.",
            "Un invariante geométrico descarta celdas donde la carretera mide menos que la línea recta.",
          ],
        },
        outcome: {
          lead: "**25 de 26 casos** del banco cumplen todas las restricciones duras, y la demo pública está en línea.",
          points: [
            "**Cero** lugares inventados en 321 paradas generadas.",
            "**Cero** de 240 paradas fuera de horario.",
            "Factor de desvío y velocidades medidos contra **812 pares reales**, no elegidos a ojo.",
            "Catálogo de **5.786 lugares** activos; 743 tests en backend y 55 en frontend.",
          ],
        },
      },
      en: {
        problem:
          "Planning a multi-day trip means cross-referencing places, distances and opening hours by hand; a language model sometimes ignores “I hate early mornings” and returns places that may not exist.",
        solution: {
          lead: "The problem is split in two: the model translates the sentence into constraints and a deterministic engine enforces them.",
          points: [
            "Measurable: an automatic check tells whether the itinerary respects every constraint.",
            "Whatever could not be satisfied comes back as a violation with its magnitude.",
            "OpenStreetMap catalog in PostGIS and a single OpenRouteService matrix call per itinerary.",
            "A geometric invariant discards cells where the road is shorter than the straight line.",
          ],
        },
        outcome: {
          lead: "**25 of 26 benchmark cases** satisfy every hard constraint, and the public demo is live.",
          points: [
            "**Zero** invented places over 321 generated stops.",
            "**Zero** out of 240 stops outside opening or daylight hours.",
            "Detour factor and speeds measured against **812 real pairs**, not picked by feel.",
            "Catalog of **5,786 active places**; 743 backend tests and 55 on the frontend.",
          ],
        },
      },
    },
  },
  {
    slug: "portfolio-ai-assistant",
    categories: ["ai", "fullstack"],
    year: "2026",
    updatedAt: "2026-11-17",
    cover: "/projects/portfolio-ai-assistant.jpg",
    stack: ["Next.js", "TypeScript", "Claude API", "Netlify Functions", "Netlify Blobs", "Motion"],
    repoUrl: "https://github.com/GerardoAmaya/Portfolio",
    liveUrl: "https://gerardoamayacv.netlify.app",
    featured: true,
    i18n: {
      es: {
        title: "Asistente IA del portafolio",
        tagline:
          "Un chat dentro de este mismo sitio que responde las preguntas de un reclutador sobre mi experiencia, usando solo el contenido de mi CV y del portafolio. Pruébalo con el robot de la esquina.",
        role: "Fullstack Software AI Engineer",
        problem:
          "Un reclutador tiene minutos, no horas: no va a leer un CV completo para saber si alguien ha trabajado con pagos o qué stack domina. Un chat genérico resolvería eso inventando, que es peor que no responder. Y un endpoint público que llama a un modelo es una invitación a abusar de él y a gastar dinero ajeno, así que el asistente tenía que ser útil, honesto sobre lo que no sabe y barato de mantener abierto.",
        solution:
          "El modelo solo puede responder desde un bloque de conocimiento armado con los mismos datos del sitio (proyectos, experiencia, certificaciones y un perfil extendido sin teléfono ni referencias), y cita de dónde sale cada dato con marcas como [[project:waypoint]] que el chat convierte en enlaces; las referencias que no existen se descartan en el cliente. Corre sobre Claude Haiku 5.5 con respuesta en streaming, y ese bloque de conocimiento va con prompt caching porque es idéntico en cada pregunta. El endpoint valida origen y forma del cuerpo, limita la pregunta a 500 caracteres y la conversación a 8 turnos, ignora instrucciones que intenten cambiar su papel, y aplica un límite de 10 preguntas por hora por IP (guardada solo como hash) y 300 al día para todo el sitio. Es bilingüe, el botón se puede arrastrar a cualquier borde y en el celular no abre el teclado de golpe.",
        outcome:
          "Funciona en producción y responde en unos 3 a 4 segundos, medidos desde el navegador. Llegar ahí fue depurar tres fallas que en local no aparecían: Haiku 5.5 rechaza el parámetro temperature; con el razonamiento extendido activo gastaba todos los tokens pensando y devolvía una respuesta vacía, así que se desactiva y se registra el motivo cuando una respuesta sale vacía; y en Netlify la función se quedaba colgada 30 segundos hasta que la plataforma la cortaba, por lo que cada paso externo (almacenamiento del límite y llamada al modelo) tiene ahora un tiempo máximo y un registro de cuánto tardó. El costo es menos de una milésima de dólar por pregunta, estimado con los precios publicados del modelo y aún no medido con el uso real.",
      },
      en: {
        title: "Portfolio AI Assistant",
        tagline:
          "A chat inside this very site that answers a recruiter's questions about my background, using only the content of my resume and portfolio. Try it with the robot in the corner.",
        role: "Fullstack Software AI Engineer",
        problem:
          "A recruiter has minutes, not hours: they will not read a full resume to find out whether someone has worked with payments or which stack they know. A generic chatbot would answer by making things up, which is worse than not answering. And a public endpoint that calls a model invites abuse and spending someone else's money, so the assistant had to be useful, honest about what it does not know, and cheap to keep open.",
        solution:
          "The model can only answer from a knowledge block built from the same data that powers the site (projects, experience, certifications and an extended profile with no phone number or references), and it cites where each fact comes from with markers like [[project:waypoint]] that the chat turns into links; references that do not exist are dropped on the client. It runs on Claude Haiku 5.5 with streamed responses, and that knowledge block uses prompt caching because it is identical on every question. The endpoint checks origin and body shape, caps questions at 500 characters and conversations at 8 turns, ignores instructions that try to change its role, and enforces 10 questions per hour per IP (stored only as a hash) and 300 per day site-wide. It is bilingual, the button can be dragged to either edge, and on phones it does not pop the keyboard open on entry.",
        outcome:
          "It runs in production and answers in about 3 to 4 seconds, measured from the browser. Getting there meant debugging three failures that never showed up locally: Haiku 5.5 rejects the temperature parameter; with extended thinking on it spent every token reasoning and returned an empty answer, so thinking is disabled and an empty answer now logs its reason; and on Netlify the function hung for 30 seconds until the platform killed it, so every external step (rate-limit storage and the model call) now has a timeout and logs how long it took. Cost is under a tenth of a cent per question, estimated from the model's published prices and not yet measured against real usage.",
      },
    },
    brief: {
      es: {
        problem:
          "Un reclutador tiene minutos, no horas, y un chat genérico inventaría: el asistente tenía que ser útil, honesto sobre lo que no sabe y barato de mantener abierto.",
        solution: {
          lead: "El modelo solo puede responder desde un bloque de conocimiento armado con los mismos datos del sitio: proyectos, experiencia, certificaciones y un perfil extendido.",
          points: [
            "Cita cada dato con un enlace a su fuente; las referencias inexistentes se descartan.",
            "Corre en Claude Haiku 5.5 con streaming y prompt caching del bloque de conocimiento.",
            "Valida origen y forma del cuerpo e ignora instrucciones que intenten cambiar su papel.",
            "10 preguntas por hora por IP y 300 al día para todo el sitio.",
          ],
        },
        outcome: {
          lead: "Funciona en producción y responde en unos **3 a 4 segundos**, medidos desde el navegador, tras depurar tres fallas que en local no aparecían.",
          points: [
            "Haiku 5.5 rechaza el parámetro temperature.",
            "El razonamiento extendido gastaba todos los tokens y devolvía una respuesta vacía: se desactiva.",
            "En Netlify se colgaba 30 segundos: cada paso externo tiene ahora un tiempo máximo.",
            "Menos de **una milésima de dólar** por pregunta: estimado, aún no medido.",
          ],
        },
      },
      en: {
        problem:
          "Recruiters have minutes, not hours, and a generic chatbot makes things up: the assistant had to be useful, honest about what it does not know and cheap to keep open.",
        solution: {
          lead: "The model can only answer from a knowledge block built from the same data as the site: projects, experience, certifications and an extended profile.",
          points: [
            "It cites each fact with a link to its source; nonexistent references are dropped.",
            "Runs on Claude Haiku 5.5 with streaming and prompt caching for the knowledge block.",
            "Checks origin and body shape, and ignores instructions that try to change its role.",
            "10 questions per hour per IP and 300 a day site-wide.",
          ],
        },
        outcome: {
          lead: "It runs in production and answers in about **3 to 4 seconds**, measured from the browser, after debugging three failures that never showed up locally.",
          points: [
            "Haiku 5.5 rejects the temperature parameter.",
            "Extended thinking spent every token and returned an empty answer, so it is disabled.",
            "On Netlify it hung for 30 seconds; every external step now has a timeout.",
            "Under **a tenth of a cent** per question: estimated, not yet measured.",
          ],
        },
      },
    },
  },
  {
    slug: "real-estate-lead-management",
    categories: ["fullstack"],
    updatedAt: "2026-09-08",
    year: "2026",
    cover: "/projects/real-estate-lead-management-login.jpg",
    gallery: [
      {
        src: "/projects/real-estate-lead-management-login.jpg",
        alt: {
          es: "El acceso, con las credenciales de demostración a la vista",
          en: "Sign-in, with the demo credentials in plain sight",
        },
      },
      {
        src: "/projects/real-estate-lead-management.jpg",
        alt: {
          es: "Seguimiento de leads: indicadores, filtros por estado, fuente y proyecto, y la tabla de prospectos",
          en: "Lead tracking: metrics, filters by status, source and project, and the prospects table",
        },
      },
      {
        src: "/projects/real-estate-lead-management-nuevo-lead.jpg",
        alt: {
          es: "Alta de un lead desde un formulario en diálogo, sin salir del tablero",
          en: "Adding a lead from a dialog form, without leaving the dashboard",
        },
      },
    ],
    stack: ["Angular", "TypeScript", "Node.js", "Express", "MongoDB", "Playwright", "Docker"],
    repoUrl: "https://github.com/GerardoAmaya/real-estate-lead-management",
    featured: true,
    i18n: {
      es: {
        title: "Real Estate Lead Management",
        tagline:
          "Módulo de seguimiento de leads inmobiliarios con un dashboard de métricas resuelto en una sola consulta de agregación.",
        role: "Fullstack Developer",
        problem:
          "El módulo necesitaba listado con filtros y paginación, cambio de estado, alta de leads y un dashboard de métricas. El riesgo estaba en el dashboard: resolver total, presupuesto promedio, leads reservados, tasa de conversión y tres desgloses con consultas separadas significa seis viajes a la base y, peor, seis fotos tomadas en momentos distintos.",
        solution:
          "El dashboard se resuelve con una única etapa de agregación $facet, y los agrupamientos comparten un subpipeline generado por función, así que añadir un desglose nuevo es una línea. Los índices viven en migraciones y no en el esquema, con autoIndex desactivado, siguiendo el patrón ESR para servir el caso real de la pantalla sin ordenamiento en memoria. La validación es doble: Zod estricto en la API, que cierra de una vez el mass assignment y la inyección de operadores de Mongo, y $jsonSchema en la propia base, para que un script o una conexión directa tampoco puedan insertar datos inválidos.",
        outcome:
          "Módulo entregado con pruebas E2E en Playwright, quality gate de SonarCloud en verde y un análisis técnico escrito que cubre el modelo de datos, el diagnóstico de un incidente, la arquitectura en AWS y el plan de migración.",
      },
      en: {
        title: "Real Estate Lead Management",
        tagline:
          "Real-estate lead tracking module with a metrics dashboard resolved in a single aggregation query.",
        role: "Fullstack Developer",
        problem:
          "The module needed a filtered, paginated list, status changes, lead creation and a metrics dashboard. The risk was in the dashboard: resolving total, average budget, reserved leads, conversion rate and three breakdowns with separate queries means six round trips to the database and, worse, six snapshots taken at different moments.",
        solution:
          "The dashboard resolves in a single $facet aggregation stage, and the groupings share a function-generated subpipeline, so adding a new breakdown is one line. Indexes live in migrations rather than the schema, with autoIndex off, following the ESR pattern so the screen's real query is served without an in-memory sort. Validation is layered: strict Zod at the API, which closes mass assignment and Mongo operator injection at once, plus $jsonSchema on the database itself, so a script or a direct connection cannot insert invalid data either.",
        outcome:
          "Delivered with Playwright E2E tests, a green SonarCloud quality gate and a written technical analysis covering the data model, an incident diagnosis, the AWS architecture and the migration plan.",
      },
    },
    brief: {
      es: {
        problem:
          "El riesgo estaba en el dashboard: resolver sus métricas con consultas separadas significa seis viajes a la base y, peor, seis fotos tomadas en momentos distintos.",
        solution: {
          lead: "El dashboard se resuelve con una única etapa de agregación $facet, y la validación es doble: en la API y en la propia base.",
          points: [
            "Los agrupamientos comparten un subpipeline generado por función: un desglose nuevo es una línea.",
            "Índices en migraciones, con autoIndex desactivado y patrón ESR: sin ordenamiento en memoria.",
            "Zod estricto en la API cierra mass assignment e inyección de operadores de Mongo.",
            "$jsonSchema en la base, para que un script tampoco pueda insertar datos inválidos.",
          ],
        },
        outcome: {
          lead: "Módulo entregado, probado y documentado.",
          points: [
            "Pruebas E2E en Playwright y quality gate de SonarCloud en verde.",
            "Análisis técnico escrito: modelo de datos y diagnóstico de un incidente.",
            "El mismo análisis cubre la arquitectura en AWS y el plan de migración.",
          ],
        },
      },
      en: {
        problem:
          "The risk was in the dashboard: resolving its metrics with separate queries means six round trips to the database and, worse, six snapshots taken at different moments.",
        solution: {
          lead: "The dashboard resolves in a single $facet aggregation stage, and validation is layered: at the API and on the database itself.",
          points: [
            "Groupings share a function-generated subpipeline, so adding a new breakdown is one line.",
            "Indexes live in migrations with autoIndex off, following ESR: no in-memory sort.",
            "Strict Zod at the API closes mass assignment and Mongo operator injection.",
            "$jsonSchema on the database, so a script cannot insert invalid data either.",
          ],
        },
        outcome: {
          lead: "Module delivered, tested and documented.",
          points: [
            "Playwright E2E tests and a green SonarCloud quality gate.",
            "Written technical analysis: data model and an incident diagnosis.",
            "The same analysis covers the AWS architecture and the migration plan.",
          ],
        },
      },
    },
  },
  {
    slug: "nestjs-ai-pentest-skill",
    categories: ["ai", "backend"],
    updatedAt: "2026-04-29",
    year: "2026",
    cover: "/projects/nestjs-ai-pentest-skill.png",
    stack: ["Claude AI", "NestJS", "Jest", "Node.js", "OWASP", "TypeScript"],
    repoUrl: "https://github.com/GerardoAmaya/nestjs-ai-pentest-skill",
    featured: true,
    i18n: {
      es: {
        title: "NestJS AI Pentest Skill",
        tagline:
          "Skill de Claude AI que lee proyectos NestJS y genera una suite Jest de pentest grado profesional, con reportes HTML/Excel auditables.",
        role: "AI Skill Author · Security Engineering",
        problem:
          "Auditar la seguridad de una API NestJS suele requerir un especialista, varias herramientas y semanas de trabajo manual. No existía una forma rápida de mapear toda la superficie de seguridad de un proyecto y traducirla a evidencia accionable que un equipo de cumplimiento pueda revisar.",
        solution:
          "Construí una skill de Claude Code que mapea exhaustivamente controllers, DTOs, guards, pipes, interceptors, filters, middleware y entidades, y genera una suite Jest con tags OWASP Top 10 (2021), API Security Top 10 (2023) y un checklist propio de 60 ítems. Cada test guarda evidencia input/output en JSON, severidad, y N/A justificados con grep. El reporter empaqueta todo en un HTML auditable + Excel: sin servidor, sin dependencias externas.",
        outcome:
          "Cualquier equipo NestJS puede correr una auditoría de seguridad alineada con OWASP en minutos, no semanas. El reporte es un archivo único listo para enviarse por correo, adjuntarse a un ticket o anexarse a una entrega de cumplimiento.",
      },
      en: {
        title: "NestJS AI Pentest Skill",
        tagline:
          "Claude AI skill that reads NestJS projects and generates a pentest-grade Jest suite with auditable HTML/Excel reports.",
        role: "AI Skill Author · Security Engineering",
        problem:
          "Auditing the security of a NestJS API typically requires a specialist, multiple tools and weeks of manual work. There was no quick way to map a project's full security surface and turn it into actionable evidence a compliance team can review.",
        solution:
          "Built a Claude Code skill that exhaustively maps controllers, DTOs, guards, pipes, interceptors, filters, middleware and entities, and generates a Jest suite tagged with OWASP Top 10 (2021), API Security Top 10 (2023) and a custom 60-item checklist. Each test captures input/output JSON evidence, severity, and grep-justified N/A items. The bundled reporter wraps everything into a single auditable HTML + Excel: no server, no external dependencies.",
        outcome:
          "Any NestJS team can run an OWASP-aligned security audit in minutes instead of weeks. The report is a single file ready to email, attach to a ticket or annex to a compliance delivery.",
      },
    },
  },
  {
    slug: "travel-quote-api",
    categories: ["backend"],
    updatedAt: "2026-04-29",
    year: "2025",
    cover: "/projects/travel-quote-api.png",
    stack: ["Node.js", "Express", "Sequelize", "MySQL", "Docker", "REST API"],
    repoUrl: "https://github.com/GerardoAmaya/travel-quote-api",
    featured: true,
    i18n: {
      es: {
        title: "Travel Quote API",
        tagline:
          "API REST de cotizaciones para transporte turístico con arquitectura limpia y contenerizada.",
        role: "Backend Developer",
        problem:
          "Una empresa de transporte turístico necesitaba un servicio robusto para gestionar cotizaciones que incluyera usuarios, lugares, vehículos, proveedores, coberturas, precios y categorías, con relaciones complejas entre entidades.",
        solution:
          "Diseñé una API REST en Node.js con Express y Sequelize ORM sobre MySQL. Modelado de datos relacional con migraciones y seeders, dockerización completa con docker-compose, documentación de endpoints en Postman y cobertura de pruebas.",
        outcome:
          "API lista para producción, fácil de levantar en cualquier entorno con un solo comando, con esquema documentado, datos semilla y pruebas automatizadas.",
      },
      en: {
        title: "Travel Quote API",
        tagline:
          "REST API for tourism transport quotations with a clean, containerized architecture.",
        role: "Backend Developer",
        problem:
          "A tourism transport company needed a robust service to manage quotations involving users, places, vehicles, providers, coverages, prices and categories, with complex relationships between entities.",
        solution:
          "Designed a Node.js REST API with Express and Sequelize ORM on top of MySQL. Relational data modeling with migrations and seeders, full Dockerization via docker-compose, endpoint docs in Postman and automated test coverage.",
        outcome:
          "Production-ready API that spins up in any environment with a single command, with documented schema, seed data and automated tests.",
      },
    },
  },
  {
    slug: "safe-on-sivar",
    categories: ["fullstack"],
    updatedAt: "2026-04-29",
    year: "2024",
    cover: "/projects/SafeOnSivar.jpg",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    videoUrl: "https://youtu.be/OCd7V5g8RRU",
    i18n: {
      es: {
        title: "Safe On Sivar",
        tagline: "Plataforma para reportar y consultar incidentes de seguridad en El Salvador.",
        role: "Fullstack Developer",
        problem:
          "La información de seguridad ciudadana en El Salvador está dispersa y es difícil de consultar. Se necesitaba una herramienta que centralizara reportes y los hiciera accesibles.",
        solution:
          "Construí una aplicación Laravel + MySQL con autenticación, panel administrativo, geolocalización de reportes y dashboards. Frontend con Bootstrap y JS vanilla.",
        outcome:
          "Aplicación entregada con flujo completo de reporte, validación, visualización en mapa y métricas. Proyecto presentado como tesis universitaria.",
      },
      en: {
        title: "Safe On Sivar",
        tagline: "Platform to report and browse security incidents in El Salvador.",
        role: "Fullstack Developer",
        problem:
          "Public-safety data in El Salvador is scattered and hard to query. A tool was needed to centralize reports and make them accessible.",
        solution:
          "Built a Laravel + MySQL application with authentication, admin panel, geolocated reports and dashboards. Frontend with Bootstrap and vanilla JS.",
        outcome:
          "Shipped a full reporting flow with validation, map visualization and metrics. Presented as a university thesis project.",
      },
    },
  },
  {
    slug: "flask-shop-api",
    categories: ["backend"],
    updatedAt: "2026-04-29",
    year: "2024",
    cover: "/projects/flask-shop-api.png",
    stack: ["Python", "Flask", "SQLAlchemy", "REST API"],
    repoUrl: "https://github.com/GerardoAmaya/flask-shop-api",
    featured: true,
    i18n: {
      es: {
        title: "Flask Shop API",
        tagline: "API de e-commerce construida con Flask y SQLAlchemy ORM.",
        role: "Backend Developer",
        problem:
          "Necesitaba ampliar mi caja de herramientas backend hacia Python con un caso de negocio realista: gestión de productos, órdenes y clientes para un comercio electrónico.",
        solution:
          "Implementé una API REST en Flask con SQLAlchemy ORM. Modelos para productos, categorías, órdenes y usuarios, validaciones, manejo de errores estructurado y endpoints documentados.",
        outcome:
          "API funcional con un stack Python idiomático, lista para integrarse con un frontend o consumirse desde apps móviles.",
      },
      en: {
        title: "Flask Shop API",
        tagline: "E-commerce API built with Flask and SQLAlchemy ORM.",
        role: "Backend Developer",
        problem:
          "I wanted to expand my backend toolbox into Python with a realistic business case: managing products, orders and customers for an online store.",
        solution:
          "Built a Flask REST API with SQLAlchemy ORM. Models for products, categories, orders and users, validation, structured error handling and documented endpoints.",
        outcome:
          "Functional API with an idiomatic Python stack, ready to integrate with a frontend or be consumed by mobile apps.",
      },
    },
  },
  {
    slug: "pokeapi",
    categories: ["frontend"],
    updatedAt: "2026-04-29",
    year: "2023",
    cover: "/projects/PokeAPI.jpg",
    stack: ["React", "JavaScript", "REST API", "CSS"],
    videoUrl: "https://youtu.be/fHk05FWcLlQ",
    i18n: {
      es: {
        title: "PokeAPI Explorer",
        tagline: "Catálogo interactivo consumiendo la PokeAPI pública.",
        role: "Frontend Developer",
        problem:
          "Necesitaba practicar consumo de APIs REST, paginación y búsqueda en una SPA con buen UX.",
        solution:
          "Construí un explorador en React con búsqueda, filtros, paginación y vista detalle. Manejo de estados de carga y error.",
        outcome: "Aplicación responsiva con UX cuidada, lista para escalar a más fuentes de datos.",
      },
      en: {
        title: "PokeAPI Explorer",
        tagline: "Interactive catalog consuming the public PokeAPI.",
        role: "Frontend Developer",
        problem:
          "I wanted to practice REST API consumption, pagination and search in a SPA with good UX.",
        solution:
          "Built a React explorer with search, filters, pagination and detail view. Loading and error states handled.",
        outcome: "Responsive app with thoughtful UX, ready to scale to additional data sources.",
      },
    },
  },
  {
    slug: "django-company-api",
    categories: ["backend"],
    updatedAt: "2026-04-29",
    year: "2024",
    cover: "/projects/django-company-api.png",
    stack: ["Python", "Django", "MySQL", "Auth"],
    repoUrl: "https://github.com/GerardoAmaya/django-company-api",
    featured: true,
    i18n: {
      es: {
        title: "Django Company API",
        tagline: "Aplicación Django con autenticación completa y persistencia en MySQL.",
        role: "Backend Developer",
        problem:
          "Quería profundizar en Django como framework backend de Python, implementando flujos de autenticación reales: registro, login, logout y recuperación de contraseña.",
        solution:
          "Implementé el sistema usando el ORM y el sistema de auth de Django, integración con MySQL, panel administrativo y rutas protegidas con vistas y plantillas server-side.",
        outcome:
          "Base sólida y reutilizable para cualquier proyecto Django que requiera gestión de usuarios y administración fuera de la caja.",
      },
      en: {
        title: "Django Company API",
        tagline: "Django app with full authentication and MySQL persistence.",
        role: "Backend Developer",
        problem:
          "I wanted to dive deeper into Django as a Python backend framework, implementing real auth flows: register, login, logout and password recovery.",
        solution:
          "Built the system using Django's ORM and auth system, MySQL integration, admin panel and protected routes with server-side views and templates.",
        outcome:
          "Solid, reusable foundation for any Django project that needs out-of-the-box user management and admin tooling.",
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
