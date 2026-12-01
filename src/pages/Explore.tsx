import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { CourseCard, Empty, useTitle } from '../components/ui';
import { INTERESTS } from '../data/seed';
import { searchCourses } from '../lib/data';
import { useStore } from '../store';

export default function Explore() {
  useTitle('Explorar cursos');
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const area = params.get('area') ?? '';
  const interest = params.get('interesse') ?? '';
  const sort = params.get('ordem') === 'nome' ? 'nome' : 'relevancia';
  const areas = [...new Set(state.courses.map((c) => c.area))];

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const rows = searchCourses(state, q, area, interest, sort);
  const filtered = q || area || interest;

  return (
    <div className="container section">
      <h1>Qual curso você quer explorar?</h1>
      <p className="muted">
        {state.interests ? 'Ordenado pelos seus interesses do teste. ' : ''}Busque por curso, área, interesse ou até por profissão.
      </p>

      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="grow">
          Buscar
          <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Ex.: design, dados, justiça, UX…" />
        </label>
        <label>
          Área
          <select value={area} onChange={(e) => set('area', e.target.value)}>
            <option value="">Todas</option>
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label>
          Interesse
          <select value={interest} onChange={(e) => set('interesse', e.target.value)}>
            <option value="">Todos</option>
            {INTERESTS.map((i) => (
              <option key={i.id} value={i.id}>
                {i.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Ordenar
          <select value={sort} onChange={(e) => set('ordem', e.target.value === 'nome' ? 'nome' : '')}>
            <option value="relevancia">{state.interests ? 'Mais a ver comigo' : 'Padrão'}</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </label>
      </form>

      <p className="muted" aria-live="polite">
        {rows.length} {rows.length === 1 ? 'curso encontrado' : 'cursos encontrados'}
        {filtered && (
          <>
            {' · '}
            <button className="link-btn" onClick={() => setParams({}, { replace: true })}>
              Limpar filtros
            </button>
          </>
        )}
      </p>

      {rows.length ? (
        <div className="grid">
          {rows.map((r) => (
            <CourseCard key={r.course.id} course={r.course} why={r.why} pathHit={r.pathHit?.nome} />
          ))}
        </div>
      ) : (
        <Empty icon={<SearchX size={32} aria-hidden="true" />} title="Nenhum curso com esses filtros">
          <p>Tente outra palavra ou remova algum filtro.</p>
          <button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>
            Limpar filtros
          </button>
        </Empty>
      )}
    </div>
  );
}
