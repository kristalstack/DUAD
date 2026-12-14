export default function Home({ onCatalog }) {
  return (
    <section className="home container">
      <h1>Bienvenido a PawStore</h1>
      <p>
        Somos una tienda dedicada a ofrecer productos de calidad para tus
        mascotas.
      </p>
      <p>
        Explora nuestro catálogo para encontrar camas, juguetes, accesorios y
        más.
      </p>
      <button className="home-link" onClick={onCatalog}>
        Ver productos
      </button>
      <p className="home-note">
        Esta es la página principal de la aplicación. Más adelante aquí se
        podrán mostrar productos destacados.
      </p>
    </section>
  );
}
