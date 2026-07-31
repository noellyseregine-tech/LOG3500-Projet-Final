export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>&copy; {year} Lyse Regine Noel - ISTEAH, DUT-TIC</span>
        <span>SPA React + serveur Node.js/Express deployable sur Railway</span>
      </div>
    </footer>
  );
}
