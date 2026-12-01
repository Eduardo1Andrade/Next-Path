import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Bookmark, BookmarkCheck, Briefcase, Brain, Code, Lock, Palette, Scale, type LucideIcon } from 'lucide-react';
import { fmtDate, interestLabel, pathById, pathsOf, roleLabel } from '../lib/data';
import { useStore } from '../store';
import type { Course, IconKey, Role, Testimonial } from '../types';

const ICONS: Record<IconKey, LucideIcon> = { code: Code, scale: Scale, brain: Brain, briefcase: Briefcase, palette: Palette };

export const useTitle = (t: string) =>
  useEffect(() => {
    document.title = `${t} · NextPath`;
  }, [t]);

export function CourseIcon({ course, size = 28 }: { course: Course; size?: number }) {
  const Icon = ICONS[course.icone];
  return (
    <span className={`course-icon theme-${course.tema}`} aria-hidden="true">
      <Icon size={size} />
    </span>
  );
}

export function SaveButton({ saved, onClick, label }: { saved: boolean; onClick: () => void; label: string }) {
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button type="button" className={`btn ${saved ? 'btn-soft' : 'btn-primary'}`} aria-pressed={saved} onClick={onClick}>
      <Icon size={18} aria-hidden="true" /> {saved ? 'Salvo' : label}
    </button>
  );
}

export function CourseCard({ course, why, pathHit }: { course: Course; why?: string; pathHit?: string }) {
  const { state } = useStore();
  const n = pathsOf(state, course.id).length;
  return (
    <article className="card course-card">
      <div className={`card-banner theme-${course.tema}`}>
        <CourseIcon course={course} size={34} />
        <span className="chip chip-light">{course.area}</span>
      </div>
      <div className="card-body">
        <h3>
          <Link to={`/cursos/${course.slug}`} className="stretched">
            {course.nome}
          </Link>
        </h3>
        <p>{course.resumo}</p>
        {pathHit && <p className="hint">Tem o caminho: {pathHit}</p>}
        {why && <p className="why">{why}</p>}
        <p className="meta">
          {n} caminhos profissionais <ArrowRight size={16} aria-hidden="true" />
        </p>
      </div>
    </article>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  const { state } = useStore();
  const c = state.courses.find((x) => x.id === t.cursoId);
  const p = t.caminhoId ? pathById(state, t.caminhoId) : undefined;
  return (
    <figure className="card quote">
      <span className="chip chip-warn">Exemplo fictício</span>
      <blockquote>“{t.texto}”</blockquote>
      <figcaption>
        <strong>{t.autor}</strong>
        <span>
          {c?.nome}
          {p ? ` · ${p.nome}` : ''} · {fmtDate(t.data)}
        </span>
      </figcaption>
    </figure>
  );
}

export function InterestChips({ ids }: { ids: string[] }) {
  return (
    <ul className="chips" aria-label="Interesses relacionados">
      {ids.map((i) => (
        <li key={i} className="chip">
          {interestLabel(i)}
        </li>
      ))}
    </ul>
  );
}

export function Empty({ icon, title, children }: { icon?: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      {icon}
      <h3>{title}</h3>
      {children}
    </div>
  );
}

/** Bloqueio apenas visual: o perfil é simulado e não há segurança real nesta demo. */
export function Gate({ allow, need, children }: { allow: Role[]; need: string; children: ReactNode }) {
  const { state, setRole } = useStore();
  if (allow.includes(state.role)) return <>{children}</>;
  return (
    <div className="container section">
      <Empty icon={<Lock size={32} aria-hidden="true" />} title={`Área do perfil ${need}`}>
        <p>
          Você está no modo <strong>{roleLabel(state.role)}</strong>. Esta área só aparece para o perfil {need} (restrição apenas visual,
          pois os perfis são simulados).
        </p>
        <button className="btn btn-primary" onClick={() => setRole(allow[allow.length - 1])}>
          Trocar para {need}
        </button>
      </Empty>
    </div>
  );
}

export function TestimonialForm({ cursoId }: { cursoId: string }) {
  const { state, addTestimonial, setRole, canSave } = useStore();
  const [autor, setAutor] = useState('');
  const [texto, setTexto] = useState('');
  const [caminhoId, setCaminhoId] = useState('');
  const trap = useRef<HTMLInputElement>(null); // honeypot antispam: pessoas não veem este campo

  if (!canSave) {
    return (
      <div className="callout">
        <p>Quer contar como foi a sua experiência? Entre no modo Usuário para enviar um depoimento de exemplo.</p>
        <button className="btn btn-soft" onClick={() => setRole('user')}>
          Entrar no modo Usuário
        </button>
      </div>
    );
  }

  const pending = state.testimonials.filter((t) => t.cursoId === cursoId && t.status === 'pending').length;

  return (
    <form
      className="card form"
      onSubmit={(e) => {
        e.preventDefault();
        if (trap.current?.value || texto.trim().length < 10) return;
        addTestimonial({ cursoId, caminhoId: caminhoId || undefined, autor: autor.trim() ? `${autor.trim()} (nome fictício)` : 'Anônimo (exemplo fictício)', texto: texto.trim() });
        setTexto('');
        setAutor('');
        setCaminhoId('');
      }}
    >
      <h3>Enviar depoimento de exemplo</h3>
      <p className="hint">Use apenas conteúdo fictício. O depoimento fica pendente até ser aprovado por Moderação.</p>
      <label>
        Nome fictício (opcional)
        <input value={autor} onChange={(e) => setAutor(e.target.value)} maxLength={40} placeholder="Ex.: Marina" />
      </label>
      <label>
        Sobre qual caminho? (opcional)
        <select value={caminhoId} onChange={(e) => setCaminhoId(e.target.value)}>
          <option value="">Sobre o curso em geral</option>
          {pathsOf(state, cursoId).map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>
      </label>
      <label>
        Depoimento (mínimo 10 caracteres)
        <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={3} maxLength={400} required />
      </label>
      <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
      <button className="btn btn-primary" type="submit" disabled={texto.trim().length < 10}>
        Enviar para moderação
      </button>
      {pending > 0 && (
        <p className="hint">
          <BadgeCheck size={14} aria-hidden="true" /> {pending} depoimento(s) deste curso aguardando moderação — não aparecem publicamente.
        </p>
      )}
    </form>
  );
}
