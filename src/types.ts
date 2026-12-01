export type Role = 'visitor' | 'user' | 'moderator' | 'admin';
export type TestimonialStatus = 'pending' | 'approved' | 'rejected';
export type Theme = 'blue' | 'indigo' | 'teal' | 'amber' | 'rose';
export type IconKey = 'code' | 'scale' | 'brain' | 'briefcase' | 'palette';

export interface Semester {
  rotulo: string;
  materias: string[];
}

export interface UniversityLife {
  cargaHoraria: string;
  semestres: Semester[];
  projetos: string[];
  provas: string;
  estagio: string;
}

export interface Course {
  id: string;
  nome: string;
  slug: string;
  resumo: string;
  descricao: string;
  area: string;
  interesses: string[];
  duracao: string;
  grau: string;
  contexto: string;
  icone: IconKey;
  tema: Theme;
  vida?: UniversityLife;
}

export interface Path {
  id: string;
  cursoId: string;
  nome: string;
  descricao: string;
  rotina: string;
  ambientes: string[];
  tarefas: string[];
  pontosChave: string[];
  habilidades: string[];
  formacao: string[];
  evolucao: string;
}

export interface Testimonial {
  id: string;
  cursoId: string;
  caminhoId?: string;
  autor: string;
  texto: string;
  data: string;
  status: TestimonialStatus;
}

export interface HistoryItem {
  kind: 'course' | 'path';
  id: string;
  at: string;
}

export interface AppState {
  role: Role;
  courses: Course[];
  paths: Path[];
  testimonials: Testimonial[];
  savedCourses: string[];
  savedPaths: string[];
  history: HistoryItem[];
  interests: string[] | null;
}
