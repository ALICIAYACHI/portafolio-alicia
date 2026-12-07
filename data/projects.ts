export interface ProjectContent {
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  participation: string[];
  results: string[];
  learnings: string[];
}

export interface Project {
  slug: string;
  featured: boolean;
  device: "laptop" | "phone";
  image?: string;
  images?: string[]; // Carrusel de múltiples capturas (ideal para device: "phone")
  accentLabel: { es: string; en: string };
  stack: string[];
  demoUrl?: string;
  githubUrl?: string;
  es: ProjectContent;
  en: ProjectContent;
}

export const projects: Project[] = [
  {
    slug: "turnoya-veterinaria",
    featured: true,
    device: "laptop",
    image: "/projects/turnoya1.png",
    images: [
      "/projects/turnoya1.png",
      "/projects/turnoya2.png",
      "/projects/turnoya3.png",
      "/projects/turnoya4.png",
      "/projects/turnoya5.png",
      "/projects/turnoya6.png",
      "/projects/turnoya7.png",
    ],
    accentLabel: { es: "Validado con piloto real", en: "Validated with real pilot" },
    stack: [
      "React",
      "Node.js",
      "Vercel",
      "Netlify",
      "Canva",
      "Design Thinking",
      "ITIL v3",
      "PMBOK",
      "Business Model Canvas",
    ],
    demoUrl: "https://turnoya-landing.vercel.app/",
    githubUrl: "https://github.com/AromSanchez/turnoya-landing.git",
    es: {
      title: "TurnoYa Veterinaria",
      subtitle: "Plataforma web de gestión y reserva de citas para veterinarias",
      period: "2026-2",
      role: "Desarrollo Full-Stack, validación UX y gestión de servicio TI",
      summary:
        "Plataforma web de reservas en línea y agenda centralizada con ficha digital de mascotas e historial clínico, validada en campo con Mr. Sabueso Veterinaria & Spa.",
      context:
        "Proyecto desarrollado en el curso de Emprendimiento y Gestión de Servicios de TI (2026-2), orientado a digitalizar la atención de veterinarias y spas de mascotas locales.",
      problem:
        "La gestión manual de citas por mensajes o llamadas generaba cruces de horarios, pérdida de información clínica de las mascotas y demoras en la atención diaria.",
      solution:
        "Diseñamos e implementamos una aplicación web con reserva guiada en 3 pasos, ficha digital por mascota, historial de atenciones, panel administrativo y landing page comercial con demo de marca blanca.",
      participation: [
        "Desarrollé el flujo frontend en React para reservar citas en 3 pasos, registrar mascotas y consultar historiales.",
        "Construí la lógica de servidor en Node.js para validar disponibilidad horaria, clientes y reservas.",
        "Publiqué la landing page comercial en Vercel con demo de marca blanca y formulario de solicitud de demostración.",
        "Ejecuté entrevistas de empatía y 15 entrevistas de validación del prototipo, aplicando mejoras directas según el feedback.",
        "Estructuré el modelo de negocio (Canvas), KPI, plan de marketing digital, gestión de incidencias con ITIL v3 y planificación con enfoque PMI.",
      ],
      results: [
        "Prototipo funcional implementado y validado con una veterinaria piloto real (Mr. Sabueso Veterinaria & Spa).",
        "15 entrevistas de validación completadas que permitieron depurar el flujo de reserva antes del piloto.",
        "Landing comercial desplegada en producción en Vercel lista para captar clientes.",
      ],
      learnings: [
        "Validar temprano con dueños de negocio evita construir funciones innecesarias y mejora la usabilidad real.",
        "Integrar prácticas de ITIL v3 y PMBOK ordena el soporte y las entregas incluso en equipos académicos.",
      ],
    },
    en: {
      title: "TurnoYa Veterinary",
      subtitle: "Web platform for booking and managing veterinary appointments",
      period: "2026-2",
      role: "Full-Stack Development, UX Validation & IT Service Management",
      summary:
        "Online booking platform and centralized schedule with digital pet records and visit history, validated in a real pilot with Mr. Sabueso Veterinaria & Spa.",
      context:
        "Built during the IT Entrepreneurship and Service Management course (2026-2) to help local veterinary clinics and pet spas digitize their daily operations.",
      problem:
        "Manual appointment booking via messages and phone calls caused double bookings, scattered pet records, and slow front-desk response times.",
      solution:
        "We created a web platform featuring a 3-step booking flow, digital pet profiles, appointment history, an admin dashboard, and a white-label commercial landing page.",
      participation: [
        "Built the React frontend for the 3-step booking flow, pet registration, and appointment history.",
        "Developed Node.js server logic to handle schedule availability, clients, and bookings.",
        "Deployed the commercial landing page on Vercel with a white-label demo and demo request form.",
        "Conducted empathy interviews and 15 prototype validation interviews, iterating the UI based on user feedback.",
        "Defined the Business Model Canvas, KPIs, digital marketing plan, ITIL v3 incident workflow, and PMI planning.",
      ],
      results: [
        "Working product tested and validated with a real pilot clinic (Mr. Sabueso Veterinaria & Spa).",
        "15 user validation interviews completed to refine the booking experience.",
        "Commercial landing page deployed live on Vercel.",
      ],
      learnings: [
        "Testing prototypes with real business owners uncovers usability bottlenecks early.",
        "Applying ITIL v3 and PMI practices brings clarity to delivery timelines and support.",
      ],
    },
  },
  {
    slug: "foodpass-comedor-universitario",
    featured: true,
    device: "laptop",
    image: "/projects/foodpass1.png", // TODO: sube tu captura en public/projects/ y descomenta esta línea
    images: [
      "/projects/foodpass1.png", 
      "/projects/foodpass2.jpeg",
      "/projects/foodpass3.jpeg",
      "/projects/foodpass4.jpeg",
      "/projects/foodpass5.jpeg",
      "/projects/foodpass6.jpeg",
      "/projects/foodpass7.jpeg",
    ], 
    accentLabel: { es: "Web + App Móvil en Tiempo Real", en: "Real-Time Web + Mobile App" },
    stack: ["Flutter", "Next.js", "Express.js", "Node.js", "PostgreSQL", "Socket.IO"],
    demoUrl: "https://landingfoodpass.onrender.com/",
    githubUrl: "https://github.com/adrianjsm79/FoodPass-Dashboard.git",
    es: {
      title: "FoodPass – Gestión de Comedor Universitario",
      subtitle: "Plataforma web y app móvil para compra anticipada, tickets digitales y control de stock en tiempo real",
      period: "2026-1",
      role: "Desarrollo Móvil (Flutter), Dashboard Web y Sincronización en Tiempo Real",
      summary:
        "Plataforma web y aplicación móvil para digitalizar la compra anticipada y el retiro de alimentos en comedores institucionales, con tickets digitales, control de ventas y stock, y sincronización en tiempo real.",
      context:
        "Proyecto Integrador desarrollado en los cursos de Aplicaciones Móviles Multiplataformas y Desarrollo de Aplicaciones Web Avanzado (2026-1), orientado a optimizar la atención en comedores universitarios.",
      problem:
        "Las largas filas presenciales en horas punta, la falta de visibilidad del menú disponible y el control manual de tickets dificultaban la atención ágil y el seguimiento de inventario.",
      solution:
        "Implementamos un ecosistema integrado con app móvil en Flutter para estudiantes y un dashboard administrativo en Next.js conectados a Node.js/Express, PostgreSQL y Socket.IO para gestionar pedidos, tickets digitales y stock al instante.",
      participation: [
        "Desarrollé funcionalidades de la aplicación móvil en Flutter para la consulta de productos, compras anticipadas y gestión de tickets digitales.",
        "Participé en el dashboard web en Next.js para la administración de productos, ventas, validación de tickets e inventario.",
        "Implementé actualización y comunicación en tiempo real mediante Socket.IO entre la app móvil y el panel web.",
        "Participé en la integración de frontend, backend (Node.js/Express.js: github.com/adrianjsm79/FoodPass-Backend) y PostgreSQL, además de la gestión de roles de usuario y modalidades de pago y consumo.",
      ],
      results: [
        "Digitalización integral del flujo de compra anticipada y retiro mediante tickets digitales.",
        "Sincronización instantánea de ventas y disponibilidad de stock en tiempo real con Socket.IO.",
        "Landing page desplegada en producción en Render y soporte multi-rol con distintas modalidades de pago y consumo sobre PostgreSQL.",
      ],
      learnings: [
        "Sincronizar clientes móviles en Flutter y paneles web en Next.js mediante Socket.IO requiere eventos bien estructurados y estados consistentes.",
        "Modelar roles de usuario y modalidades de consumo desde la base de datos simplifica la escalabilidad del sistema.",
      ],
    },
    en: {
      title: "FoodPass – University Cafeteria Management System",
      subtitle: "Web platform and mobile app for advance meal ordering, digital tickets, and live stock control",
      period: "2026-1",
      role: "Mobile Development (Flutter), Web Dashboard & Real-Time Sync",
      summary:
        "Web platform and mobile application designed to digitize advance food purchases and pickup in institutional cafeterias, featuring digital tickets, sales and stock control, and real-time synchronization.",
      context:
        "Capstone Project built across Cross-Platform Mobile Applications and Advanced Web Application Development courses (2026-1) to streamline university cafeteria service.",
      problem:
        "Long peak-hour queues, lack of real-time menu availability, and manual ticket handling slowed down service and inventory tracking.",
      solution:
        "Built an integrated ecosystem combining a Flutter mobile app for students and a Next.js admin dashboard backed by Node.js/Express, PostgreSQL, and Socket.IO for instant order, ticket, and stock management.",
      participation: [
        "Developed mobile application features in Flutter for browsing products, placing advance orders, and managing digital tickets.",
        "Contributed to the Next.js web dashboard for managing products, sales, ticket validation, and inventory.",
        "Implemented real-time updates and communication using Socket.IO between mobile and web clients.",
        "Collaborated on integrating frontend, Node.js/Express.js backend (github.com/adrianjsm79/FoodPass-Backend), and PostgreSQL, including user roles and payment/consumption modes.",
      ],
      results: [
        "End-to-end digitization of advance meal ordering and pickup through digital tickets.",
        "Instant synchronization of sales and stock availability via Socket.IO.",
        "Landing page deployed live on Render with a multi-role architecture supporting diverse payment and consumption workflows on PostgreSQL.",
      ],
      learnings: [
        "Keeping Flutter mobile apps and Next.js dashboards in sync over Socket.IO requires clean event schemas and consistent state handling.",
        "Designing user roles and consumption modes early in PostgreSQL simplifies system scalability.",
      ],
    },
  },
  {
    slug: "ecommerce-tienda-moda",
    featured: true,
    device: "phone",
    image: "/projects/smartfashion1.png",
    images: [
      "/projects/smartfashion1.png",
      "/projects/smartfashion2.png",
      "/projects/smartfashion3.png",
      "/projects/smartfashion4.png",
      "/projects/smartfashion5.png",
      "/projects/smartfashion6.png",
      "/projects/smartfashion7.png",
    ],
    accentLabel: { es: "Web + App Móvil Android", en: "Web + Android Mobile App" },
    stack: ["React", "Angular", "Kotlin", "Android", "Spring Boot", "Django", "Scrum"],
    githubUrl: "https://github.com/Rodopqsi/SmartFashion.git",
    es: {
      title: "E-commerce de Tienda y Moda",
      subtitle: "Sistema integral omnicanal de ventas, inventario y app móvil en campo",
      period: "2025-2",
      role: "Integrante de equipo Scrum · Desarrollo Web, Móvil y Pruebas",
      summary:
        "Ecosistema multiplataforma que conecta una tienda web, una app Android en Kotlin para ventas en campo y un backend empresarial con alertas de stock en tiempo real.",
      context:
        "Proyecto Integrador (2025-2) que articula cuatro cursos: Desarrollo de Aplicaciones Web, Programación en Móviles, Aplicaciones Empresariales y Construcción y Pruebas de Software.",
      problem:
        "Las tiendas de moda con ventas tanto en local como en línea suelen sufrir desincronización de inventario, quiebres de stock no detectados a tiempo y reportes manuales.",
      solution:
        "Desarrollamos una solución integrada con portal web para clientes, app móvil Android para vendedores en tienda/campo y backend centralizado con reportes automatizados en PDF y Excel.",
      participation: [
        "Participé bajo metodología Scrum con roles definidos y entregas incrementales por sprint.",
        "Colaboré en las vistas web (React/Angular) para consulta de catálogo, pedidos en línea y estado de inventario.",
        "Desarrollé módulos en Kotlin (Android) para registro de ventas en campo, consulta de stock en tiempo real y alertas de productos agotados.",
        "Apoyé en la lógica backend (Spring Boot/Django) y en la ejecución de pruebas unitarias, de integración y validaciones.",
      ],
      results: [
        "Sincronización unificada entre pedidos web y ventas registradas desde dispositivos Android.",
        "Generación automatizada de reportes operativos en formatos PDF y Excel.",
        "Cobertura de pruebas unitarias e integración para asegurar la consistencia del stock.",
      ],
      learnings: [
        "Trabajar por sprints con entregables integrados exige contratos claros de API entre web, móvil y backend.",
        "Automatizar validaciones reduce errores críticos en operaciones de inventario.",
      ],
    },
    en: {
      title: "Fashion Store E-commerce",
      subtitle: "Omnichannel sales and inventory system with Android field app",
      period: "2025-2",
      role: "Scrum Team Member · Web, Mobile & QA Development",
      summary:
        "Multi-platform system connecting an online storefront, a Kotlin Android app for in-store sales, and an enterprise backend with real-time stock alerts.",
      context:
        "Capstone Project (2025-2) integrating four courses: Web Application Development, Mobile Programming, Enterprise Applications, and Software Construction & Testing.",
      problem:
        "Fashion retailers selling both online and in person often face inventory mismatches, late out-of-stock alerts, and time-consuming manual reporting.",
      solution:
        "We built a unified system combining a customer web store, an Android app for sales staff, and a centralized backend with automated PDF and Excel reports.",
      participation: [
        "Worked within a Scrum team with defined roles and sprint-based deliverables.",
        "Contributed to web interfaces (React/Angular) for product browsing, online orders, and stock tracking.",
        "Built Kotlin (Android) screens for field sales registration, live stock checks, and low-stock alerts.",
        "Supported backend endpoints (Spring Boot/Django) and wrote unit, integration, and validation tests.",
      ],
      results: [
        "Unified inventory sync between web orders and Android field sales.",
        "Automated PDF and Excel operational reports.",
        "Unit and integration test suite protecting stock accuracy.",
      ],
      learnings: [
        "Coordinating web, mobile, and backend teams requires clear API contracts from sprint one.",
        "Automated test validations prevent critical inventory bugs.",
      ],
    },
  },
  {
    slug: "ecommerce-barbershop",
    featured: false,
    device: "laptop",
    image: "/projects/barbershop.png",
    accentLabel: { es: "OAuth 2.0 + Facturación PDF", en: "OAuth 2.0 + PDF Invoicing" },
    stack: ["Laravel", "Inertia.js", "React", "CSS", "MySQL", "OAuth 2.0"],
    githubUrl: "https://github.com/FRANK17d/E-commerce-Barberia.git",
    es: {
      title: "E-commerce Barbershop",
      subtitle: "Tienda en línea de productos de barbería con login social y boletas PDF",
      period: "2025-1",
      role: "Desarrollo Full-Stack",
      summary:
        "Aplicación web de comercio electrónico con catálogo dinámico, inicio de sesión con Google, emisión automática de comprobantes PDF por correo y soporte vía WhatsApp.",
      context:
        "Proyecto desarrollado en el curso Desarrollo de Aplicaciones en Internet (2025-1) enfocado en experiencias de compra rápidas y automatización postventa.",
      problem:
        "Los clientes abandonaban compras por procesos largos de registro y la tienda invertía tiempo manual emitiendo comprobantes y respondiendo consultas básicas.",
      solution:
        "Implementamos una SPA fluida con Laravel, Inertia.js y React, autenticación rápida con Google (OAuth 2.0), envío automático de boletas PDF y contacto directo por WhatsApp.",
      participation: [
        "Construí el catálogo interactivo con control de stock, galería de imágenes y detalle de productos.",
        "Integré el registro e inicio de sesión mediante Google OAuth 2.0.",
        "Implementé la generación automática de facturas/comprobantes en PDF enviados al correo del comprador.",
        "Añadí canal directo de soporte al cliente integrado con WhatsApp.",
      ],
      results: [
        "Flujo de compra completo desde autenticación con un clic hasta recepción de comprobante PDF por correo.",
        "Interfaz reactiva sin recargas de página gracias a Inertia.js + React.",
      ],
      learnings: [
        "Combinar Laravel con Inertia.js y React acelera el desarrollo full-stack manteniendo una experiencia SPA fluida.",
        "Automatizar comprobantes y canales de soporte mejora la confianza del comprador.",
      ],
    },
    en: {
      title: "Barbershop E-commerce",
      subtitle: "Online grooming store with Google login and automated PDF receipts",
      period: "2025-1",
      role: "Full-Stack Development",
      summary:
        "E-commerce web app featuring a live-stock catalog, Google OAuth 2.0 authentication, automated PDF receipts via email, and integrated WhatsApp support.",
      context:
        "Developed in the Internet Application Development course (2025-1) focusing on frictionless checkout and post-purchase automation.",
      problem:
        "Shoppers dropped off during lengthy sign-ups, while store staff spent manual effort generating receipts and answering product questions.",
      solution:
        "Built a fast SPA with Laravel, Inertia.js, and React featuring one-click Google sign-in, automated PDF invoice emails, and direct WhatsApp customer support.",
      participation: [
        "Built the product catalog with live stock indicators, image previews, and detailed views.",
        "Integrated user registration and login with Google OAuth 2.0.",
        "Implemented automated PDF invoice generation and email delivery after checkout.",
        "Added direct WhatsApp customer support integration.",
      ],
      results: [
        "End-to-end checkout flow from one-click Google login to automated PDF email receipt.",
        "Smooth single-page experience powered by Laravel, Inertia.js, and React.",
      ],
      learnings: [
        "Laravel + Inertia.js + React delivers a snappy SPA feel with clean backend architecture.",
        "Automating receipts and support channels boosts customer trust.",
      ],
    },
  },
  {
    slug: "reservas-entradas-cine",
    featured: false,
    device: "laptop",
    image: "/projects/reservacine.png",
    accentLabel: { es: "Validación de butacas en vivo", en: "Live seat validation" },
    stack: ["Java", "Apache NetBeans", "Oracle Database", "POO"],
    githubUrl: "https://github.com/ALICIAYACHI/reservas-entradas-cine.git",
    es: {
      title: "Sistema de Reservas de Entradas de Cine",
      subtitle: "Aplicación de escritorio para gestión de cartelera, butacas y tickets PDF",
      period: "2024-2",
      role: "Desarrollo Java y Base de Datos Oracle",
      summary:
        "Sistema transaccional en Java con persistencia en Oracle para gestionar cartelera, seleccionar butacas sin duplicados y emitir tickets digitales en PDF.",
      context:
        "Proyecto del curso Programación Orientada a Objetos (2024-2) orientado a modelar reglas de negocio reales bajo arquitectura orientada a objetos.",
      problem:
        "La asignación manual de asientos provocaba reservas duplicadas en funciones con alta demanda y errores en el cálculo de pagos y comprobantes.",
      solution:
        "Desarrollamos una aplicación en Java conectada a Oracle que valida el estado de cada asiento en tiempo real antes de confirmar la compra y genera tickets digitales en PDF.",
      participation: [
        "Modelé clases y lógica de negocio bajo principios de Programación Orientada a Objetos en Java.",
        "Implementé la validación de disponibilidad de asientos en tiempo real contra la base de datos Oracle.",
        "Desarrollé el registro de usuarios, consulta de cartelera, flujo de pago y generación de boletas en PDF.",
      ],
      results: [
        "Eliminación de reservas duplicadas mediante validación transaccional de asientos.",
        "Emisión automática de tickets digitales y boletas en formato PDF.",
      ],
      learnings: [
        "Una buena estructura de clases y validaciones en base de datos garantiza integridad en operaciones concurrentes.",
      ],
    },
    en: {
      title: "Cinema Ticket Booking System",
      subtitle: "Desktop app for showtime management, seat locking, and PDF tickets",
      period: "2024-2",
      role: "Java & Oracle Database Development",
      summary:
        "Transactional Java application backed by Oracle Database to manage showtimes, prevent duplicate seat bookings, and issue digital PDF tickets.",
      context:
        "Built for the Object-Oriented Programming course (2024-2) to apply OOP principles to real ticketing workflows.",
      problem:
        "Manual seat assignment caused double-booked seats during peak showtimes and billing discrepancies.",
      solution:
        "Created a Java desktop system connected to Oracle that validates seat availability in real time prior to payment and generates digital PDF tickets.",
      participation: [
        "Designed domain classes and business rules applying OOP principles in Java.",
        "Implemented real-time seat validation against Oracle Database.",
        "Built user registration, movie schedule management, payment flow, and PDF ticket generation.",
      ],
      results: [
        "Prevented duplicate seat reservations through real-time database validation.",
        "Automated digital PDF ticket and receipt generation.",
      ],
      learnings: [
        "Clean object-oriented design paired with database constraints keeps transactional data reliable.",
      ],
    },
  },
  {
    slug: "notesync-notas-colaborativas",
    featured: false,
    device: "laptop",
    image: "/projects/notessync.png",
    accentLabel: { es: "Tiempo real con Socket.io", en: "Real-time via Socket.io" },
    stack: ["Node.js", "Express", "Socket.io", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/ALICIAYACHI/NotesOnline.git",
    es: {
      title: "NoteSync – Notas Colaborativas",
      subtitle: "Plataforma web de edición simultánea de notas en tiempo real",
      period: "2024-1",
      role: "Desarrollo Backend y Tiempo Real",
      summary:
        "Aplicación web colaborativa que permite crear, editar y compartir notas simultáneamente desde distintos dispositivos mediante WebSockets.",
      context:
        "Proyecto del curso Diseño de Interfaces de Programación (2024-1) enfocado en comunicación bidireccional de baja latencia.",
      problem:
        "Compartir apuntes por archivos estáticos obligaba a enviar múltiples versiones y generaba pérdida de cambios al trabajar en equipo.",
      solution:
        "Implementamos una plataforma ligera con Node.js, Express y Socket.io que sincroniza los cambios al instante entre todos los usuarios conectados a una nota.",
      participation: [
        "Configuré el servidor en Node.js y Express junto con los eventos de salas y sincronización en Socket.io.",
        "Implementé la lógica de edición simultánea evitando conflictos de escritura entre dispositivos.",
        "Diseñé una interfaz limpia y adaptable para escritorio y móvil.",
      ],
      results: [
        "Sincronización instantánea multi-dispositivo sin necesidad de recargar la página.",
        "Interfaz ligera y responsiva enfocada en la escritura sin distracciones.",
      ],
      learnings: [
        "Comprendí el ciclo de eventos bidireccionales con WebSockets y cómo manejar estados compartidos en tiempo real.",
      ],
    },
    en: {
      title: "NoteSync – Collaborative Notes",
      subtitle: "Real-time multi-device collaborative note-taking web app",
      period: "2024-1",
      role: "Backend & Real-Time Development",
      summary:
        "Collaborative web platform allowing users to create, edit, and share notes simultaneously across devices using WebSockets.",
      context:
        "Created in the Programming Interface Design course (2024-1) exploring low-latency bidirectional communication.",
      problem:
        "Sharing static note files created version confusion and overwritten edits during group study sessions.",
      solution:
        "Built a lightweight app with Node.js, Express, and Socket.io that broadcasts edits instantaneously to every connected device.",
      participation: [
        "Set up the Node.js and Express server with room-based Socket.io event synchronization.",
        "Implemented conflict-free simultaneous editing across multiple devices.",
        "Designed a clean, responsive interface for desktop and mobile browsers.",
      ],
      results: [
        "Instant multi-device synchronization with zero page reloads.",
        "Distraction-free, responsive writing interface.",
      ],
      learnings: [
        "Learned event-driven WebSocket architecture and real-time shared state management.",
      ],
    },
  },
];