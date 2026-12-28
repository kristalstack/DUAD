const links = [
  { label: 'Inicio', view: 'home' },
  { label: 'Productos', view: 'catalog' },
  { label: 'Contacto', view: 'contact' },
];

export default function Header({ view, onNavigate }) {
  const active = view === 'detail' ? 'catalog' : view;

  function handleNavigation(event, nextView) {
    event.preventDefault();
    onNavigate(nextView);
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          onClick={(event) => handleNavigation(event, 'home')}
        >
          <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32">
            <rect width="32" height="32" rx="6" fill="currentColor" />
            <g fill="none" stroke="white" strokeWidth="1.7">
              <ellipse
                cx="10"
                cy="11"
                rx="2.5"
                ry="3.5"
                transform="rotate(-25 10 11)"
              />
              <ellipse cx="17" cy="7.5" rx="2.5" ry="3" />
              <ellipse cx="24" cy="12" rx="2.5" ry="3" />
              <path d="M10 20c0-3 4-6 7-6s7 5 7 8c0 4-4 3-7 2s-7 0-7-4Z" />
            </g>
          </svg>
          PawStore
        </a>
        <nav aria-label="Navegación principal">
          {links.map((link) => (
            <a
              key={link.view}
              href={`#${link.view}`}
              className={active === link.view ? 'active' : ''}
              aria-current={active === link.view ? 'page' : undefined}
              onClick={(event) => handleNavigation(event, link.view)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
