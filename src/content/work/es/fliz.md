---
title: "Vende la diferencia"
client: "FLIZpay"
tagline: "Vende la diferencia, no la checklist"
summary: "Rediseñar el panel de comercios y la app de pago de FLIZpay en torno al cashback que los distingue."
year: "2026"
publishDate: "2026-07-29"
dateModified: "2026-12-28"
role: "Product Designer, UX/UI · de marzo a junio de 2026, con el equipo de diseño e ingeniería de FLIZ"
discipline: ["Research", "Diseño de producto", "Design system", "QA"]
thumb: "/thumbs/fliz.svg"
accent: "#80ed99"
ink: "#001f3f"
order: 1.5
featured: true
status: "published"
context: "Una empresa de pagos open-banking con sede en Berlín y Londres: una app de consumo que paga a los comercios directamente desde tu banco, y un panel de comercios donde se configura el cashback."
problem: "Cada herramienta de pago compite en la misma checklist. Lo único que FLIZpay hacía distinto era justo de lo que menos hablaba el producto."
outcome: "De marzo a junio de 2026 dentro del equipo de FLIZ en los dos productos: el panel de comercios reconstruido alrededor del cashback, más estrategia de producto, design system y QA."
metrics:
  - value: "2 productos"
    label: "Panel de comercios y app de pago de consumidor"
  - value: "Research → QA"
    label: "Estrategia, UX/UI, design system, testing"
  - value: "5+ tareas UX"
    label: "Correcciones post-lanzamiento, sin que me lo pidieran"
  - value: "250.000+"
    label: "Clientes atendidos, en más de 500 empresas asociadas"
---

FLIZpay es una empresa de pagos con sede en Berlín y Londres. Pagas a una tienda directamente desde tu cuenta bancaria y FLIZ te devuelve un porcentaje. Las tiendas fijan ese cashback ellas mismas, en un panel de comercio aparte. De marzo a junio de 2026 trabajé en el equipo de FLIZ, bajo la dirección de la design lead y junto a los desarrolladores cada día, trabajando en la app y en el panel.

<p class="note">01 · La diferencia</p>

## Lo que FLIZpay hace y nadie más

Toda herramienta de pagos tiene facturación, informes, permisos y roles. Útil, esperado y nunca la razón por la que alguien cambia. Comparé a los competidores función por función: primero a mano, después con IA rellenando una matriz sobre parámetros que yo había fijado, y por último recorriendo sus apps yo mismo, porque una matriz sin verificar es una opinión.

> Lo único que FLIZpay hacía que nadie más hacía era aquello de lo que el producto
> menos hablaba.

El cashback estaba enterrado entre una docena de funciones que todos tienen. Así que el encargo cambió: dejar de igualar la checklist y poner la diferencia donde nadie pueda pasarla por alto.

<div class="fz-cards" data-fz-in>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-discount-system.png" alt="Tarjeta de marketing de FLIZpay: el sistema de descuentos, que atrae a los primeros compradores con un porcentaje de bienvenida y los mantiene con un porcentaje recurrente" loading="lazy" /><figcaption>Discount system</figcaption></figure>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-self-service.png" alt="Tarjeta de marketing de FLIZpay: configuración self-service, ajustar descuentos y aceptar pagos sin llamadas de onboarding" loading="lazy" /><figcaption>Self service</figcaption></figure>
</div>

<p class="note">02 · El panel</p>

## El panel de comercio de FLIZpay, reconstruido en torno al cashback

Los comercios no cobran en el panel, eso lo hace la app. Entran para fijar su cashback, ver si funciona y mantener la tienda conectada. Reconstruimos el panel en torno a esa única tarea. Buena parte del trabajo inicial fue mío: la investigación, la estructura y una primera versión reducida al mínimo que demostró la dirección antes de que nadie puliera un píxel.

<figure class="fig fig--bare fz-shot fz-shot--wire" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>dashboard · MVP</b></span>
    <img src="/work/fliz/fliz-dashboard-wireframe.png" alt="El MVP para la renovación del panel de FLIZpay: la estructura del panel, una fila de KPIs, una tabla de transacciones y las áreas de descuento, dispuestas antes del pase a alta fidelidad" loading="lazy" />
  </span>
  <figcaption>El MVP para la renovación: la estructura del panel, antes del pase a alta fidelidad.</figcaption>
