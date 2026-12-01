import { useState } from 'react';
import { Check, Inbox, Undo2, X } from 'lucide-react';
import { Empty, Gate, TestimonialCard, useTitle } from '../components/ui';
import { useStore } from '../store';
import type { TestimonialStatus } from '../types';

const TABS: { id: TestimonialStatus; label: string }[] = [
  { id: 'pending', label: 'Pendentes' },
  { id: 'approved', label: 'Aprovados' },
  { id: 'rejected', label: 'Rejeitados' },
];

function Queue() {
  const { state, setTestimonialStatus } = useStore();
  const [tab, setTab] = useState<TestimonialStatus>('pending');
  const items = state.testimonials.filter((t) => t.status === tab);
  const count = (s: TestimonialStatus) => state.testimonials.filter((t) => t.status === s).length;

  return (
    <div className="container section">
      <h1>Moderação de depoimentos</h1>
      <p className="muted">Depoimentos de exemplo. Só os aprovados aparecem nas páginas públicas.</p>
      <div className="tabs" role="group" aria-label="Filtrar por status">
        {TABS.map((t) => (
          <button key={t.id} className={`tab ${tab === t.id ? 'on' : ''}`} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label} ({count(t.id)})
          </button>
        ))}
      </div>
      {items.length ? (
        <div className="grid">
          {items.map((t) => (
            <div key={t.id} className="mod-item">
              <TestimonialCard t={t} />
              <div className="row">
                {t.status !== 'approved' && (
                  <button className="btn btn-primary" onClick={() => setTestimonialStatus(t.id, 'approved')}>
                    <Check size={16} aria-hidden="true" /> Aprovar
                  </button>
                )}
                {t.status !== 'rejected' && (
                  <button className="btn btn-danger" onClick={() => setTestimonialStatus(t.id, 'rejected')}>
                    <X size={16} aria-hidden="true" /> Rejeitar
                  </button>
                )}
                {t.status !== 'pending' && (
                  <button className="btn btn-ghost" onClick={() => setTestimonialStatus(t.id, 'pending')}>
                    <Undo2 size={16} aria-hidden="true" /> Voltar para a fila
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Empty icon={<Inbox size={32} aria-hidden="true" />} title={tab === 'pending' ? 'Fila vazia: nada para moderar' : 'Nada por aqui'}>
          <p>Troque para o perfil Usuário e envie um depoimento de exemplo em qualquer curso para vê-lo chegar aqui.</p>
        </Empty>
      )}
    </div>
  );
}

export default function Moderation() {
  useTitle('Moderação');
  return (
    <Gate allow={['admin', 'moderator']} need="Moderador">
      <Queue />
    </Gate>
  );
}
