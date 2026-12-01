import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Lightbulb, MapPinned, Search } from 'lucide-react';
import { CourseCard, TestimonialCard, useTitle } from '../components/ui';
import { approved, match } from '../lib/data';
import { useStore } from '../store';

const steps = [
  { icon: Compass, title: 'Descubra', text: 'Busque por curso ou por interesse e veja quais áreas combinam com você.' },
  { icon: Search, title: 'Entenda a vida real', text: 'Cada curso mostra caminhos profissionais com rotina, tarefas e ambientes de trabalho.' },
  { icon: MapPinned, title: 'Guarde e decida', text: 'Salve o que gostou em Minha Jornada e compare com calma os próximos passos.' },
];

export default function Home() {
  useTitle('Descubra caminhos de carreira');
  const { state } = useStore();
  const areas = [...new Set(state.courses.map((c) => c.area))];
  const ranked = state.courses.map((c) => ({ c, ...match(c, state.interests) })).sort((a, b) => b.score - a.score);
  const hasMatch = ranked.some((r) => r.score > 0);
  const featured = ranked.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <p className="eyebrow">Para jovens de 16 a 25 anos</p>
          <h1>Descubra caminhos de carreira que combinam com seus interesses — e veja como é a vida real em cada um.</h1>
          <p className="lead">
            Explore cursos, entenda a rotina de cada profissão e guarde as opções que te interessam. Sem cadastro para começar.
          </p>
          <div className="row">
            <Link to="/explorar" className="btn btn-cta">
              Começar a explorar <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/teste" className="btn btn-outline-light">
              <Lightbulb size={18} aria-hidden="true" /> Fazer o teste de interesses (1 min)
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Explore por área</h2>
        <ul className="chips chips-lg">
          {areas.map((a) => (
            <li key={a}>
              <Link className="chip chip-link" to={`/explorar?area=${encodeURIComponent(a)}`}>
                {a}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section">
        <h2>{hasMatch ? 'Sugeridos para você' : 'Cursos em destaque'}</h2>
        <p className="muted">
          {hasMatch ? 'Ordenados pelos interesses que você marcou no teste. É inspiração, não diagnóstico.' : 'Faça o teste de interesses para ver sugestões com explicação.'}
        </p>
        <div className="grid">
          {featured.map((r) => (
            <CourseCard key={r.c.id} course={r.c} why={r.why} />
          ))}
        </div>
      </section>

      <section className="container section">
        <h2>Como funciona</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="card step">
              <span className="step-n">{i + 1}</span>
              <s.icon size={24} aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container section">
        <h2>O que dizem (depoimentos de exemplo)</h2>
        <p className="muted">Conteúdo fictício para demonstração. Só depoimentos aprovados por moderação aparecem aqui.</p>
        <div className="grid">
          {approved(state)
            .slice(0, 3)
            .map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
        </div>
      </section>
    </>
  );
}
