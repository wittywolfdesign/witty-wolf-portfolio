---
title: "Una empresa de muebles que no quiso un catálogo"
client: "Human Office"
clientLocation: "Terborg (NL)"
tagline: "Una empresa de muebles que no quiso un catálogo"
summary: "El dueño necesitaba una web de catálogo y no quería tenerla. Investigué, diseñé y construí la web que resulta de ambas cosas."
year: "2026"
publishDate: "2026-12-01"
dateModified: "2026-12-30"
role: "Diseño y desarrollo, dirección del proyecto"
discipline: ["Research", "Estrategia", "UX", "UI", "Design system", "Front-end"]
duration: "2,5 meses, del kick-off a producción"
projectStatus: "Construida y en staging, lanzamiento pendiente"
audience: "Arquitectos, compradores del sector público, facility managers y promotores inmobiliarios, en ese orden"
thumb: "/work/human-office/ho-hero-desktop.webp"
accent: "#BE8265"
ink: "#ffffff"
order: 7
featured: false
status: "published"
# HIDDEN: reachable by URL only, in EN, NL and ES. Not in any list, the sitemap,
# llms.txt or schema; noindex, nofollow. To make it public, once Human Office
# has given permission: set hidden to false in all three files.
hidden: true
# TODO MARCO: at launch, replace with https://www.humanoffice.nl/en/ and
# change liveLabel to match.
liveUrl: "https://human-office-v5.vercel.app/en/index.html"
liveLabel: "Verla en staging (en inglés)"
problem: "Human Office restaura mobiliario de oficina en Terborg desde 1999. Su antigua web parecía un catálogo sin nada que enseñar, y la mejor prueba de su trabajo estaba escondida en dos PDF."
outcome: "Dirigí el proyecto desde la investigación hasta el código de producción. La nueva web muestra lo que se puede fabricar en lugar de lo que hay en stock, pone las pruebas en la página y deja que la gente del taller cuente la historia."
metrics:
  - value: "Research → producción"
    label: "Dirigido y construido por una persona en 2,5 meses"
  - value: "Neerlandés e inglés"
    label: "Los dos idiomas en todas las páginas"
  - value: "Sin framework"
    label: "HTML, CSS y JavaScript puros, sin proceso de build"
---

<figure class="fig fig--duo fig--devices">
  <span class="fig__tile"><img src="/work/human-office/ho-hero-desktop.webp" alt="La nueva página de inicio de Human Office en escritorio, en modo oscuro: dos personas en vaqueros a ambos lados de un niño, frente a una montaña de sillas de oficina desechadas, con un gran titular en inglés." width="2000" height="1250" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/human-office/ho-hero-phone.webp" alt="La misma página de inicio en un móvil: la montaña de sillas ocupa la parte superior de la pantalla, el titular queda debajo y a la derecha hay una pestaña para ver el interior." width="780" height="1688" loading="lazy" /></span>
</figure>

<p class="note">01 · El encargo</p>

## El encargo

Sobre el papel, el encargo era una web nueva. En el kick-off, el 17 de agosto de 2026, el dueño explicó que necesitaba una web de catálogo y que no quería tenerla. Human Office no vende stock. En sus naves hay materia prima y cada pieza se hace por encargo.

La web antigua no mostraba nada de esto. Las pruebas de que restaurar es mejor que comprar nuevo existían, pero solo en PDF para descargar.

<p class="note">02 · Lo que cambió Terborg</p>

## Lo que cambió Terborg

Antes de dibujar nada hice un mapa del mercado. Ese primer mapa comparaba qué parte de su oferta enseñan los competidores en internet, y apuntaba a un catálogo.

El 28 de agosto presenté la investigación en Terborg y pasé más de seis horas en el taller y en las naves. Están llenas de muebles y ninguno está terminado. Un catálogo ya era algo que nadie quería. Ahora también era imposible, porque no había nada terminado que fotografiar. La decisión se tomó ese día: ni catálogo ni una web que pudiera acabar siéndolo.

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-positioning-map-v2-en.webp" alt="Mapa de posicionamiento, en inglés: pruebas verificables en el eje vertical, de afirmaciones a pruebas auditadas, y dónde empieza la conversación en el horizontal, de la oferta a la petición. Aparecen diez competidores. Human Office hoy está a la derecha del centro, a media altura. La zona superior derecha está marcada en ámbar como la posición libre." width="2053" height="1235" loading="lazy" />
  <figcaption>El mapa tal como lo redibujé después de la decisión, en inglés. El eje horizontal muestra ahora dónde empieza la conversación: en la oferta o en la petición.</figcaption>
