import type { IconName } from '../components/skills/icons';
import { skillCategories } from './skills';

export interface ProjectMedia {
  type: 'image' | 'video';
  src?: string;
  alt: string;
  /** Texto opcional para el placeholder cuando aún no hay src */
  label?: string;
}

export interface Project {
  name: string;
  tag?: string;
  /** Estado destacado opcional (ej. Activo con punto pulsante) */
  status?: {
    label: string;
    active?: boolean;
  };
  /** Porcentaje de avance del proyecto (0 a 100) */
  progress?: number;
  /** Etiqueta de estado sobre la barra de progreso (por defecto "En desarrollo") */
  progressLabel?: string;
  description: string;
  /** Etiqueta sobre los íconos de herramientas (por defecto "tools used:") */
  toolsLabel?: string;
  stack: IconName[];
  /** Etiquetas extra de tecnologías sin ícono dedicado (ej. DRF, Simple JWT) */
  extraTags?: string[];
  /** Marco de la vista previa: "macos" (escritorio) o "phone" (móvil) */
  frame?: 'macos' | 'phone';
  /** Contenedores multimedia para el carrusel (imagen o video) */
  media: ProjectMedia[];
  href?: string;
}

const skillMap = new Map(
  skillCategories.flatMap((c) => c.skills).map((s) => [s.icon, s]),
);

const extraTechMeta: Partial<Record<IconName, { name: string; glow: string }>> = {
  jwt: { name: 'Simple JWT', glow: '214 58 255' },
  excel: { name: 'Excel', glow: '33 196 129' },
};

export function resolveTechMeta(icon: IconName) {
  const found = skillMap.get(icon) ?? extraTechMeta[icon];
  return {
    icon,
    name: found?.name ?? icon,
    glow: found?.glow ?? '148 163 184',
  };
}

export const featuredProject: Project = {
  name: 'Sistema de Gestión de Inventario y Préstamos (ICED)',
  tag: 'Proyecto de grado · Web & API REST',
  progress: 100,
  progressLabel: 'Completado',
  description:
    'Aplicación web y API REST desarrollada con Django y PostgreSQL para administrar el inventario de equipos tecnológicos, el control de préstamos a usuarios (aprendices e instructores), el registro de sanciones y el historial de movimientos. Incluye autenticación segura con JWT para integración con aplicaciones móviles (Flutter) y carga masiva mediante archivos Excel.',
  toolsLabel: 'Tecnologías utilizadas:',
  stack: ['python', 'django', 'postgresql', 'flutter', 'javascript', 'html-css', 'postman', 'git', 'chatgpt', 'jwt', 'excel', 'visual-studio-code', 'android-studio'],
  media: [
    {
      type: 'image',
      src: '/projects/iced-preview.png',
      alt: 'Vista previa del sistema ICED - SENA',
      label: 'ICED - SENA · Vista previa',
    },
  ],
  href: 'https://github.com/nicolasgarzonpinzon/ICED_DJANGO_PYTHON',
};

export const projects: Project[] = [
  {
    name: 'Aris',
    tag: 'Proyecto actual · MVP en ejecución y pruebas',
    status: { label: 'Activo', active: true },
    progress: 75,
    progressLabel: 'MVP en pruebas',
    description:
      'App Android fácil de usar y accesible para cada comerciante pequeño y mediano: no pide credenciales bancarias y escucha únicamente notificaciones oficiales de Nequi y Bre-B para anunciar pagos por voz y guardar un historial local seguro. Su capa anti-estafas bloquea solicitudes falsas, pendientes, egresos o duplicados, con la proyección de impulsar una mayor conexión y confianza en los medios de pago digitales.',
    toolsLabel: 'Tecnologías utilizadas:',
    stack: ['kotlin', 'android-studio', 'sqlite', 'git', 'linux', 'docker', 'claude', 'gemini'],
    frame: 'phone',
    media: [
      {
        type: 'image',
        src: '/projects/aris-preview.jpg',
        alt: 'Vista previa de la app Aris en Android',
        label: 'Aris · Vista previa móvil',
      },
    ],
  },
  featuredProject,
];

