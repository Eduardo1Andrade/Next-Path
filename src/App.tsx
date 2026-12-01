import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { Empty, useTitle } from './components/ui';
import Admin from './pages/Admin';
import Course from './pages/Course';
import Explore from './pages/Explore';
import Home from './pages/Home';
import Journey from './pages/Journey';
import Moderation from './pages/Moderation';
import PathPage from './pages/PathPage';
import Quiz from './pages/Quiz';

function NotFound() {
  useTitle('Página não encontrada');
  return (
    <div className="container section">
      <Empty title="Não encontramos esta página">
        <Link className="btn btn-primary" to="/explorar">
          Explorar cursos
        </Link>
      </Empty>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="explorar" element={<Explore />} />
        <Route path="cursos/:slug" element={<Course />} />
        <Route path="caminhos/:id" element={<PathPage />} />
        <Route path="teste" element={<Quiz />} />
        <Route path="jornada" element={<Journey />} />
        <Route path="moderacao" element={<Moderation />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
