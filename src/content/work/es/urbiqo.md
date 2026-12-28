---
title: "Resolver problemas de confianza"
client: "Urbiqo"
tagline: "Verificar a hosts e inquilinos antes de que algo salga mal"
summary: "Cómo inquilinos excluidos y hosts con aversión al riesgo acaban en la misma plataforma."
year: "Desde 2025"
publishDate: "2026-07-08"
dateModified: "2026-12-28"
role: "Product Designer, Co-founder & Developer"
discipline: ["Research", "Diseño de producto", "Design system", "Front-end"]
thumb: "/thumbs/urbiqo.svg"
accent: "#C25A3C"
ink: "#ffffff"
order: 2
featured: true
status: "published"
# URL DE STAGING — cambiar a producción en el lanzamiento. Una sola fuente para el CTA.
liveUrl: "https://staging.urbiqo.com/es"
context: "Un marketplace SaaS de dos lados para alquiler urbano, en desarrollo activo."
problem: "El alquiler de habitaciones funciona con confianza ciega. Hosts e inquilinos se comprometen antes de que nadie sepa con quién trata."
outcome: "Diseñado de punta a punta y luego construido por mí en Next.js. La plataforma está viva en staging; el lanzamiento aún no ha llegado, las métricas de usuarios tampoco."
metrics:
  - value: "En staging"
    label: "Construido y vivo, lanzamiento por delante"
  - value: "4 meses"
    label: "De la research a la UI de producción"
  - value: "Dos lados"
    label: "Inquilinos y hosts, una plataforma"
---

Madrid está en pleno auge y su mercado de alquiler no ha seguido el ritmo. Los filtros se quedaron en otra década: sin contrato indefinido, no hay piso. Eso deja fuera a inquilinos que pueden pagar perfectamente y deja a los hosts eligiendo entre menos candidatos. Urbiqo es la plataforma de alquiler que cofundé para arreglarlo. La diseñé y después la construí.

<p class="note">01 · El problema</p>

## El problema que resuelve Urbiqo: solvente, y aun así fuera

A autónomos y expatriados los rechazan por no tener una nómina estándar, ganen lo que ganen. Los hosts también están atrapados: el papeleo es su única herramienta para medir el riesgo, así que la usan. Un mes vacío cuesta dinero, un mes impagado cuesta más.

<div class="board">
  <div>
    <h3 class="persona__k">EL INQUILINO · freelancer, solvente, sin nómina</h3>
    <p>Ingresos anuales estables, sin contrato mensual fijo. Se atasca en
    la pantalla de subida porque el formulario espera una nómina que no
    existe. Necesita que las pruebas alternativas cuenten como evidencia
    legítima.</p>
  </div>
  <div>
    <h3 class="persona__k">EL HOST · un mes vacío vs un mes sin cobrar</h3>
    <p>Un mes vacío cuesta dinero; un mes sin cobrar cuesta más. El papeleo
    es su medida de fiabilidad porque no hay nada mejor. Necesita una
    señal que no filtre a buenos inquilinos por los motivos equivocados.</p>
  </div>
</div>

Urbiqo mantiene el papeleo y añade más puertas de entrada. Los extractos bancarios y las facturas cuentan junto a la nómina, porque muestran los ingresos tal como son ahora. Las cartas de empresa y las declaraciones de la renta se consideraron y se descartaron: las dos van con retraso. Los inquilinos pueden indicar un avalista, y un paso opcional les permite contar a los hosts por qué se mudan y cómo alquilaron antes.

> El problema nunca fue el anuncio. Era el salto de fe a ambos lados del anuncio.

<p class="note">02 · Verificación</p>

## Cómo funciona la verificación en Urbiqo

Antes de cualquier pantalla, mapeé el flujo completo de ambos lados, desde el primer inicio de sesión hasta el pago. Ese mapa fijó tres reglas: se puede explorar sin cuenta, la verificación es obligatoria al solicitar o al publicar, y un perfil verificado sirve para todas las solicitudes.

