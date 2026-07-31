import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function MainLayout() {
  return (
    <div className="main-layout">
      <Header />
      <main id="contenu-principal">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
