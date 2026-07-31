import { Route, Routes } from 'react-router-dom';
import MainLayout from './components/MainLayout.jsx';
import Accueil from './pages/Accueil.jsx';
import Equipe from './pages/Equipe.jsx';
import Projets from './pages/Projets.jsx';
import ProjetDetail from './pages/ProjetDetail.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/equipe" element={<Equipe />} />
        <Route path="/projets" element={<Projets />} />
        <Route path="/projets/:projectId" element={<ProjetDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <section className="container page-section">
              <p className="eyebrow">404</p>
              <h1>Page introuvable</h1>
              <p>La page demandee n'existe pas.</p>
            </section>
          }
        />
      </Route>
    </Routes>
  );
}
