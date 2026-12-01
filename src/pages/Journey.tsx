import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Circle, History, UserRound } from 'lucide-react';
import { CourseCard, Empty, InterestChips, useTitle } from '../components/ui';
import { courseById, fmtDate, pathById } from '../lib/data';
import { useStore } from '../store';

export default function Journey() {
  useTitle('Minha Jornada');
  const { state, canSave, setRole, togglePath, clearHistory } = useStore();

  if (!canSave)
    return (
      <div className="container section">
        <h1>Minha Jornada</h1>
        <Empty icon={<UserRound size={32} aria-hidden="true" />} title="Entre no modo Usuário para guardar suas opções">
          <p>Visitantes exploram sem cadastro. Para salvar cursos e caminhos e ver o histórico, troque para o perfil Usuário (simulado).</p>
          <button className="btn btn-primary" onClick={() => setRole('user')}>
            Entrar no modo Usuário
          </button>
        </Empty>
      </div>
    );

  const courses = state.savedCourses.map((id) => courseById(state, id)).filter((c) => !!c);
  const paths = state.savedPaths.map((id) => pathById(state, id)).filter((p) => !!p);
  const total = courses.length + paths.length;
  const steps = [
    { done: !!state.interests, text: 'Fazer o teste de interesses', to: '/teste' },
    { done: total >= 2, text: 'Salvar pelo menos 2 opções para comparar', to: '/explorar' },
    { done: paths.length > 0, text: 'Ler a rotina de um caminho profissional e salvá-lo', to: '/explorar' },
  ];

  return (
    <div className="container section">
      <h1>Minha Jornada</h1>
      <p className="muted">Seus salvos ficam neste navegador e não são compartilhados entre dispositivos.</p>

      <div className="two-col">
        <section className="card block">
          <h2>Próximos passos</h2>
          <ul className="checklist">
            {steps.map((s) => (
              <li key={s.text} className={s.done ? 'done' : ''}>
                {s.done ? <CheckCircle2 size={20} aria-hidden="true" /> : <Circle size={20} aria-hidden="true" />}
                {s.done ? <span>{s.text}</span> : <Link to={s.to}>{s.text}</Link>}
              </li>
            ))}
          </ul>
        </section>
        <section className="card block">
          <h2>Seus interesses</h2>
          {state.interests ? (
            <>
              <InterestChips ids={state.interests} />
              <Link to="/teste">Ver resultado ou refazer o teste</Link>
            </>
          ) : (
            <p>
              Ainda sem teste. <Link to="/teste">Fazer agora (1 min)</Link> ou <Link to="/explorar">explorar direto</Link>.
            </p>
          )}
        </section>
      </div>

      <h2>Cursos salvos</h2>
      {courses.length ? (
        <div className="grid">
          {courses.map((c) => (
            <CourseCard key={c!.id} course={c!} />
          ))}
        </div>
      ) : (
        <Empty icon={<Bookmark size={28} aria-hidden="true" />} title="Nenhum curso salvo ainda">
          <Link className="btn btn-primary" to="/explorar">
            Explorar cursos
          </Link>
        </Empty>
      )}

      <h2>Caminhos salvos</h2>
      {paths.length ? (
        <div className="grid">
          {paths.map((p) => (
            <article key={p!.id} className="card path-card">
              <h3>
                <Link to={`/caminhos/${p!.id}`}>{p!.nome}</Link>
              </h3>
              <p className="muted">{courseById(state, p!.cursoId)?.nome}</p>
              <p>{p!.descricao}</p>
              <button className="btn btn-ghost" onClick={() => togglePath(p!.id)}>
                Remover dos salvos
              </button>
            </article>
          ))}
        </div>
      ) : (
        <Empty icon={<Bookmark size={28} aria-hidden="true" />} title="Nenhum caminho salvo ainda">
          <p>Abra um curso e salve os caminhos profissionais que mais chamarem sua atenção.</p>
        </Empty>
      )}

      <h2>
        <History size={22} aria-hidden="true" /> Histórico demonstrativo
      </h2>
      {state.history.length ? (
        <>
          <ul className="history">
            {state.history.map((h, i) => {
              const c = h.kind === 'course' ? courseById(state, h.id) : undefined;
              const p = h.kind === 'path' ? pathById(state, h.id) : undefined;
              if (!c && !p) return null;
              return (
                <li key={i}>
                  <Link to={c ? `/cursos/${c.slug}` : `/caminhos/${p!.id}`}>{c ? c.nome : p!.nome}</Link>
                  <span>
                    {c ? 'Curso' : 'Caminho'} · {fmtDate(h.at)}
                  </span>
                </li>
              );
            })}
          </ul>
          <button className="btn btn-ghost" onClick={clearHistory}>
            Limpar histórico
          </button>
        </>
      ) : (
        <Empty title="Histórico vazio">
          <p>Os cursos e caminhos que você abrir aparecem aqui.</p>
        </Empty>
      )}
    </div>
  );
}
