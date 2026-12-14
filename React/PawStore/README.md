# PawStore — Proyecto 1: Frontend en React

Primera etapa de la migración a React. Catálogo estático, componentes funcionales y navegación local sin React Router ni backend.

## Instalación y ejecución

Requisitos: Node.js 22 y npm.

```bash
npm install
npm run dev
```

Abrir la dirección que muestra Vite (normalmente http://localhost:5173).

Para compilar: `npm run build`. Para revisar la compilación: `npm run preview`.

## Organización

- `data/products.json`: catálogo oficial, única fuente de datos.
- `src/components/`: encabezado, pie, tarjeta e imagen reutilizable.
- `src/pages/`: inicio, catálogo y detalle.
- `src/App.jsx`: navegación mediante estado local (`useState`) y selección por ID.
- `src/styles.css`: estilos y adaptación a pantallas pequeñas.

El enlace Contacto muestra un aviso provisional, sin formulario. Los enlaces sociales son ficticios. Se utiliza el colón costarricense como en la referencia del catálogo. Las URLs oficiales de imágenes se conservan; si el servidor externo no responde, se muestra el nombre del producto sobre un fondo neutro. No se agregan productos ni datos alternativos.

## Comprobación manual

1. Abrir Inicio y pulsar Ver productos.
2. Confirmar que aparecen los ocho productos del JSON.
3. Abrir Ver detalles de cualquier tarjeta y comprobar sus datos.
4. Volver al catálogo y comprobar el menú activo.
5. Revisar Contacto y la presentación en pantalla pequeña.

## Formato y calidad del código

- `npm run lint`: revisa el código con ESLint.
- `npm run lint:fix`: corrige problemas automáticamente cuando es posible.
- `npm run format`: aplica Prettier y las correcciones de ESLint.

La configuración de Prettier usa punto y coma, comillas simples, 80 columnas y trailing commas ES5. El JSON oficial se excluye del formateo para conservarlo intacto.
