import type { ImageMetadata } from "astro";
import logoCapitalizarme from "../images/empresas/capitalizarme.svg";
import logoCapitalizarmeOscuro from "../images/empresas/capitalizarme-oscuro.svg";
import logoAsiamerica from "../images/empresas/asiamerica.png";
import logoAsiamericaOscuro from "../images/empresas/asiamerica-oscuro.png";
import logoAbstract from "../images/empresas/abstract-digital.png";
import logoAbstractOscuro from "../images/empresas/abstract-digital-oscuro.png";
import logoLoquace from "../images/empresas/loquace.png";
import logoMelon from "../images/empresas/melon.png";
import logoMelonOscuro from "../images/empresas/melon-oscuro.png";

// Todos los textos del sitio. Para actualizar el portafolio, basta con editar este archivo.

export const perfil = {
  nombre: "Luis Corrales",
  rol: "Desarrollador Full Stack",
  titular: "Desarrollo plataformas web de punta\u00a0a\u00a0punta, del modelo de datos a la interfaz.",
  intro:
    "Soy Ingeniero Civil en Informática de la Universidad Técnica Federico Santa María. Hoy trabajo en Capitalizarme, un marketplace que busca democratizar la inversión inmobiliaria, donde mejoro las plataformas que usan brokers e inmobiliarias con Python, Django, React y Next.js.",
  lugar: "Santiago, Chile",
  linkedin: "https://www.linkedin.com/in/luiscorralesp/",
  github: "https://github.com/Lewis19K",
  cv: "assets/CV.pdf",
};

export const sobreMi = {
  intro: "Soy analítico, autodidacta y orientado al detalle. Me gusta entender bien un problema antes de resolverlo.",
  detalle:
    "Al desarrollar, pienso en el negocio, en las personas que usarán la solución y en la arquitectura que la sostiene. Evalúo alternativas, anticipo riesgos y busco la opción más simple que funcione bien a largo plazo. Me mantengo aprendiendo por iniciativa propia y llevo lo que aprendo a mi trabajo.",
};

export interface Trabajo {
  empresa: string;
  sitio?: string;
  logo: ImageMetadata;
  // Versión para el modo oscuro; sin ella se usa la misma en ambos.
  logoOscuro?: ImageMetadata;
  cargo: string;
  periodo: string;
  resumen: string;
  // Un punto puede llevar un eje, que se muestra como título.
  puntos: (string | { eje: string; texto: string })[];
  tecnologias: string[];
}

