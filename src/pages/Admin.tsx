import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { Gate, useTitle } from '../components/ui';
import { pathsOf } from '../lib/data';
import { useStore } from '../store';

function Catalog() {
  const { state, updateCourse, updatePath, reset } = useStore();
  return (
    <div className="container section">
      <h1>Catálogo (visão administrativa)</h1>
      <p className="muted">
        Edição leve dos dados de demonstração. As alterações são salvas automaticamente neste navegador. Regra do catálogo: todo curso precisa de
        pelo menos 4 caminhos.
      </p>
      <p>
        <Link to="/moderacao" className="btn btn-soft">
          Ir para moderação
        </Link>{' '}
        <button className="btn btn-ghost" onClick={reset}>
          <RotateCcw size={16} aria-hidden="true" /> Restaurar dados de demonstração
        </button>
      </p>
      {state.courses.map((c) => {
        const ps = pathsOf(state, c.id);
        const ok = ps.length >= 4;
        return (
          <details key={c.id} className="card block admin-course">
            <summary>
              <strong>{c.nome}</strong>
              <span className={`chip ${ok ? '' : 'chip-warn'}`}>
                {ok ? <CheckCircle2 size={14} aria-hidden="true" /> : <AlertTriangle size={14} aria-hidden="true" />} {ps.length} caminhos
              </span>
            </summary>
            <label>
              Nome do curso
              <input value={c.nome} onChange={(e) => updateCourse(c.id, { nome: e.target.value })} />
            </label>
            <label>
              Resumo
              <textarea rows={2} value={c.resumo} onChange={(e) => updateCourse(c.id, { resumo: e.target.value })} />
            </label>
            <h3>Caminhos</h3>
            {ps.map((p) => (
              <fieldset key={p.id} className="admin-path">
                <legend>{p.nome}</legend>
                <label>
                  Nome
                  <input value={p.nome} onChange={(e) => updatePath(p.id, { nome: e.target.value })} />
                </label>
                <label>
                  Descrição
                  <textarea rows={2} value={p.descricao} onChange={(e) => updatePath(p.id, { descricao: e.target.value })} />
                </label>
              </fieldset>
            ))}
          </details>
        );
      })}
    </div>
  );
}

export default function Admin() {
  useTitle('Catálogo');
  return (
    <Gate allow={['admin']} need="Administrador">
      <Catalog />
    </Gate>
  );
}