</figure>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>FLIZ Company Account · Dashboard</b></span>
    <img src="/work/fliz/fliz-dashboard.png" alt="El panel de comercios de FLIZpay en alta fidelidad: una franja de KPIs de cuatro tarjetas, una tabla de transacciones buscable y filtrable con status pills, un panel para configurar el descuento, un gráfico de rendimiento del descuento y una guía de instalación" loading="lazy" />
  </span>
  <figcaption>El panel en alta fidelidad: KPIs, transacciones, configuración y rendimiento del descuento, una sola pantalla desde la que actuar.</figcaption>
</figure>

Tres decisiones lo sostienen:

- **Primero, cuatro cifras.** Ingresos, transacciones, el descuento activo y clientes nuevos. "¿Cómo vamos?" queda respondido antes de que el comercio haga clic en nada.
- **Un solo sistema de estados.** Verde es liquidado, ámbar está en espera, rojo ha fallado, gris se detuvo. Igual en todas partes, para que nadie tenga que adivinar si un pago se hizo.
- **El descuento tiene su propio sitio.** Lo único que hace diferente a FLIZ vivía en una fila dentro de los ajustes. Propuse sacarlo de ahí, y salió. El comercio fija un porcentaje para la primera compra y otro estándar, comprueba la vista previa en directo y publica.

<div class="fz-kpi-pin" data-fz-kpi>
  <p class="fz-kpi-note">Los valores de muestra son cifras de placeholder del archivo de diseño, no resultados de negocio.</p>
  <dl class="fz-kpi">
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Revenue this month</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="12480.5" data-count-dec="2" data-count-euro="1">€ 12.480,50</dd>
      <dd class="fz-kpi__sub">+8.3% vs last month</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Transactions today</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="47" data-count-dec="0">47</dd>
      <dd class="fz-kpi__sub">€1,240.00 total</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Active discount</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="3.5" data-count-dec="1" data-count-suffix="%">3.5%</dd>
      <dd class="fz-kpi__sub">First purchase: 5%</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">New customers (30d)</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="89" data-count-dec="0">89</dd>
      <dd class="fz-kpi__sub">Via discount incentive</dd>
    </div>
  </dl>
</div>

<dl class="fz-status" data-fz-in>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--done">Completed</dt>
    <dd>Pago procesado con éxito y liquidado en tu cuenta.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--pending">Pending</dt>
    <dd>Pago iniciado, a la espera de la confirmación del banco.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--failed">Failed</dt>
    <dd>El pago no se pudo procesar. Revisa los detalles de la transacción.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--canceled">Canceled</dt>
    <dd>Transacción cancelada por el usuario o el sistema.</dd>
  </div>
</dl>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Set discount</b></span>
    <img src="/work/fliz/fliz-set-discount.png" alt="La pantalla Set Discount de FLIZpay: controles separados para el descuento de primera compra y el estándar con campos de porcentaje y toggles, y una vista previa en vivo de la oferta que ve el cliente" loading="lazy" />
  </span>
  <figcaption>Configurar el descuento como su propia área: primera compra frente a estándar, con una vista previa en vivo antes de publicar.</figcaption>
</figure>

La interfaz llama descuento al porcentaje. El cliente lo recibe como cashback.

El onboarding también cambió. Un tutorial pesado que la gente se saltaba pasó a ser una guía tranquila, paso a paso, con la documentación de Stripe como referencia. Primero wireframes, después el acabado.

<figure class="fig fig--bare fz-shot fz-shot--tall" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Help center · Installation guide</b></span>
    <img src="/work/fliz/fliz-installation-guide.png" alt="La guía de instalación de FLIZpay: un layout de documentación estática, limpio y secuencial, que lleva a un comercio a elegir plataforma, instalar el plugin, generar una API key, configurar un descuento y subir un logo" loading="lazy" />
  </span>
  <figcaption>La guía de instalación: documentación estática y secuencial en vez de un tutorial que nadie terminaba.</figcaption>
</figure>

<p class="note">03 · La app</p>

## La app de FLIZpay: saved offers que nadie encontraba

En la app, el catálogo, las saved offers y los filtros estaban a dos o tres toques de profundidad, sin acceso desde la pantalla de inicio. La mejor razón para abrir la app era lo más difícil de alcanzar. Dibujé el flujo de usuario completo en FigJam para demostrarlo y lo convertí en un ticket. El CEO, el CTO y la design lead lo confirmaron, y traer las ofertas al frente pasó a ser el trabajo.

