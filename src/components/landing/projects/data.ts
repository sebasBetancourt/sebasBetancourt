import { IconType } from "react-icons";
import {
  SiTailwindcss, SiReact, SiVite, SiFastify, SiTypescript, SiMongodb,
  SiZod, SiJsonwebtokens, SiSwagger, SiVitest, SiDocker, SiReactrouter,
  SiGo, SiPostgresql, SiRedis, SiGoogle, SiNatsdotio, SiGithubactions, SiOpenapiinitiative
} from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";
import type { Lang } from "@/i18n/dictionaries";

export type RoadmapStep = { label: string; done: boolean };

export type Project = {
  title: string;
  status?: "live" | "in-progress";
  roadmap?: RoadmapStep[];
  description: string;
  features: string[];
  techStack: { name: string; icon?: IconType; color?: string }[];
  visual: {
    title: string;
    bgColor: string;
    image: string;
    imageHover?: string;
  };
  links?: {
    demo?: string;
    docs?: string;
    frontend?: string;
    backend?: string;
    repo?: string;
  };
};

const PROJECTS_ES: Project[] = [
  {
    title: "PelixFlix",
    description: "Plataforma de streaming full-stack donde puedes explorar y ver cerca de 10.000 películas, series y anime, calificarlos y reseñarlos, y guardar favoritos y tu propia lista. Incluye un panel de administración para curar el catálogo, moderar reseñas y lanzar sincronizaciones.",
    features: [
      "Ver películas, series y anime desde el navegador: explorar por categoría, buscar por nombre con paginación, clasificaciones, favoritos y \"Mi Lista\".",
      "API en Fastify 5 + TypeScript con arquitectura por capas (routes → controllers → services → repositories), validación con Zod, autenticación JWT y documentación Swagger.",
      "Sincronización del catálogo (~10.000 títulos) con un proveedor externo: candado para evitar corridas simultáneas, historial de ejecuciones, modo de prueba sin escritura y validaciones antes de guardar.",
      "Seguridad: recuperación de contraseña con tokens de un solo uso guardados como hash y con expiración, rate limiting por IP y por correo, Helmet y procesamiento seguro de fotos de perfil.",
      "Más de 130 tests automatizados (Vitest) en API y frontend, incluidos smoke tests de rutas e integración contra una base de datos aislada.",
    ],
    techStack: [
      { name: "Fastify", icon: SiFastify, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Zod", icon: SiZod, color: "#3E67B1" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#d63aff" },
      { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
      { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Router", icon: SiReactrouter, color: "#CA4245" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
    visual: {
      title: "Mira y reseña películas, series y anime",
      bgColor: "bg-[#540a0ac4]",
      image: "/img/pelixflix/home.png",
      imageHover: "/img/pelixflix/browse.png",
    },
    links: {
      demo: "https://streaming-psi-olive.vercel.app",
      frontend: "https://github.com/sebasBetancourt/streaming",
      backend: "https://github.com/sebasBetancourt/Pelixflix--backend"
    }
  },
  {
    title: "Relay",
    status: "live",
    description: "Una API para el calendario de Google y el de Outlook. La persona conecta su cuenta una vez; a partir de ahí lees, creas, editas y borras sus eventos con la misma llamada, sea cual sea el proveedor. Relay guarda el acceso, cifra los tokens y los mantiene al día.",
    features: [
      "Conexión con OAuth 2.0 y PKCE en Google y en Microsoft, incluidas cuentas de trabajo, escuela y personales. Los tokens quedan cifrados y se renuevan solos.",
      "Lectura y escritura del calendario principal en un solo formato: eventos, series recurrentes y zonas horarias. Reintentar una escritura no la duplica.",
      "Cuando el calendario cambia, Relay recibe el aviso de Google o de Microsoft y aplica solo lo nuevo.",
      "Cada cliente tiene sus propias API keys y su cupo de peticiones. La referencia de la API está publicada y sale del contrato OpenAPI.",
    ],
    techStack: [
      { name: "Go", icon: SiGo, color: "#00ADD8" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "NATS", icon: SiNatsdotio, color: "#27AAE1" },
      { name: "Google Calendar", icon: SiGoogle, color: "#4285F4" },
      { name: "Microsoft Graph", icon: FaMicrosoft, color: "#00A4EF" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "OpenAPI", icon: SiOpenapiinitiative, color: "#6BA539" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
    ],
    visual: {
      title: "Una API para los calendarios de Google y Outlook",
      bgColor: "bg-[#134e4a]",
      image: "/relay.png",
    },
    links: {
      docs: "https://sebasbetancourt.github.io/Relay/",
      repo: "https://github.com/sebasBetancourt/Relay",
    },
  },
  {
    title: "Ledger",
    description: "Motor de billetera y pagos con contabilidad de doble entrada, el núcleo backend de una billetera digital tipo Nequi: billeteras, transferencias P2P, pagos a comercios, retenciones, reembolsos y webhooks firmados. Diseñado para que el dinero nunca se cree, se pierda ni se aplique dos veces, incluso ante peticiones repetidas o procesos que fallan a mitad de camino.",
    features: [
      "Libro mayor inmutable de doble entrada: cada transacción suma cero y los saldos son proyecciones que se pueden reconstruir.",
      "Idempotency keys en cada movimiento y bloqueos de fila ordenados en PostgreSQL para evitar deadlocks y doble gasto.",
      "Outbox transaccional hacia NATS JetStream con consumidores idempotentes, y sagas con compensación para pagos externos.",
      "Conciliación nocturna que verifica que los libros cuadren.",
      "Monolito modular con diseño documentado: invariantes, flujos de dinero, modelo de datos, contrato OpenAPI y ADRs.",
    ],
    techStack: [
      { name: "Go", icon: SiGo, color: "#00ADD8" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "NATS", icon: SiNatsdotio, color: "#27AAE1" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "OpenAPI", icon: SiOpenapiinitiative, color: "#6BA539" },
    ],
    visual: {
      title: "Motor de pagos que nunca pierde ni duplica dinero",
      bgColor: "bg-[#312e81]",
      image: "/ledger.png",
    },
    links: {
      repo: "https://github.com/sebasBetancourt/Ledger",
    },
  },
];

type LocalizedFields = Pick<Project, "description" | "features" | "roadmap"> & { visualTitle: string };

// Mismo orden que PROJECTS_ES
const PROJECTS_EN_TEXT: LocalizedFields[] = [
  {
    description: "Full-stack streaming platform where you can browse and watch around 10,000 movies, series and anime, rate and review them, and keep favorites and your own watchlist. It includes an admin panel to curate the catalog, moderate reviews and run catalog syncs.",
    features: [
      "Watch movies, series and anime in the browser: browse by category, search by name with pagination, rankings, favorites and \"My List\".",
      "Fastify 5 + TypeScript API with a layered architecture (routes → controllers → services → repositories), Zod validation, JWT authentication and Swagger docs.",
      "Catalog sync (~10,000 titles) with an external provider: a lock to prevent concurrent runs, run history, a dry-run mode and validation before writing.",
      "Security: password reset with single-use, hashed, expiring tokens, rate limiting per IP and per email, Helmet and safe profile-photo processing.",
      "130+ automated tests (Vitest) across the API and the frontend, including route smoke tests and integration tests against an isolated database.",
    ],
    visualTitle: "Watch and review movies, series and anime",
  },
  {
    description: "One API for Google Calendar and Outlook. A person connects their account once; from then on you read, create, edit and delete their events with the same call, whichever provider they use. Relay stores the access, encrypts the tokens and keeps them fresh.",
    features: [
      "Connect with OAuth 2.0 and PKCE on Google and Microsoft, including work, school and personal accounts. Tokens are encrypted and refresh on their own.",
      "Read and write the primary calendar in one shape: single events, recurring series and time zones. Retrying a write does not create a duplicate.",
      "When the calendar changes, Relay gets the notice from Google or Microsoft and applies only what is new.",
      "Each customer gets their own API keys and their own request budget. The API reference is published from the OpenAPI contract.",
    ],
    visualTitle: "One API for Google and Outlook calendars",
  },
  {
    description: "Double-entry wallet and payments engine, the backend core of a digital wallet like Cash App: wallets, P2P transfers, merchant payments, holds, refunds and signed webhooks. Designed so money is never created, lost or applied twice, even with repeated requests or processes failing halfway through.",
    features: [
      "Immutable double-entry ledger: every transaction sums to zero and balances are projections that can be rebuilt.",
      "Idempotency keys on every money movement and ordered row locking in PostgreSQL to prevent deadlocks and double spending.",
      "Transactional outbox to NATS JetStream with idempotent consumers, plus sagas with compensation for external payouts.",
      "Nightly reconciliation that verifies the books balance.",
      "Modular monolith with a documented design: invariants, money flows, data model, OpenAPI contract and ADRs.",
    ],
    visualTitle: "A payments engine that never loses or duplicates money",
  },
];

export const PROJECTS_DATA: Record<Lang, Project[]> = {
  es: PROJECTS_ES,
  en: PROJECTS_ES.map((project, i) => {
    const { visualTitle, ...text } = PROJECTS_EN_TEXT[i];
    return { ...project, ...text, visual: { ...project.visual, title: visualTitle } };
  }),
};
