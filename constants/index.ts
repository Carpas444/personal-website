import {
  CodeIcon,
  GamepadIcon,
  ShieldIcon,
  SparklesIcon,
} from "@/components/Icons";

export const CvFile = {
  href: "/Afonso%20Carpinteiro.pdf",
  downloadName: "Afonso Carpinteiro.pdf",
};

export const GithubProfile = "https://github.com/Carpas444";

export const Interests = [
  { name: "Front-end", icon: CodeIcon },
  { name: "Inteligência Artificial", icon: SparklesIcon },
  { name: "Cibersegurança", icon: ShieldIcon },
  { name: "Videojogos", icon: GamepadIcon },
];

export type Project = {
  title: string;
  meta: string;
  text: string;
  tags: string[];
  link?: {
    href: string;
    label: string;
  };
  website?: string;
  cover: "hash" | "browser" | "found" | "phone" | "road";
};

export const Projects: Project[] = [
  {
    title: "nsjobs",
    meta: "Open source · Next.js + Supabase",
    text: "Plataforma de trabalho para nadadores-salvadores em Portugal, que liga câmaras, praias, piscinas e hotéis a nadadores-salvadores verificados. Tem anúncios por concelho, contratações e avaliações nos dois sentidos, com as regras de acesso impostas na própria base de dados.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Cloudflare Workers"],
    link: { href: "https://github.com/Carpas444/nsjobs", label: "Ver no GitHub" },
    website: "https://nsjobs.app",
    cover: "phone",
  },
  {
    title: "P&AUM",
    meta: "Open source · Next.js + Supabase",
    text: "Perdidos e Achados na Universidade do Minho. Quem encontra um objeto publica-o, com categoria e até duas fotos, e quem o perdeu pesquisa, filtra e contacta quem o encontrou. Só se publicam objetos encontrados, para a plataforma ficar simples e útil.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    link: { href: "https://github.com/Carpas444/PEAUM", label: "Ver no GitHub" },
    website: "https://peaum.org",
    cover: "found",
  },
  {
    title: "Road Designer",
    meta: "Pessoal · Aplicação desktop",
    text: "Aplicação para Windows, macOS e Linux que redesenha ruas reais sobre imagem de satélite. Desenha-se o eixo da estrada, escolhe-se o perfil, e as faixas, os passeios e as marcações são gerados automaticamente. Tem testes automáticos e instaladores gerados na CI.",
    tags: ["Tauri", "React", "TypeScript", "MapLibre", "Vitest", "Playwright"],
    link: {
      href: "https://github.com/Carpas444/Road-Designer",
      label: "Ver no GitHub",
    },
    cover: "road",
  },
  {
    title: "Laboratórios de Informática III",
    meta: "Universidade · C",
    text: "Programa que lê e faz parsing de ficheiros CSV, guarda os dados em tabelas de hash e responde a várias queries. O foco foi a modularidade, o encapsulamento e dominar melhor o C.",
    tags: ["C", "Tabelas de hash", "CSV"],
    link: { href: "https://github.com/Carpas444/LI3", label: "Ver no GitHub" },
    cover: "hash",
  },
  {
    title: "Website pessoal",
    meta: "Pessoal · Next.js",
    text: "O meu portfólio e o primeiro website que fiz. Entre tutoriais e muita documentação, ganhei experiência em todas as tecnologias que usei.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: {
      href: "https://github.com/Carpas444/personal-website",
      label: "Ver no GitHub",
    },
    cover: "browser",
  },
];

export type ExperienceItem = {
  start: string;
  end?: string;
  role: string;
  organization?: string;
  description: string;
  type: "Voluntariado" | "Profissional";
  current?: boolean;
  tags?: string[];
};

export const ProfessionalExperience: ExperienceItem[] = [
  {
    start: "2026-10",
    role: "Full Stack Developer",
    organization: "Frejen Wise Solutions",
    description:
      "Desenvolvimento full stack da Riopele Digital, a plataforma web da Riopele: interface em React e TypeScript, API em Node.js e Express sobre SQL Server, e tarefas agendadas.",
    type: "Profissional",
    current: true,
    tags: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Material UI",
      "Node.js",
      "Express",
      "Sequelize",
      "SQL Server",
    ],
  },
];

export const OtherExperience: ExperienceItem[] = [
  {
    start: "2026-07",
    end: "2026-08",
    role: "Voluntário · Verão com a Pequenada",
    organization: "Juventude Braga, programa Voluntaria-te",
    description:
      "Voluntário na edição de verão de 2026 do Verão com a Pequenada, no âmbito do programa Voluntaria-te da Juventude Braga.",
    type: "Voluntariado",
  },
  {
    start: "2025-10",
    end: "2026-04",
    role: "Apoios e Patrocínios · ENEI 2026",
    organization: "Encontro Nacional de Estudantes de Informática",
    description:
      "Membro da equipa de Apoios e Patrocínios na organização do ENEI 2026, que decorreu em Braga de 9 a 12 de abril.",
    type: "Voluntariado",
  },
  {
    start: "2023-11",
    role: "Mentor · CoderDojo Braga",
    description:
      "Oriento crianças e jovens dos 7 aos 17 anos a dar os primeiros passos na programação. Entre novembro de 2023 e julho de 2024, fui também responsável pelo Currículo e Material, preparando com outros mentores os materiais didáticos usados nas sessões.",
    type: "Voluntariado",
    current: true,
  },
  {
    start: "2025-02",
    role: "Staff · Semana da Engenharia Informática",
    organization: "Universidade do Minho",
    description:
      "Acreditação dos participantes e preparação dos diferentes espaços do evento.",
    type: "Voluntariado",
  },
  {
    start: "2024-06",
    end: "2024-09",
    role: "Nadador-salvador",
    organization: "Câmara Municipal de Vila Verde",
    description: "Época balnear de 2024 em Vila Verde, Braga.",
    type: "Profissional",
  },
  {
    start: "2024-05",
    role: "Voluntário · Banco Alimentar",
    description: "Distribuição de sacos durante a campanha de recolha em Braga.",
    type: "Voluntariado",
  },
];

export const Skills = [
  {
    group: "Linguagens",
    items: [
      "C",
      "C#",
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
      "Haskell",
      "Prolog",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
      "Redux Toolkit",
      "TanStack Query",
    ],
  },
  {
    group: "Backend e dados",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "Supabase",
      "PostgreSQL",
      "SQL Server",
      "Sequelize",
      "Zod",
    ],
  },
  { group: "Testes", items: ["Vitest", "Playwright", "pgTAP"] },
  {
    group: "Ferramentas",
    items: [
      "Git",
      "GitHub Actions",
      "Docker",
      "Linux",
      "pnpm",
      "Cloudflare Workers",
      "Sentry",
      "Storybook",
    ],
  },
];

export const Socials = [
  { name: "GitHub", link: GithubProfile },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/afonso-carpinteiro-44033216b/",
  },
];

export const Sections = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  ...(ProfessionalExperience.length > 0
    ? [{ id: "experiencia", label: "Experiência" }]
    : []),
  { id: "voluntariado", label: "Voluntariado" },
  { id: "competencias", label: "Competências" },
  { id: "contacto", label: "Contacto" },
];

export const NavLinks = Sections.map(({ id, label }) => ({
  label,
  href: `#${id}`,
}));

export function sectionNumber(id: string) {
  const position = Sections.findIndex((section) => section.id === id) + 1;
  return String(position).padStart(2, "0");
}