export const experiencia: Trabajo[] = [
  {
    empresa: "Capitalizarme",
    sitio: "https://www.capitalizarme.com/",
    logo: logoCapitalizarme,
    logoOscuro: logoCapitalizarmeOscuro,
    cargo: "Desarrollador Full Stack",
    periodo: "Sept. 2026 – hoy",
    resumen:
      "Marketplace que busca democratizar la inversión inmobiliaria, conectando a inversionistas, inmobiliarias y brokers. Desarrollo y mejoro los sistemas con los que trabajan cada día.",
    puntos: [
      "Desarrollo nuevas funcionalidades de punta a punta: modelo de datos y APIs REST en Django, e interfaces en React y Next.js.",
      "Integro los distintos sistemas de la plataforma mediante APIs y eventos, para que la información sea consistente en todo el proceso de venta.",
      "Mantengo y mejoro los sistemas existentes: optimizo consultas, caché y búsquedas, y resuelvo problemas en producción para que sean rápidos y confiables.",
      "Trabajo junto a operaciones, producto y diseño para que cada mejora resuelva un problema real del negocio, con revisión de código, pruebas automatizadas e integración continua.",
    ],
    tecnologias: ["Python", "Django", "Next.js", "React", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "Typesense", "AWS"],
  },
  {
    empresa: "Asiamerica",
    sitio: "https://asiamerica.cl/",
    logo: logoAsiamerica,
    logoOscuro: logoAsiamericaOscuro,
    cargo: "Ingeniero Full Stack",
    periodo: "Jul. 2025 – Sept. 2026",
    resumen:
      "Importadora que vende sus propias marcas en distintos marketplaces. Desarrollé y mejoré los sistemas internos que sostienen su operación 24/7. Diseñé cada módulo y panel para que los usuarios pudieran gestionar, auditar y corregir errores con total independencia, lo que redujo la carga de informática y dejó más tiempo para desarrollar.",
    puntos: [
      {
        eje: "ERP interno",
        texto:
          "Monolito modular de más de 180 mil líneas que concentra la lógica del negocio. Desarrollé módulos de devoluciones masivas y automáticas, comisiones y gestión de stock, con procesamiento asíncrono en Celery y Redis.",
      },
      {
        eje: "Integración con marketplaces",
        texto:
          "Desarrollé integraciones con más de 10 APIs de marketplaces y e-commerce, y mejoré la sincronización de pedidos y stock.",
      },
      {
        eje: "Control antifraude",
        texto:
          "Gerencia me confió resolver una necesidad crítica: dar control y trazabilidad a los pedidos y su despacho. Rediseñé la arquitectura del proceso para cerrar brechas de seguridad y desarrollé el sistema completo, con detección de operaciones sospechosas según criterios de gerencia y un panel de aprobación.",
      },
      {
        eje: "Despacho en bodega",
        texto:
          "Trabajé en la aplicación que agiliza los despachos con escaneo de códigos QR y de barras. Permite a los supervisores organizar equipos, paralelizar el trabajo y priorizar los pedidos según su plazo de entrega.",
      },
      {
        eje: "Continuidad operacional",
        texto:
          "Corregí errores de raíz y reemplacé tareas que antes requerían un ticket por herramientas dentro de las propias aplicaciones. También mejoré la infraestructura en AWS y los pipelines de despliegue.",
      },
    ],
    tecnologias: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "Angular", "TypeScript", "AWS", "Docker", "GitLab CI/CD"],
  },
  {
    empresa: "Abstract Digital",
    sitio: "https://www.abstractdw.com/",
    logo: logoAbstract,
    logoOscuro: logoAbstractOscuro,
    cargo: "Software Developer Intern",
    periodo: "Ene. 2023 – Mar. 2023",
    resumen:
      "Empresa chilena de desarrollo de software, creadora del videojuego Mix the Forgotten. Desarrollé tres extensiones del editor de Unity para que su equipo diseñara contenido de forma visual, más rápido y con menos errores:",
    puntos: [
      {
        eje: "Importación de assets gráficos",
        texto:
          "Integra modelos 3D al sistema de crafteo del juego: ajusta su escala, posición y propiedades, y genera el prefab listo para usar, evitando inconsistencias.",
      },
      {
        eje: "Diseño de niveles",
        texto:
          "Permite diseñar el terreno sobre una grilla, agregar elementos del juego y guardar los niveles para reutilizarlos.",
      },
      {
        eje: "Creación de objetos y recetas",
        texto:
          "Permite armar visualmente la receta de un objeto, por ejemplo un martillo, eligiendo sus ingredientes y su orden. A partir de ese diseño genera automáticamente la receta y el prefab, que el equipo luego personaliza.",
      },
    ],
    tecnologias: ["Unity", "C#", "Editor Scripting", "GitLab"],
  },
  {
    empresa: "Loquace",
    sitio: "https://arsis.feriadesoftware.cl/index.html",
    logo: logoLoquace,
    cargo: "Desarrollador Full Stack",
    periodo: "Mar. 2022 – Dic. 2022",
    resumen:
      "Plataforma para entrenar habilidades de comunicación, inspirada en el libro «Cómo ganar amigos e influir sobre las personas» y pensada para psicólogos, coaches, colegios y universidades. Unía una aplicación de realidad virtual con un sitio web de resultados.",
    puntos: [
      {
        eje: "Aplicación de realidad virtual",
        texto:
          "Tuve una participación central en el desarrollo de la aplicación en Unity, desde la base del código hasta el diseño de las interfaces. Simulaba conversaciones y situaciones cotidianas, analizaba las respuestas y el lenguaje no verbal, y entregaba un puntaje con retroalimentación para mejorar.",
      },
      {
        eje: "Conversación por voz",
        texto: "Integré los servicios de IBM Watson para que los personajes pudieran escuchar y responder al usuario.",
      },
      {
        eje: "Datos y dashboard web",
        texto:
          "Integré la aplicación con Firestore y la conecté con el sitio web, donde cada persona iniciaba sesión para revisar sus resultados y su retroalimentación.",
      },
    ],
    tecnologias: ["Unity", "C#", "IBM Watson", "Firestore", "Angular"],
  },
  {
    empresa: "Empresas Melón",
    sitio: "https://www.melon.cl/",
    logo: logoMelon,
    logoOscuro: logoMelonOscuro,
    cargo: "Practicante de procesos TI",
    periodo: "Ene. 2021 – Abr. 2021",
    resumen:
      "La empresa se preparaba para adoptar SAP como nuevo ERP y necesitaba documentar sus procesos internos de forma transversal. Participé en ese levantamiento:",
    puntos: [
      "Entrevisté a personas de toda la empresa para entender cómo trabajaban y qué necesitaban.",
      "Analicé y documenté cientos de procesos de áreas como contabilidad, finanzas, logística y recursos humanos, modelados en BPMN con Bizagi.",
      "Dejé esa documentación como base para el equipo encargado de implementar SAP.",
    ],
    tecnologias: ["BPMN", "Bizagi Modeler"],
  },
];

