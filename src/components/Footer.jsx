export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>&copy; {year} Lyse Régine Noel - ISTEAH, DUT-TIC</span>
        <span>SPA React + serveur Node.js/Express déployable sur Railway</span>
      </div>
    </footer>
  );
}
