export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© PawStore 2025 — Todos los derechos reservados.</span>
        <div className="social">
          <a href="#instagram" onClick={(event) => event.preventDefault()}>
            Instagram
          </a>
          <a href="#facebook" onClick={(event) => event.preventDefault()}>
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