</figure>

La esquina donde un proveedor parte de la petición y además enseña sus pruebas estaba vacía. Esa es la posición que la nueva web tiene que ocupar.

La web tiene cuatro lectores: el arquitecto, el comprador del sector público, el facility manager y el promotor inmobiliario. No tienen rutas separadas. Cada página empieza con la imagen y pocas palabras. Las cifras, la certificación, el plazo de entrega y la llamada a la acción están justo debajo, con el mismo cuidado.

<p class="note">03 · La pregunta al revés</p>

## La pregunta al revés

Si no puedes enseñar el stock, le das la vuelta a la pregunta. El arquitecto dice lo que necesita y Human Office confirma lo que se puede fabricar.

De ahí salió la página de fabricación por encargo: un campo horizontal sin fin de sillas, mesas y telas, todas en el mismo entorno de estudio. Ninguna imagen enlaza a otra página. En cuanto una imagen lleva a una ficha, vuelve a ser un catálogo.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-field-desktop.webp" alt="La página de fabricación por encargo en escritorio con la fila de sillas abierta: una serie horizontal de sillas sueltas, todas sobre el mismo fondo claro de estudio, con botones para pasar a la siguiente categoría y para cerrar la fila." width="2000" height="636" loading="lazy" />
</figure>

El texto necesitó tres rondas. Mis wireframes decían «lo tenemos». Lo cambié por «lo hacemos», y después la persona que escribe los textos de la empresa me corrigió otra vez: el cliente puede pedir, el stock decide lo que es posible.

Para la forma hice construir tres pruebas: una flor, un ramo y una persiana metálica, como las puertas de las naves. Se quedó la persiana. Alguien de Human Office advirtió que quien no se maneja bien con una pantalla la cerraría sin más, así que la simplifiqué. Ahora una fila se abre con un clic, un toque o una tecla.

<p class="note">04 · Las pruebas en la página</p>

## Las pruebas en la página

Los compradores del sector público valoran las ofertas con matrices de puntos. Por eso saqué las cifras de los PDF y las integré en la web. Según el propio análisis de cadena de Human Office, una silla de oficina nueva supone 73 kg de CO₂e y una restaurada, 9. En una mesa de reuniones son 239 frente a 22.

La página dice claramente que el informe es orientativo, y un capítulo trata de lo que no cuadra. Un comprador confía en una página que también enseña dónde las cifras son inciertas.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-chain.webp" alt="El diagrama de la cadena en la web: cuadros verdes para materia prima, producción y transporte llevan a un cofre del tesoro de muebles existentes y a un ciclo de uso en color cobre, con rutas de vuelta para revitalizar, restaurar, dar otro uso y reciclar, junto a botones para cada paso y una breve explicación." width="2000" height="880" loading="lazy" />
</figure>

Cada afirmación lleva su origen en el código. En la versión de prueba, una capa de control las listaba todas, para que cualquiera pudiera ver qué frases seguían sin fuente.

El proceso del taller es un stop-motion que avanza con el scroll: una silla, de desechada a mejor que nueva. Está fotografiado, no renderizado.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="Los ocho pasos del stop-motion de la página de pruebas">
    <span class="fig__tile"><img src="/work/human-office/ho-step-1.webp" alt="Paso 1 de 8 del stop-motion: la silla giratoria azul Innovation C con la tela rota y la espuma a la vista." width="720" height="1010" loading="lazy" /><span class="fig__step">1/8<b>Así llegó</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-2.webp" alt="Paso 2 de 8 del stop-motion: el tapicero, de rodillas junto a la silla tumbada, desatornilla la placa de debajo del asiento." width="720" height="1010" loading="lazy" /><span class="fig__step">2/8<b>Fuera el asiento</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-3.webp" alt="Paso 3 de 8 del stop-motion: el asiento azul está en el suelo junto a la base giratoria desnuda." width="720" height="1010" loading="lazy" /><span class="fig__step">3/8<b>Desmontada</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-4.webp" alt="Paso 4 de 8 del stop-motion: solo queda la base giratoria." width="720" height="1010" loading="lazy" /><span class="fig__step">4/8<b>Lo que se queda</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-5.webp" alt="Paso 5 de 8 del stop-motion: el tapicero coloca el asiento, ahora en bouclé terracota, sobre la base." width="720" height="1010" loading="lazy" /><span class="fig__step">5/8<b>De vuelta a la base</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-6.webp" alt="Paso 6 de 8 del stop-motion: la silla terracota, terminada sobre su base." width="720" height="1010" loading="lazy" /><span class="fig__step">6/8<b>Fijada</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-7.webp" alt="Paso 7 de 8 del stop-motion: la misma silla en tela verde con la base verde." width="720" height="1010" loading="lazy" /><span class="fig__step">7/8<b>Tu color</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-8.webp" alt="Paso 8 de 8 del stop-motion: una mujer sentada en la silla terracota." width="720" height="1010" loading="lazy" /><span class="fig__step">8/8<b>De nuevo en uso</b></span></span>
  </span>
