# Ejercicio 1 - Cuento estructurado en XML

## Modelo utilizado

ChatGPT (GPT-6.2).

## Prompt utilizado

**C — Contexto**

Necesito un cuento corto y original, en español, sobre un desarrollador de software que decide dejar su profesión para convertirse en granjero y, a lo largo de esa experiencia, se enamora de la vida de campo. El cuento debe reflejar su transformación personal de manera creíble.

**R — Rol**

Actúa como un escritor de ficción especializado en cuentos breves y capaz de presentar contenido narrativo en XML bien formado.

**A — Acción**

Escribe un cuento de entre 180 y 250 palabras, sin contar el título ni la lista de personajes. Presenta al protagonista y su motivación para cambiar de vida; desarrolla los retos que enfrenta al aprender a trabajar en el campo y concluye mostrando cómo llega a valorar y amar esa nueva vida. Utiliza un tono natural y reflexivo.

**F — Formato de salida**

Devuelve exclusivamente XML válido, sin introducciones, comentarios, explicaciones ni delimitadores de bloques de código. Utiliza un único elemento raíz `<story>` y las siguientes etiquetas, exactamente en este orden:

```xml
<story>
  <characters>
    <character>Nombre del personaje 1</character>
    <character>Nombre del personaje 2</character>
  </characters>
  <title>Título del cuento</title>
  <introduction>Introducción del cuento</introduction>
  <development>Desarrollo del cuento</development>
  <conclusion>Conclusión del cuento</conclusion>
</story>
```

La sección `<characters>` debe contener un elemento `<character>` por cada personaje con nombre propio que participe en la historia. No uses etiquetas adicionales ni atributos. Escapa los caracteres especiales que puedan invalidar el XML.

**T — Test**

Antes de responder, verifica que:

- El XML tenga un único elemento raíz y todas las etiquetas estén correctamente abiertas, cerradas y anidadas.
- Las cinco secciones obligatorias aparezcan una sola vez y en el orden indicado.
- Todos los personajes con nombre propio estén incluidos en la lista, sin duplicados.
- La historia tenga un inicio, un desarrollo y un desenlace coherentes.
- El protagonista deje su profesión, se convierta en granjero y llegue a enamorarse de la vida de campo.
- La extensión narrativa esté entre 180 y 250 palabras.
- No haya ningún texto fuera del elemento raíz.

No incluyas el resultado de estas comprobaciones en la respuesta.

## Resultado obtenido

```xml
<story>
  <characters>
    <character>Mateo</character>
    <character>Elena</character>
    <character>Pablo</character>
  </characters>
  <title>Más allá del teclado</title>
  <introduction>Mateo llevaba once años trabajando como desarrollador de software. Sus días transcurrían entre reuniones virtuales, líneas de código y tazas de café olvidadas junto al teclado. Una mañana, mientras contemplaba desde su ventana un cielo que apenas tenía tiempo de mirar, comprendió que deseaba una vida diferente. Renunció a su empleo y compró una pequeña granja en las afueras de un pueblo.</introduction>
  <development>Al principio, Mateo trató de organizar la granja como si fuera un proyecto informático. Elaboró calendarios perfectos y calculó cuánto tardaría cada semilla en crecer, pero la lluvia, las plagas y sus propias equivocaciones desbarataron todos sus planes. Su vecina Elena le enseñó a escuchar el campo, a reconocer cuándo necesitaba agua la tierra y a tener paciencia. Con el paso de los meses, Mateo aprendió a cuidar las gallinas, reparar cercas y alimentar su huerto. Una tarde recogió su primera cosecha de tomates. Tenía las manos cubiertas de tierra y una sonrisa que no recordaba haber tenido en años.</development>
  <conclusion>Cuando Pablo, su antiguo compañero de trabajo, le ofreció regresar a la empresa, Mateo agradeció la propuesta y la rechazó. Ya no necesitaba buscar satisfacción exclusivamente en los proyectos que terminaba. La encontraba al despertar con el canto de los pájaros, compartir sus verduras con los vecinos y contemplar el atardecer después de una jornada de trabajo. Había llegado a la granja buscando un cambio y había descubierto un lugar al que pertenecía.</conclusion>
</story>
```

## Correcciones al prompt inicial

### Versión 1 (prompt inicial)

Actúa como escritor de cuentos. Escribe un cuento corto sobre un desarrollador de software que decide convertirse en granjero y se enamora de la vida de campo. Presenta el resultado en XML con un elemento raíz `<story>`, una sección `<characters>` con un elemento `<character>` por personaje y las secciones `<title>`, `<introduction>`, `<development>` y `<conclusion>`.

**Por qué lo cambiamos:** En el primer borrador, el modelo presentó el XML dentro de un bloque de código Markdown. Además, el personaje Pablo apareció en la conclusión, pero no en la lista inicial de personajes. Aunque el argumento correspondía a la consigna, la transición a la vida rural fue demasiado rápida. El prompt no establecía una longitud concreta, no detallaba cómo verificar la correspondencia entre los personajes y la lista, ni exigía una salida XML sin envoltorios.

### Versión 2 (prompt final)

Corresponde íntegramente al prompt de la sección **Prompt utilizado**. En lugar de repetirlo, se conserva allí su versión completa.

**Por qué lo cambiamos:** Se aplicó CRAFT de forma explícita, se añadió un esquema XML con el orden exacto de las etiquetas, se definió la extensión del cuento y se incluyeron criterios de validación sobre la coherencia narrativa, la lista de personajes, el escape de caracteres especiales y la ausencia de texto adicional.

**Verificación del resultado final:** La salida contiene un único elemento raíz, los cinco elementos obligatorios en el orden solicitado y los tres personajes que aparecen en la narración. El XML se puede procesar correctamente y el cuento cumple la extensión y el argumento solicitados. No se necesitaron más correcciones.

**Nota metodológica:** Los borradores y su revisión se realizaron dentro de una misma sesión de ChatGPT; no fueron ejecuciones independientes en conversaciones nuevas. Los delimitadores Markdown de la sección de resultados sirven únicamente para mostrar el XML dentro de este archivo.

## Validación técnica

El resultado final contiene 235 palabras narrativas, tres personajes y las cinco secciones solicitadas. Se verificó que el XML está bien formado.