// De lo que ve el usuario hacia abajo.
export const capas = [
  { nombre: "Interfaz", tecnologias: "React, Next.js, TypeScript, Angular, Tailwind CSS", donde: "Capitalizarme, Asiamerica, Iglesia Bautista El Salvador" },
  { nombre: "APIs y servicios", tecnologias: "Python, Django, Django REST Framework", donde: "Capitalizarme, Asiamerica" },
  { nombre: "Eventos y tareas", tecnologias: "RabbitMQ, Celery, AWS Lambda", donde: "Capitalizarme, Asiamerica" },
  { nombre: "Datos y búsqueda", tecnologias: "PostgreSQL, Redis, Typesense, Firestore", donde: "Capitalizarme, Asiamerica, Loquace" },
  { nombre: "Infraestructura y calidad", tecnologias: "AWS, Docker, GitHub Actions, GitLab CI/CD, Selenium", donde: "Capitalizarme, Asiamerica" },
];

export const ia = {
  intro:
    "La IA es parte de mi forma de desarrollar. Diseño el entorno en que trabajan los agentes y decido qué entra al código.",
  practicas: [
    { titulo: "Orquestación", texto: "Coordino varios agentes de Claude Code en paralelo con Herdr, cada uno en su copia del repositorio y con un encargo acotado." },
    { titulo: "Harness", texto: "Ajusto contexto, herramientas, permisos y hooks, y mido si cada cambio realmente mejora el resultado." },
    { titulo: "Skills y subagentes", texto: "Convierto el conocimiento de cada proyecto en skills reutilizables y en agentes de revisión, pruebas y migraciones." },
    { titulo: "Verificación", texto: "Pruebas, revisión de código y mi aprobación antes de integrar cualquier cambio." },
  ],
};

export const educacion = [
  { titulo: "Ingeniería Civil en Informática", lugar: "Universidad Técnica Federico Santa María", periodo: "2018 – 2024, titulado" },
  { titulo: "Enseñanza Media", lugar: "Instituto Nacional General José Miguel Carrera", periodo: "2012 – 2017" },
];

export const certificaciones = [
  { titulo: "Meta Front-End Developer", lugar: "Meta", periodo: "Marzo de 2025" },
];