<figure class="fig fig--bleed fig--sheet">
  <img src="/work/urbiqo/urbiqo-user-flow.png" alt="Flujo de usuario en carriles para inquilinos y hosts, desde el primer login hasta la verificación, la solicitud y el pago" loading="lazy" />
  <figcaption>El flujo completo, ambos lados, del primer login al pago.</figcaption>
</figure>

<figure class="fig fig--mid fig--pin">
  <img src="/work/urbiqo/urbiqo-user-flow-detail.png" alt="Detalle del flujo a tamaño de lectura: el host elige freemium o premium, paga con Visa, Bizum o PayPal, pasa la verificación y solo entonces llega al estado de host verificado" loading="lazy" />
  <figcaption>El mismo mapa a tamaño de lectura: el host elige freemium o premium, paga, y solo un host verificado puede publicar.</figcaption>
</figure>

Los documentos se leen con OCR, y una persona revisa los casos dudosos. El host ve el resultado antes de cualquier encuentro: una tarjeta con email, teléfono, identidad y comprobación de antecedentes, cada uno con su propio estado. Los hosts también declaran quiénes son: propietario, inquilino o intermediario.

<figure class="fig fig--paper fig--bleed">
  <img src="/work/urbiqo/urbiqo-service-blueprint.png" alt="Service blueprint que enfrenta las pantallas visibles con la lógica interna del sistema, con flujos condicionales para freelancers, validación OCR y una puntuación de riesgo que dispara revisión manual" loading="lazy" />
  <figcaption>El service blueprint: pantallas visibles frente a lógica interna, con flujos condicionales para freelancers, validación OCR y puntuación de riesgo que dispara revisión manual.</figcaption>
</figure>

<figure class="fig fig--paper fig--card">
  <img src="/work/urbiqo/urbiqo-live-trust-step.png" alt="Tarjeta de Trust & Safety en un anuncio vivo de Urbiqo: email verificado, teléfono pendiente, identidad pendiente" loading="lazy" />
  <figcaption>La tarjeta de verificación que el host ve antes de cualquier encuentro: un estado por señal.</figcaption>
</figure>

En el mercado de Madrid nadie más combina este tipo de verificación con precios que un autónomo pueda pagar.

<figure class="fig">
  <img class="fig__theme fig__theme--light" src="/work/urbiqo/urbiqo-positioning-light.png" alt="Mapa de posicionamiento de mercado que sitúa a Urbiqo como el jugador más especializado frente a plataformas masivas como Idealista y proveedores de servicio completo como Vitalhouse. La leyenda aún dice Arcano, tapado con cinta y corregido a mano a Urbiqo" loading="lazy" />
  <img class="fig__theme fig__theme--dark" src="/work/urbiqo/urbiqo-positioning-dark.png" alt="Mapa de posicionamiento de mercado que sitúa a Urbiqo como el jugador más especializado frente a plataformas masivas como Idealista y proveedores de servicio completo como Vitalhouse. La leyenda aún dice Arcano, tapado con cinta y corregido a mano a Urbiqo" loading="lazy" />
  <figcaption>El mapa de posicionamiento es anterior al cambio de nombre, de ahí la cinta: antes Arcano, ahora Urbiqo, sosteniendo el nicho entre lo masivo y el servicio completo.</figcaption>
</figure>

<p class="note">03 · Identidad</p>

## La identidad de Urbiqo

Urbiqo trata de confianza, así que la identidad tenía que transmitir calma antes que ingenio. Una familia de tonos teal sostiene toda la interfaz. El terracota es el único color cálido y significa una sola cosa: estás aquí. Un elemento activo del menú, el área de cuenta, una llamada a la acción. Nada más.

Dos decisiones hicieron la mayor parte del trabajo. Nada es redondo, ni siquiera los avatares, porque las esquinas rectas recuerdan a documentos y contratos, no a una app que quiere un abrazo. Y el color cálido se queda en torno al diez por ciento. Se probó un botón principal entero en terracota y se descartó por demasiado llamativo.