</figure>

<p class="note">05 · Las personas son el modelo</p>

## Las personas son el modelo

La gente del taller no es una historia secundaria. Una página los presenta con su retrato, cada uno con una pieza en la que ha trabajado y una cita.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-coverflow.webp" alt="Los retratos de la gente del taller en escritorio: una fila de personas, cada una con una silla o una pieza en las manos, el retrato central más grande, flechas a ambos lados y debajo una cita de la persona del centro." width="2000" height="535" loading="lazy" />
</figure>

El 23 de noviembre los retratos dejaron de poder deslizarse en un iPhone con la opción «Reducir movimiento» activada. El ajuste había quitado los controles junto con el movimiento. Lo arreglé y lo convertí en norma para toda la web: «Reducir movimiento» apaga lo que se mueve solo, nunca los controles.

<p class="note">06 · De Figma al navegador</p>

## De Figma al navegador

Primero vinieron la investigación, el flujo de usuario y la arquitectura de información, en un solo archivo de Figma. Después, tres variantes de boceto, los wireframes, una versión en fidelidad media y otra en alta.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="La página de inicio en cinco fases, del boceto a la web construida" style="--steps: 5">
    <span class="fig__tile"><img src="/work/human-office/ho-home-1.webp" alt="La página de inicio como boceto, variante B: cuadros grises para las imágenes, un titular que pregunta qué buscas, un campo para la petición y tres cifras pequeñas abajo." width="960" height="1600" loading="lazy" /><span class="fig__step">1/5<b>Boceto</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-2.webp" alt="La página de inicio como wireframe: un hueco para la película con un titular, seguido de bloques de texto que llevan cada uno una etiqueta con su fuente." width="960" height="1600" loading="lazy" /><span class="fig__step">2/5<b>Wireframe</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-3.webp" alt="La página de inicio en fidelidad media: la composición en verde oscuro y crema con la tipografía definitiva, texto provisional y un bloque gris donde irá la imagen." width="960" height="1600" loading="lazy" /><span class="fig__step">3/5<b>Fidelidad media</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-4.webp" alt="La página de inicio en alta fidelidad: la misma composición con la fotografía de dos personas ante una montaña de sillas desechadas, el titular y los textos reales." width="960" height="1600" loading="lazy" /><span class="fig__step">4/5<b>Alta fidelidad</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-5.webp" alt="La página de inicio en la web construida: la misma fotografía con el titular, seguida de una mujer que trabaja en una silla restaurada junto al texto sobre por qué existe la empresa." width="960" height="1600" loading="lazy" /><span class="fig__step">5/5<b>Web construida</b></span></span>
  </span>
  <figcaption>La parte superior de la página de inicio en cada fase, en inglés. Las cuatro primeras salen del archivo de Figma y la última es la web construida.</figcaption>
</figure>

En mi propia propuesta, los textos y las imágenes definitivos llegaban antes de construir. Le di la vuelta. Escribí yo mismo un primer borrador de los textos y empecé a construir enseguida, porque es más fácil recortar algo que existe que imaginar lo que falta. En septiembre el cliente aprobó el diseño sobre esa versión de prueba. Desde entonces, todos los cambios se hicieron en el navegador.

