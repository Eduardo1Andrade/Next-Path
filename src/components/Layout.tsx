import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Compass, FlaskConical, House, Lightbulb, MapPinned, Settings2, ShieldCheck, Search } from 'lucide-react';
import { ROLES } from '../lib/data';
import { useStore } from '../store';
import type { Role } from '../types';

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="NextPath — página inicial">
      <span className="logo-next">NEXT</span>
      <span className="logo-path">Path</span>
    </Link>
  );
}

function LoginDialog() {
  const { loginPrompt, closeLoginPrompt, setRole } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (loginPrompt && !d.open) d.showModal();
    if (!loginPrompt && d.open) d.close();
  }, [loginPrompt]);
  return (
    <dialog ref={ref} className="dialog" onClose={closeLoginPrompt} aria-labelledby="login-title">
      <h2 id="login-title">Salvar exige o modo Usuário</h2>
      <p>
        Visitantes podem explorar tudo, mas só o perfil Usuário salva cursos e caminhos em Minha Jornada. Na demo, entrar é só trocar de perfil
        simulado — não há conta nem senha.
      </p>
      <div className="row">
        <button className="btn btn-primary" onClick={() => setRole('user')}>
          Entrar no modo Usuário
        </button>
        <button className="btn btn-ghost" onClick={closeLoginPrompt}>
          Agora não
        </button>
      </div>
    </dialog>
  );
}

export default function Layout() {
  const { state, setRole, reset, toasts } = useStore();
  const { pathname } = useLocation();
  const r = state.role;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const links = [
    { to: '/', label: 'Início', icon: House },
    { to: '/explorar', label: 'Explorar', icon: Search },
    { to: '/teste', label: 'Teste', icon: Lightbulb },
    { to: '/jornada', label: 'Jornada', icon: MapPinned },
    ...(r === 'moderator' || r === 'admin' ? [{ to: '/moderacao', label: 'Moderação', icon: ShieldCheck }] : []),
    ...(r === 'admin' ? [{ to: '/admin', label: 'Catálogo', icon: Settings2 }] : []),
  ];

  return (
    <>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <div className="demo-bar">
        <FlaskConical size={14} aria-hidden="true" />
        <span>
          <strong>Modo demonstração — perfis simulados.</strong> Dados fictícios, salvos só neste navegador.
        </span>
        <button className="link-btn" onClick={reset}>
          Restaurar demonstração
        </button>
      </div>
      <header className="site-header">
        <div className="container header-in">
          <Logo />
          <nav className="main-nav" aria-label="Principal">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>
                <l.icon size={20} aria-hidden="true" />
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>
          <label className="role-switch">
            <Compass size={16} aria-hidden="true" />
            <span className="sr-only">Perfil (simulado)</span>
            <select value={r} onChange={(e) => setRole(e.target.value as Role)} aria-label="Perfil (simulado)">
              {ROLES.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <main id="conteudo">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            <strong>NextPath</strong> é um protótipo de demonstração. As sugestões são inspiração para explorar possibilidades — não são diagnóstico
            nem garantia de carreira. Conteúdos de cursos, rotinas e depoimentos são ilustrativos e fictícios.
          </p>
        </div>
      </footer>
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.text}
          </div>
        ))}
      </div>
      <LoginDialog />
    </>
  );
}
