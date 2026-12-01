import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { quiz } from '../data/quiz';
import { CourseCard, InterestChips, useTitle } from '../components/ui';
import { match } from '../lib/data';
import { useStore } from '../store';

export default function Quiz() {
  useTitle('Teste de interesses');
  const { state, setInterests, notify } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);

  // Já existe resultado e a pessoa não está refazendo: mostra o resultado.
  if (state.interests && step === 0 && picks.length === 0) {
    const ranked = state.courses
      .map((c) => ({ c, ...match(c, state.interests) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    return (
      <div className="container section">
        <h1>Seus interesses</h1>
        <InterestChips ids={state.interests} />
        <p className="muted">
          Como funciona: cada resposta soma pontos a alguns interesses, e os cursos que compartilham seus interesses aparecem primeiro. São regras
          simples e explicáveis — sem IA e sem diagnóstico. Use como ponto de partida para explorar.
        </p>
        <h2>Cursos para começar</h2>
        <div className="grid">
          {ranked.map((r) => (
            <CourseCard key={r.c.id} course={r.c} why={r.why} />
          ))}
        </div>
        <div className="row">
          <Link to="/explorar" className="btn btn-primary">
            Ver todos os cursos
          </Link>
          <button className="btn btn-ghost" onClick={() => setInterests(null)}>
            Refazer o teste
          </button>
        </div>
      </div>
    );
  }

  const q = quiz[step];
  const choose = (i: number) => {
    const next = [...picks, i];
    if (next.length < quiz.length) {
      setPicks(next);
      setStep(step + 1);
      return;
    }
    const score: Record<string, number> = {};
    next.forEach((o, n) => quiz[n].opcoes[o].interesses.forEach((k) => (score[k] = (score[k] ?? 0) + 1)));
    const top = Object.entries(score)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k]) => k);
    setInterests(top);
    setPicks([]);
    setStep(0);
    notify('Teste concluído! Suas sugestões já estão ordenadas.');
  };

  return (
    <div className="container section narrow">
      <h1>Teste de interesses</h1>
      <p className="muted">
        Pergunta {step + 1} de {quiz.length}. Não há resposta certa — escolha o que mais combina com você.
      </p>
      <progress value={step} max={quiz.length} aria-label="Progresso do teste" />
      <fieldset className="quiz">
        <legend>{q.pergunta}</legend>
        {q.opcoes.map((o, i) => (
          <button key={o.label} type="button" className="option" onClick={() => choose(i)}>
            {o.label}
          </button>
        ))}
      </fieldset>
      <div className="row">
        {step > 0 && (
          <button
            className="btn btn-ghost"
            onClick={() => {
              setPicks(picks.slice(0, -1));
              setStep(step - 1);
            }}
          >
            Voltar
          </button>
        )}
        <button className="btn btn-ghost" onClick={() => nav('/explorar')}>
          Pular e explorar cursos
        </button>
      </div>
    </div>
  );
}