Mi primera propuesta fue un botón hub. La descarté por una navegación inferior, con ajustes y perfil detrás de un botón de perfil arriba. Las ofertas pasaron a la primera pantalla: chips de categoría, un acceso a las saved offers y una oferta de la semana. El lead engineer llegó a la misma dirección por su cuenta. El recorte más drástico no fue mío: el product manager y el CEO eliminaron por completo de la app el envío y la recepción de dinero.

<div class="fz-gallery" data-fz-gallery>
  <div class="fz-gallery__track" data-fz-track>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-a-bottom-nav.png" alt="App de consumidor concepto A: un homescreen con chips de categoría, una fila de saved offers, una tarjeta de deal of the week y una bottom nav" loading="lazy" /></span><figcaption>Concept A · entradas en la homepage + bottom nav, la dirección que ganó</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-b-hub-button.png" alt="App de consumidor concepto B: un patrón de navegación con un botón de hub central" loading="lazy" /></span><figcaption>Concept B · el botón de hub, mi primera propuesta, la maté yo</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-c-gift-card.png" alt="App de consumidor concepto C: un patrón de navegación tipo mundo de gift cards" loading="lazy" /></span><figcaption>Concept C · mundo de gift cards</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-app-homescreen.png" alt="El homescreen de la app de consumidor con send funds y las ofertas visibles al entrar" loading="lazy" /></span><figcaption>Homescreen · ofertas visibles al entrar</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-deal-of-the-week.png" alt="La tarjeta de deal of the week con un badge de tiempo restante, marcado con una llama para dar urgencia" loading="lazy" /></span><figcaption>Deal of the week · badge de tiempo restante</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-nav-glass.png" alt="La iteración posterior con efecto glass del homescreen de la app: transacciones, prepaid deals y un menú inferior de cristal flotando sobre el contenido" loading="lazy" /></span><figcaption>La iteración glass · donde acabó la dirección</figcaption></figure>
  </div>
  <p class="fz-gallery__hint" aria-hidden="true">Desliza →</p>
</div>

Las señales pequeñas también contaron. Guardar una oferta era un clip, que dice "adjuntar", así que pasó a ser un corazón. La oferta de la semana recibió una llama, porque caduca.

<p class="note">04 · El archivo</p>

## Ordenar el archivo de Figma de FLIZpay

Antes de diseñar nada nuevo, había que poner orden en el archivo. Unas 1.150 capas renombradas con mayúscula solo al inicio, unas 50 cadenas en inglés y alemán corregidas y dos guías escritas, una sobre variables y otra sobre localización, para que el siguiente diseñador no tenga que adivinar.

La identidad acababa de tomar un rumbo nuevo bajo la dirección de la design lead, y ayudé a llevarla a todo el producto, iconos incluidos. También probé builds en TestFlight, hice las pruebas con Clarity y, tras el lanzamiento, abrí más de cinco incidencias de UX sin que nadie me lo pidiera, cada una planteada como un problema de retención o de activación.

<p class="note">Uso de IA</p>

## Uso de IA en FLIZpay

La IA rellenó la matriz de competidores, hizo el grueso del renombrado de capas y redactó las variantes de localización. Gemini generó iconos para el nuevo rumbo de la marca. Yo escribí los briefings, elegí entre los resultados y los revisé uno por uno. Nada de lo que produjo la IA salió sin revisar.

<p class="note">Lo que salió</p>

## Lo que salió a producción en FLIZpay

Todo. Lo que se diseñaba un día solía estar en producción al siguiente. La renovación hizo el panel mucho más claro, hasta en las pistas de primer uso. Lo que no puedo darte es una cifra: me fui en junio y no tengo números que enseñar.

<p class="note">Lo que me enseñó</p>

## Lo que me enseñó FLIZpay

- Nadie cambia por las funciones que todos tienen. El trabajo fue llevar la única diferencia real de la nota al pie al titular.
- Un comercio que ya se ha dado de alta no necesita que le repitan el discurso. Necesita tener el beneficio a mano.
- Aquello en lo que un producto es mejor nunca debería vivir en una fila de los ajustes.
