import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function Header() {
  const { theme, toggleTheme, toggleLanguage, t } = useApp();
  const navLinkClass = ({ isActive }) => (isActive ? 'active' : undefined);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#contenu-principal" aria-label="Aller au contenu principal">
          LR
        </a>

        <nav aria-label="Navigation principale">
          <NavLink to="/" end className={navLinkClass}>
            {t('nav_accueil')}
          </NavLink>
          <NavLink to="/equipe" className={navLinkClass}>
            {t('nav_equipe')}
          </NavLink>
          <NavLink to="/projets" className={navLinkClass}>
            {t('nav_projets')}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t('nav_contact')}
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-small"
            onClick={toggleLanguage}
            aria-label={t('lang_toggle')}
          >
            {t('lang_toggle')}
          </button>
          <button
            type="button"
            className="btn-icon"
            onClick={toggleTheme}
            aria-label={t('theme_toggle')}
            title={t('theme_toggle')}
          >
            <span aria-hidden="true">{theme === 'dark' ? 'Clair' : 'Sombre'}</span>
            <span className="sr-only">{theme === 'dark' ? 'Thème clair' : 'Thème sombre'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