Claude Code escribió el código y la mayoría de los scripts que miden el resultado. Yo decidí qué se construía, elegí entre variantes y valoré cada cambio en la web. Tres rondas muestran cómo fue.

**Una página de inicio que contaba su historia dos veces.** Era larga porque estaba construida por duplicado. La rehíce en torno a las rutas hacia el resto de la web y, a 1440 de ancho, pasó de 7.737 px a 3.041 px.

**Una sola retícula para toda la web.** Había bloques de texto que no coincidían con las líneas de las columnas. En un día toda la web pasó a una sola retícula, de 2.209 desviaciones a una.

**El borde gris.** Cuatro variantes de color del stop-motion mostraban una línea oscura tenue alrededor de la silla blanca, resto de la silla marrón a partir de la cual se había recoloreado. Reparé los bordes y escribí una comprobación que ahora se aplica a cada nueva imagen recortada.

<figure class="fig fig--duo fig--compare fig--paper fig--pin">
  <span class="fig__tile"><img src="/work/human-office/ho-edge-before.webp" alt="Antes de reparar el borde, fotograma 15 del stop-motion sobre fondo crema: la silla blanca entera y tres ampliaciones de su contorno con una fina línea oscura en el borde." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Antes</b></span></span>
  <span class="fig__tile"><img src="/work/human-office/ho-edge-after.webp" alt="Después de reparar el borde, el mismo fotograma y las mismas tres ampliaciones: la línea oscura ha desaparecido y el borde se funde limpiamente con el fondo." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Después</b></span></span>
</figure>

La mayoría de mis normas de trabajo existen porque algo salió mal una vez. A mediados de septiembre apareció en la web una frase que nadie había aportado. La encontré el 29 de septiembre y la quité. Desde entonces no se añade nada a modo de explicación. Dos veces se dio por bueno un resultado que una ronda posterior desmintió, así que compruebo cada cambio yo mismo en la web.

La web funciona con HTML, CSS y JavaScript puros. Una web que una empresa pequeña va a conservar durante años no debería depender de una tecnología que envejece más rápido que sus muebles. Después la llevé de vuelta a Figma: un design system con variables, una biblioteca de componentes y todas las páginas en tamaño de escritorio, tableta y móvil.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-figma-hifi-en.webp" alt="Vista general de la página de alta fidelidad en Figma: ocho secciones una junto a otra, de inicio y proyectos a pruebas, diario y contacto, cada una con las pantallas en inglés en tamaño de escritorio, tableta y móvil." width="2728" height="940" loading="lazy" />
</figure>

<p class="note">07 · En qué punto está</p>

## En qué punto está

La web está construida y funciona en staging. El cliente la está revisando antes de que sustituya a la actual humanoffice.nl. Todavía no hay cifras de visitas, porque no está publicada. Las añadiré cuando haya suficientes para decir algo.

Lo que hay hoy: todas las páginas en neerlandés e inglés, once proyectos, las cifras del análisis de cadena con su fuente y la gente del taller con un retrato y una cita.

Parte del resultado es lo que dejé fuera. No hay logotipo nuevo ni CMS ni versión en alemán. Las ideas que no encajaban pasaron a una lista para una segunda fase.

<div class="stats">
  <div><span>En staging</span><span>noviembre de 2026</span></div>
  <div><span>Publicación</span><span>fecha por confirmar</span></div>
</div>

<p class="note">08 · Lo que haría de otra forma</p>

## Lo que haría de otra forma

La web no se ha probado con las personas para las que está hecha. Ningún arquitecto ni comprador la ha usado delante de mí. Lo que sí tuve fueron las reacciones de la gente de Human Office a cada versión y las de un amigo con su primer smartphone. Muchas de las indicaciones de la web existen gracias a él.

Esperaba que la fotografía fuera el cuello de botella y que los textos fueran fáciles. Fue al revés. Mi primera petición de textos era probablemente demasiado abierta para empezar. Cuando escribí yo mismo un borrador completo, ya había algo sobre lo que opinar.

El estudio improvisado para las sillas fue idea mía, y el resultado no estaba a la altura de los muebles. Volví a hacer las sillas.

## Créditos

- Fotografía: por encargo de Human Office
- Textos: Human Office, con borradores míos
- Investigación, estrategia, diseño, desarrollo y dirección del proyecto: Marco Ramos Steinfort, Witty Wolf Design
