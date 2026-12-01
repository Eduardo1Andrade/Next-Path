import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock, GraduationCap, MapPin } from 'lucide-react';
import { CourseIcon, Empty, InterestChips, SaveButton, TestimonialCard, TestimonialForm, useTitle } from '../components/ui';
import { approved, pathsOf } from '../lib/data';
import { useStore } from '../store';

export default function Course() {
  const { slug } = useParams();
  const { state, toggleCourse, recordView } = useStore();
  const course = state.courses.find((c) => c.slug === slug);
  const [sem, setSem] = useState(0);
  useTitle(course?.nome ?? 'Curso não encontrado');
  useEffect(() => {
    if (course) recordView('course', course.id);
    setSem(0);
  }, [course?.id, state.role]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!course)
    return (
      <div className="container section">
        <Empty title="Curso não encontrado">
          <Link className="btn btn-primary" to="/explorar">
            Voltar para a busca
          </Link>
        </Empty>
      </div>
    );

  const paths = pathsOf(state, course.id);
  const quotes = approved(state, { cursoId: course.id });
  const vida = course.vida;

  return (
    <>
      <section className={`page-hero theme-${course.tema}`}>
        <div className="container">
          <nav aria-label="Você está em" className="crumbs">
            <Link to="/explorar">Cursos</Link> / <span>{course.nome}</span>
          </nav>
          <div className="hero-title">
            <CourseIcon course={course} size={36} />
            <div>
              <span className="chip chip-light">{course.area}</span>
              <h1>{course.nome}</h1>
            </div>
          </div>
          <p className="lead">{course.resumo}</p>
          <SaveButton saved={state.savedCourses.includes(course.id)} onClick={() => toggleCourse(course.id)} label="Salvar curso" />
        </div>
      </section>

      <div className="container section">
        <h2>Sobre o curso</h2>
        <p className="prose">{course.descricao}</p>
        <ul className="facts">
          <li className="card">
            <Clock size={20} aria-hidden="true" />
            <span>Duração</span>
            <strong>{course.duracao}</strong>
          </li>
          <li className="card">
            <GraduationCap size={20} aria-hidden="true" />
            <span>Grau</span>
            <strong>{course.grau}</strong>
          </li>
          <li className="card">
            <MapPin size={20} aria-hidden="true" />
            <span>Contexto</span>
            <strong>{course.contexto}</strong>
          </li>
        </ul>
        <InterestChips ids={course.interesses} />
      </div>

      {vida && (
        <section className="container section" aria-labelledby="vida">
          <h2 id="vida">Como é a rotina na faculdade</h2>
          <p className="callout-inline">Dados ilustrativos, não verificados com uma instituição. Varia bastante entre faculdades.</p>
          <div className="card uni">
            <div className="tabs" role="group" aria-label="Escolha um semestre">
              {vida.semestres.map((s, i) => (
                <button key={s.rotulo} className={`tab ${i === sem ? 'on' : ''}`} aria-pressed={i === sem} onClick={() => setSem(i)}>
                  {s.rotulo}
                </button>
              ))}
            </div>
            <h3>Matérias de exemplo — {vida.semestres[sem].rotulo}</h3>
            <ul className="bullets">
              {vida.semestres[sem].materias.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <dl className="defs">
              <dt>Carga horária</dt>
              <dd>{vida.cargaHoraria}</dd>
              <dt>Projetos</dt>
              <dd>
                <ul className="bullets">
                  {vida.projetos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </dd>
              <dt>Provas e avaliações</dt>
              <dd>{vida.provas}</dd>
              <dt>Estágio</dt>
              <dd>{vida.estagio}</dd>
            </dl>
          </div>
        </section>
      )}

      <section className="container section" aria-labelledby="caminhos">
        <h2 id="caminhos">Caminhos profissionais</h2>
        <p className="muted">Veja como é o dia a dia em cada direção possível depois deste curso.</p>
        <div className="grid">
          {paths.map((p) => (
            <article key={p.id} className="card path-card">
              <h3>
                <Link to={`/caminhos/${p.id}`} className="stretched">
                  {p.nome}
                </Link>
              </h3>
              <p>{p.descricao}</p>
              <p className="meta">
                Ver rotina <ArrowRight size={16} aria-hidden="true" />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" aria-labelledby="dep">
        <h2 id="dep">Depoimentos (exemplos fictícios)</h2>
        {quotes.length ? (
          <div className="grid">
            {quotes.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        ) : (
          <p className="muted">Ainda não há depoimentos aprovados para este curso.</p>
        )}
        <TestimonialForm cursoId={course.id} />
      </section>
    </>
  );
}