Títulos en Raleway, texto en Source Sans 3. Las ilustraciones muestran Madrid tal como es: bloques de pisos, balcones de forja, tejados de terracota, nada de céspedes de urbanización.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-design-system.png" alt="Hoja de referencia del design system de Urbiqo con identidad de marca, tipografía, paleta de color y pantallas de UI móvil" loading="lazy" />
  <figcaption>El design system: identidad, tipografía, color y componentes en una sola referencia.</figcaption>
</figure>

<p class="note">04 · El archivo</p>

## Cómo está construido Urbiqo en Figma

Todo en la plataforma sale de un único archivo de Figma: primero tokens, luego componentes y por último pantallas. Color, tipografía y espaciado viven como variables, así que el modo oscuro y la versión en español son un cambio de modo, no un segundo archivo.

La píldora de estado es el ejemplo más claro. Cuatro estados, un solo componente: Active, Pending, Attention, Issue. Un color y una etiqueta por estado, reutilizados en los anuncios, el panel del host y el flujo de verificación. Ninguna pantalla nueva puede inventarse lo que significa "casi verificado".

<p class="note">05 · La build</p>

## Diseñar Urbiqo era la parte fácil

Después lo construí, en Next.js. La IA escribió el código; yo le di el briefing, lo revisé y lo devolví hasta que coincidió con el diseño. Construir tu propio diseño es la prueba de usabilidad más honesta que va a tener. Un flujo que en Figma se veía limpio se encontró con estados de carga, estados vacíos y contenido real incómodo. Yo era el diseñador que tenía que admitirlo y el desarrollador que tenía que arreglarlo, así que una ronda de cambios llevaba minutos, no sprints.

<div class="skyline-head" data-skyline>
  <span class="skyline-break" aria-hidden="true">
    <svg viewBox="0 0 275 124" fill="none" preserveAspectRatio="xMidYMid meet">
      <path d="M0 121H22.218V103.532H40.2439V77.5423H73.3613V121H90.968V60.9261L108.155 38.7711L127.02 60.9261V121H153.849V23.8592H167.264M167.264 23.8592V0M167.264 23.8592H183.194V121H207.088V55.8134H235.595V121H275" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
  <p class="skyline-break-title">Por qué <span>Urbiqo</span></p>
</div>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-search.png" alt="Página de búsqueda de Urbiqo: título, con filtros de tipo, precio y tamaño sobre la parrilla de resultados con seis anuncios de Madrid" loading="lazy" />
  <figcaption>Búsqueda en staging: filtros de tipo, precio y tamaño sobre los resultados.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-listing.png" alt="Anuncio de Urbiqo de una habitación privada en Salamanca: galería, comodidades y un mapa del barrio" loading="lazy" />
  <figcaption>Un anuncio vivo: galería, comodidades, notas de barrio y mapa.</figcaption>
</figure>

Lo que cambió en código:

- **El flujo del host.** Los hosts tenían un flujo de verificación aparte. Lo integré en el flujo de publicación, una sola página, porque poner un piso online tiene que ser sencillo.
- **La tarjeta inquieta.** Las descripciones reales varían de largo, así que el botón 'Más detalles' nunca se estaba quieto. Ahora el título se limita a una línea, la descripción a tres y toda la tarjeta es clicable.

<figure class="fig fig--paper fig--duo">
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-design.png" alt="Una tarjeta de anuncio de Urbiqo tal como se diseñó: foto, precio, título, una fila de ubicación con pin, tipo de habitación y tamaño, comodidades, luego una descripción y un botón de Más detalles" loading="lazy" /><figcaption>Tal como se diseñó: una fila de ubicación y un botón tras una descripción de largo desconocido.</figcaption></figure>
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-rebuilt.png" alt="La tarjeta de anuncio reconstruida: foto, precio, un título de una línea, tipo de habitación y tamaño y una descripción recortada, sin botón" loading="lazy" /><figcaption>Tal como se construyó: título de una línea, descripción de tres, la propia tarjeta es el objetivo.</figcaption></figure>
</figure>

