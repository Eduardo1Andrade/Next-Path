import { INTERESTS } from '../data/seed';
import type { AppState, Course, Path, Role, Testimonial } from '../types';

export const ROLES: { id: Role; label: string }[] = [
  { id: 'visitor', label: 'Visitante' },
  { id: 'user', label: 'Usuário' },
  { id: 'moderator', label: 'Moderador' },
  { id: 'admin', label: 'Administrador' },
];

export const roleLabel = (r: Role) => ROLES.find((x) => x.id === r)!.label;
export const interestLabel = (id: string) => INTERESTS.find((i) => i.id === id)?.label ?? id;

export const pathsOf = (s: AppState, cursoId: string): Path[] => s.paths.filter((p) => p.cursoId === cursoId);
export const courseById = (s: AppState, id: string): Course | undefined => s.courses.find((c) => c.id === id);
export const pathById = (s: AppState, id: string): Path | undefined => s.paths.find((p) => p.id === id);

/** Só depoimentos aprovados chegam às páginas públicas. */
export const approved = (s: AppState, f: { cursoId?: string; caminhoId?: string } = {}): Testimonial[] =>
  s.testimonials.filter(
    (t) => t.status === 'approved' && (!f.cursoId || t.cursoId === f.cursoId) && (!f.caminhoId || t.caminhoId === f.caminhoId),
  );

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`);

/** Regra explicável: cursos que compartilham interesses marcados sobem na lista. */
export function match(course: Course, interests: string[] | null) {
  const matched = interests ? course.interesses.filter((i) => interests.includes(i)) : [];
  return {
    score: matched.length,
    why: matched.length ? `Aparece porque você marcou ${list(matched.map((i) => interestLabel(i).toLowerCase()))}.` : '',
  };
}

export function searchCourses(s: AppState, q: string, area: string, interest: string, sort: 'relevancia' | 'nome') {
  const term = q.trim().toLowerCase();
  const rows = s.courses
    .filter((c) => (!area || c.area === area) && (!interest || c.interesses.includes(interest)))
    .map((c) => {
      const pathHit = term ? pathsOf(s, c.id).find((p) => p.nome.toLowerCase().includes(term)) : undefined;
      const text = [c.nome, c.resumo, c.area, ...c.interesses.map(interestLabel)].join(' ').toLowerCase();
      return { course: c, pathHit, hit: !term || text.includes(term) || !!pathHit, ...match(c, s.interests) };
    })
    .filter((r) => r.hit);
  rows.sort((a, b) => (sort === 'nome' ? a.course.nome.localeCompare(b.course.nome, 'pt-BR') : b.score - a.score));
  return rows;
}

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
