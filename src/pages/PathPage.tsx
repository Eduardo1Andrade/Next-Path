import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, ListChecks, Sparkles, TrendingUp } from 'lucide-react';
import { CourseIcon, Empty, SaveButton, TestimonialCard, useTitle } from '../components/ui';
import { approved, courseById, pathsOf } from '../lib/data';
import { useStore } from '../store';

export default function PathPage() {
  const { id } = useParams();
  const { state, togglePath, recordView } = useStore();
  const path = state.paths.find((p) => p.id === id);
  const course = path && courseById(state, path.cursoId);
  useTitle(path?.nome ?? 'Caminho não encontrado');
  useEffect(() => {
    if (path) recordView('path', path.id);
  }, [path?.id, state.role]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!path || !course)
    return (
      <div className="container section">
        <Empty title="Caminho não encontrado">
          <Link className="btn btn-primary" to="/explorar">
            Voltar para a busca
          </Link>
        </Empty>
      </div>
    );

  const others = pathsOf(state, course.id).filter((p) => p.id !== path.id);
  const quotes = approved(state, { caminhoId: path.id });

  return (
    <>
      <section className={`page-hero theme-${course.tema}`}>
        <div className="container">
          <nav aria-label="Você está em" className="crumbs">
            <Link to="/explorar">Cursos</Link> / <Link to={`/cursos/${course.slug}`}>{course.nome}</Link> / <span>{path.nome}</span>
          </nav>
          <div className="hero-title">
            <CourseIcon course={course} size={36} />
            <div>
              <span className="chip chip-light">Caminho em {course.nome}</span>
              <h1>{path.nome}</h1>
            </div>
          </div>
          <p className="lead">{path.descricao}</p>
          <SaveButton saved={state.savedPaths.includes(path.id)} onClick={() => togglePath(path.id)} label="Salvar caminho" />
        </div>
      </section>

      <div className="container section path-grid">
        <section className="card block wide">
          <h2>Um dia nessa rotina</h2>
          <p className="prose">{path.rotina}</p>
          <p className="callout-inline">Descrição ilustrativa. A rotina real muda conforme empresa, região e momento da carreira.</p>
        </section>

        <section className="card block">
          <h2>
            <Building2 size={20} aria-hidden="true" /> Onde se trabalha
          </h2>
          <ul className="bullets">
            {path.ambientes.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="card block">
          <h2>
            <ListChecks size={20} aria-hidden="true" /> Tarefas recorrentes
          </h2>
          <ul className="bullets">
            {path.tarefas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="card block">
          <h2>
            <Sparkles size={20} aria-hidden="true" /> Pontos-chave
          </h2>
          <ul className="bullets">
            {path.pontosChave.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="card block">
          <h2>Habilidades úteis</h2>
          <ul className="chips">
            {path.habilidades.map((h) => (
              <li key={h} className="chip">
                {h}
              </li>
            ))}
          </ul>
          <h3>Formação relacionada</h3>
          <ul className="bullets">
            {path.formacao.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="card block wide">
          <h2>
            <TrendingUp size={20} aria-hidden="true" /> Evolução possível
          </h2>
          <p className="prose">{path.evolucao}</p>
        </section>
      </div>

      {quotes.length > 0 && (
        <section className="container section">
          <h2>Depoimentos sobre este caminho (exemplos fictícios)</h2>
          <div className="grid">
            {quotes.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </section>
      )}

      <section className="container section">
        <h2>Outros caminhos em {course.nome}</h2>
        <div className="grid">
          {others.map((p) => (
            <article key={p.id} className="card path-card">
              <h3>
                <Link to={`/caminhos/${p.id}`} className="stretched">
                  {p.nome}
                </Link>
              </h3>
              <p>{p.descricao}</p>
            </article>
          ))}
        </div>
        <p>
          <Link className="btn btn-soft" to={`/cursos/${course.slug}`}>
            Voltar para {course.nome}
          </Link>
        </p>
      </section>
    </>
  );
}