- **Píldoras honestas.** En Figma los cuatro estados eran una leyenda. En código, cada píldora necesitaba una fuente de verdad. Un único 'algo salió mal' se separó en sus causas reales, así que una píldora roja siempre significa una cosa concreta.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-host-dashboard.png" alt="El panel del host de Urbiqo: las señales de email, teléfono, identidad, cobros y contrato llevan cada una su propio estado, junto a una leyenda con Active, Pending, Attention e Issue" loading="lazy" />
  <figcaption>El panel del host: cinco señales, cinco estados independientes, una leyenda.</figcaption>
</figure>

- **La mitad de las palabras.** El archivo de diseño cambia cada texto con una variable. La build me corrigió: los textos de la interfaz se traducen, pero los anuncios viven en la base de datos, así que una página en español sigue hablando inglés donde lo hacen los datos. Y el español es lo bastante largo como para romper tarjetas que el inglés nunca puso a prueba.

<figure class="fig fig--paper fig--duo">
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-listing.png" alt="El mismo anuncio de Urbiqo, en inglés" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-es.png" alt="El mismo anuncio de Urbiqo, en español" loading="lazy" /></span>
  <figcaption>El mismo anuncio, inglés y español, una sola build con variables.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-card-es-truncated.png" alt="Una tarjeta de anuncio de Urbiqo en español con el título recortado con puntos suspensivos donde el título inglés, más corto, sí cabía" loading="lazy" />
  <figcaption>El español se alarga: el mismo componente de tarjeta, recortado donde el título inglés cabía.</figcaption>
</figure>

<p class="note">Uso de IA</p>

## Uso de IA en Urbiqo

De dos tipos, y no conviene confundirlos. La build: la IA escribió toda la plataforma bajo mi dirección. El producto: Urbiqo depende de una IA que puede equivocarse, porque el OCR lee los documentos. Así que diseñé para los fallos: la revisión manual recoge los casos dudosos, la puntuación de riesgo escala a una persona y cada píldora de estado dice por qué está en rojo.

<p class="note">Por el camino</p>

## Lo que cambié en Urbiqo por el camino

Casi todo. El diseño en Figma estaba terminado antes de que escribiera una línea de código, y la build no dejaba de llevarle la contraria. Probándolo yo mismo, una y otra vez, vi qué podía ser más sencillo. Simplifiqué los flujos de verificación más de una vez, porque cada paso extra que en un diagrama parecía riguroso era un obstáculo en una pantalla real. Si empezara de nuevo, construiría antes y dibujaría menos.

<p class="note">Siendo honestos</p>

## Dónde está Urbiqo, y qué me enseñó

Urbiqo está en staging desde el 6 de julio de 2026, en inglés y español, desde la búsqueda hasta la solicitud, con anuncios de muestra hasta que lleguen los reales. El lanzamiento está por delante: la parte legal tiene que estar lista primero para una posible nueva legislación de alquiler. Así que no hay cifras de uso que citar. Lo que me enseñó construirlo:

- La confianza a dos lados es una disciplina propia. Todo lo que facilita la vida a los inquilinos pone más nerviosos a los hosts. Esa tensión dio forma a todo el producto.
- La idea de un fundador y un producto construible están más lejos de lo que parece. El trabajo de diseño fue convertir una visión clara en condiciones, estados y casos límite.
- El aspecto visual carga con más confianza de la que yo le daba. Aquí la gente entrega documentos personales. La próxima vez reservaría más tiempo para esa capa.

<div class="stats">
  <div><span>Construido</span><span>vivo en staging, por mí, en Next.js</span></div>
  <div><span>6 jul 2026</span><span>salió a staging, ahora en QA</span></div>
  <div><span>Lanzamiento</span><span>por delante</span></div>
</div>
