import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { seedState } from './data/seed';
import type { AppState, Course, Path, Role, TestimonialStatus } from './types';

// Camada de acesso a dados: hoje é localStorage; trocar por backend significa reescrever só este arquivo.
const KEY = 'nextpath-demo-v1';

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    /* dados corrompidos: volta para a demonstração */
  }
  return seedState();
}

interface Toast {
  id: number;
  text: string;
}

interface Store {
  state: AppState;
  toasts: Toast[];
  loginPrompt: boolean;
  closeLoginPrompt: () => void;
  notify: (text: string) => void;
  setRole: (role: Role) => void;
  canSave: boolean;
  toggleCourse: (id: string) => void;
  togglePath: (id: string) => void;
  addTestimonial: (t: { cursoId: string; caminhoId?: string; autor: string; texto: string }) => void;
  setTestimonialStatus: (id: string, status: TestimonialStatus) => void;
  setInterests: (ids: string[] | null) => void;
  recordView: (kind: 'course' | 'path', id: string) => void;
  clearHistory: () => void;
  updateCourse: (id: string, patch: Partial<Course>) => void;
  updatePath: (id: string, patch: Partial<Path>) => void;
  reset: () => void;
}

const Ctx = createContext<Store | null>(null);

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore fora do StoreProvider');
  return s;
}

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [loginPrompt, setLoginPrompt] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const notify = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  const canSave = state.role !== 'visitor';
  const patch = useCallback((p: (s: AppState) => Partial<AppState>) => setState((s) => ({ ...s, ...p(s) })), []);

  const store = useMemo<Store>(() => {
    const guard = () => {
      if (canSave) return true;
      setLoginPrompt(true);
      return false;
    };
    return {
      state,
      toasts,
      loginPrompt,
      closeLoginPrompt: () => setLoginPrompt(false),
      notify,
      setRole: (role) => {
        patch(() => ({ role }));
        setLoginPrompt(false);
      },
      canSave,
      toggleCourse: (id) => {
        if (!guard()) return;
        const had = state.savedCourses.includes(id);
        patch((s) => ({ savedCourses: toggle(s.savedCourses, id) }));
        notify(had ? 'Curso removido de Minha Jornada.' : 'Curso salvo em Minha Jornada.');
      },
      togglePath: (id) => {
        if (!guard()) return;
        const had = state.savedPaths.includes(id);
        patch((s) => ({ savedPaths: toggle(s.savedPaths, id) }));
        notify(had ? 'Caminho removido de Minha Jornada.' : 'Caminho salvo em Minha Jornada.');
      },
      addTestimonial: (t) => {
        const item = { ...t, id: `t-${Date.now()}`, data: new Date().toISOString().slice(0, 10), status: 'pending' as const };
        patch((s) => ({ testimonials: [item, ...s.testimonials] }));
        notify('Depoimento enviado! Ele só aparece depois de aprovado por moderação.');
      },
      setTestimonialStatus: (id, status) => {
        patch((s) => ({ testimonials: s.testimonials.map((t) => (t.id === id ? { ...t, status } : t)) }));
        notify(status === 'approved' ? 'Depoimento aprovado: já aparece nas páginas públicas.' : status === 'rejected' ? 'Depoimento rejeitado.' : 'Depoimento voltou para a fila.');
      },
      setInterests: (ids) => patch(() => ({ interests: ids })),
      recordView: (kind, id) =>
        setState((s) => {
          const last = s.history[0];
          if (s.role === 'visitor' || (last && last.kind === kind && last.id === id)) return s;
          return { ...s, history: [{ kind, id, at: new Date().toISOString() }, ...s.history].slice(0, 20) };
        }),
      clearHistory: () => {
        patch(() => ({ history: [] }));
        notify('Histórico demonstrativo limpo.');
      },
      updateCourse: (id, p) => patch((s) => ({ courses: s.courses.map((c) => (c.id === id ? { ...c, ...p } : c)) })),
      updatePath: (id, p) => patch((s) => ({ paths: s.paths.map((x) => (x.id === id ? { ...x, ...p } : x)) })),
      reset: () => {
        setState(seedState());
        notify('Dados de demonstração restaurados.');
      },
    };
  }, [state, toasts, loginPrompt, canSave, notify, patch]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
