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

export const enfoque = {
  intro:
    "Antes de escribir código, analizo el problema completo: a quién afecta, qué parte del negocio toca y qué se necesita resolver de verdad.",
  detalle: [
    "Evalúo las alternativas desde la arquitectura: dónde debe vivir cada regla, qué sistemas se ven afectados, cómo se comportará al crecer y cuánto costará mantenerlo. Entre dos opciones que resuelven bien el problema, elijo la más simple.",
    "También anticipo lo que puede salir mal: casos borde, datos existentes, compatibilidad, seguridad, rendimiento y orden de despliegue. Así, cada cambio llega a producción pensado y probado.",
  ],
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
  productos?: { nombre: string; texto: string }[];
  puntos: string[];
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
      "Marketplace inmobiliario que busca democratizar la inversión en propiedades, conectando a inversionistas, inmobiliarias y brokers. Mantengo y mejoro el software con el que opera el negocio, y desarrollo nuevas funcionalidades de punta a punta, principalmente en dos productos:",
    productos: [
      {
        nombre: "Broker Center",
        texto:
          "La plataforma con la que los brokers asesoran a sus clientes. Mejoro cómo encuentran, comparan y cotizan proyectos: buscador, filtros, mapa, listas, cotizador y solicitud de visitas.",
      },
      {
        nombre: "Seller Center",
        texto:
          "El panel donde las inmobiliarias administran su oferta. Les doy más autonomía y control sobre lo que publican: proyectos, unidades, carga masiva de stock, fechas de entrega y condiciones comerciales.",
      },
    ],
    puntos: [
      "Convierto necesidades del negocio en soluciones concretas junto a operaciones, producto y diseño, desde el análisis del problema hasta su puesta en producción.",
      "Cuido que precios, cuotas y datos de brokers sean consistentes entre los sistemas que participan en una venta, integrados mediante APIs y eventos con RabbitMQ y AWS Lambda.",
      "Investigo y resuelvo problemas en producción, y optimizo consultas y búsquedas con PostgreSQL, Redis y Typesense, para dar continuidad a la operación comercial.",
      "Trabajo con Kanban, revisión de código, pruebas automatizadas e integración continua.",
    ],
    tecnologias: ["Python", "Django", "PostgreSQL", "Redis", "RabbitMQ", "Typesense", "Next.js", "React", "TypeScript", "AWS Lambda"],
  },
  {
    empresa: "Asiamerica",
    sitio: "https://asiamerica.cl/",
    logo: logoAsiamerica,
    logoOscuro: logoAsiamericaOscuro,
    cargo: "Ingeniero Full Stack",
    periodo: "Jul. 2025 – Sept. 2026",
    resumen: "ERP interno de retail, con una base de código de más de 180 mil líneas y operación 24/7.",
    puntos: [
      "Evolución de la arquitectura backend y diseño de sistemas de procesamiento asíncrono con Django, Celery y Redis.",
      "Integraciones con más de 10 APIs de e-commerce y marketplaces para automatizar la sincronización de pedidos y stock.",
      "Mejoras de infraestructura en AWS: EC2, workers en segundo plano y pipelines de despliegue.",
      "Refactorización de módulos heredados hacia un monolito modular, con documentación técnica y revisión de código.",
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
      "Herramientas internas y scripts de automatización en Unity para agilizar la creación de assets, en un equipo con Scrum y Kanban.",
    puntos: [],
    tecnologias: ["Unity", "C#", "Editor Scripting", "GitLab"],
  },
  {
    empresa: "Loquace",
    sitio: "https://arsis.feriadesoftware.cl/index.html",
    logo: logoLoquace,
    cargo: "Desarrollador Full Stack",
    periodo: "Mar. 2022 – Dic. 2022",
    resumen:
      "Simulación de realidad virtual para entrenar habilidades comunicacionales: lógica en Unity, interacción por voz con IBM Watson, datos en Firestore y un dashboard web de métricas.",
    puntos: [],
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
      "Levantamiento y modelado de procesos de negocio para la implementación del ERP SAP, y traducción de necesidades de distintas áreas a especificaciones técnicas.",
    puntos: [],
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
