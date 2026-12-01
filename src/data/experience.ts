import type { IconName } from '../components/skills/icons';

export interface ExperienceHighlight {
  label: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  duration: string;
  summary: string;
  functions: ExperienceHighlight[];
  stack: IconName[];
  tags?: string[];
  current?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Técnico y Soporte',
    company: 'Compumax Computer SAS',
    period: 'Oct 2025 – Feb 2026',
    duration: '5 meses',
    summary:
      'Soporte técnico integral en hardware, redes e infraestructura de seguridad para clientes y usuarios finales.',
    functions: [
      {
        label: 'Mantenimiento de equipos',
        detail: 'Soporte preventivo y correctivo, ensamble, limpieza y optimización de PCs y portátiles.',
      },
      {
        label: 'Seguridad electrónica',
        detail: 'Instalación, configuración y mantenimiento de cámaras CCTV/IP, DVR y NVR.',
      },
      {
        label: 'Redes y conectividad',
        detail: 'Ponchado, organización y resolución de incidencias en cableado estructurado UTP.',
      },
      {
        label: 'Sistemas operativos',
        detail: 'Instalación, configuración y actualización de entornos Windows y Linux.',
      },
    ],
    stack: ['windows', 'linux'],
    tags: ['Redes UTP', 'CCTV / IP', 'Hardware'],
    current: true,
  },
  {
    role: 'Aprendiz de Desarrollo',
    company: 'VASS Consultoría de Sistemas Colombia S.A.S.',
    period: 'Oct 2023 – Abr 2024',
    duration: '7 meses',
    summary:
      'Participación en desarrollo web, portales empresariales, integración de APIs y soporte técnico dentro de equipos ágiles.',
    functions: [
      {
        label: 'Desarrollo web y portales',
        detail: 'Implementación y soporte funcional de aplicaciones web con Django (Python) y entornos Liferay.',
      },
      {
        label: 'APIs REST y seguridad',
        detail: 'Consumo de endpoints REST y pruebas de autenticación basada en tokens JWT.',
      },
      {
        label: 'Backend y versionamiento',
        detail: 'Apoyo en fundamentos de Java y Spring Boot, colaborando con Git y GitHub.',
      },
      {
        label: 'Metodología ágil y soporte',
        detail: 'Documentación técnica, refinamiento de historias de usuario y soporte remoto (AnyDesk) y físico.',
      },
    ],
    stack: ['python', 'django', 'java', 'springboot', 'liferay', 'jwt', 'postman', 'git', 'github'],
  },
];
