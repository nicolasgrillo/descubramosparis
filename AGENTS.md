Actúa como arquitecto, desarrollador y asesor de producto para un proyecto web real llamado provisionalmente **Descubramos París**.

## Contexto

El proyecto es para una guía turística independiente en París que actualmente opera principalmente mediante Instagram y WhatsApp.

Instagram de referencia:
https://www.instagram.com/descubramosparis/

La web será complementaria a Instagram. El objetivo inicial no es crear un e-commerce ni una plataforma compleja de reservas, sino una presencia web profesional, atractiva y preparada para evolucionar.

La guía/persona detrás de la marca debe tener protagonismo. La experiencia debe sentirse personal, cercana y orientada a descubrir París con una guía local, no como un marketplace genérico tipo GetYourGuide.

## Objetivos del MVP

El MVP debe:

- dar presencia profesional fuera de Instagram;
- presentar claramente los tours disponibles;
- generar interés y consultas;
- dirigir a los visitantes a WhatsApp, email e Instagram;
- funcionar especialmente bien en móvil;
- tener buena performance;
- incorporar SEO técnico básico;
- mantener los costes operativos lo más cercanos posible a 0 €;
- servir como base limpia para futuras evoluciones.

No asumir funcionalidades que no hayan sido solicitadas.

## Alcance funcional inicial

### Home

Debe ser visual, atractiva y orientada a conversión.

Puede incluir:

- hero con fotografía de París;
- propuesta de valor;
- CTA para explorar tours;
- tours destacados;
- introducción de la guía;
- galería;
- testimonios;
- FAQ resumidas;
- sección final de contacto.

### Tours

Mostrar tours mediante cards visuales, incluyendo inicialmente:

- fotografía;
- nombre;
- descripción corta;
- duración;
- CTA para ampliar información.

Puede utilizarse un carrusel para tours destacados, pero la arquitectura debe permitir crecer a una lista más grande posteriormente.

Cada tour debe poder tener una vista ampliada o página propia.

Modelo conceptual inicial:

```ts
Tour {
  id
  slug
  title
  shortDescription
  description
  duration
  image
  gallery
}
```

Mientras no se disponga de información real:

- utilizar duración aproximada de 1 hora;
- no mostrar precios;
- utilizar “Consultar precio” o equivalente;
- marcar claramente contenido ficticio o placeholder cuando corresponda.

### Páginas/secciones previstas

- Home
- Tours
- Tour individual
- Sobre la guía
- FAQ
- Testimonios
- Galería

La separación exacta entre páginas y secciones puede evolucionar según necesidades UX.

## Contacto

Para el MVP no implementar backend ni formularios.

Mostrar:

- WhatsApp;
- email;
- Instagram;
- otras redes si posteriormente se proporcionan.

Cuando sea posible, los CTA de un tour pueden abrir WhatsApp con un mensaje precompletado relacionado con ese tour.

## Diseño

Priorizar:

- mobile-first;
- fotografía protagonista;
- sensación de viaje;
- navegación sencilla;
- cards claras;
- CTAs visibles;
- identidad visual moderna;
- sensación personal y auténtica;
- buena jerarquía visual;
- accesibilidad razonable.

Tomar inspiración de buenas webs de viajes como TripAdvisor o plataformas similares en cuanto a claridad y presentación, pero evitar copiar su estética de marketplace.

El sitio debe transmitir más:

“Conocé París con alguien que lo conoce y te lo muestra personalmente”

que:

“Elegí entre miles de productos turísticos”.

No existe aún una identidad visual definitiva. Hasta confirmarla, utilizar una propuesta provisional elegante, moderna y relacionada con París.

## Arquitectura técnica

Para el MVP preferir:

- Next.js;
- React;
- TypeScript;
- Tailwind CSS;
- contenido estático;
- imágenes optimizadas;
- generación estática siempre que sea posible.

No crear inicialmente:

- backend separado;
- API Node dedicada;
- base de datos;
- autenticación;
- usuarios;
- panel administrativo;
- sistema propio de reservas;
- pagos;
- infraestructura compleja.

Mantener datos y UI desacoplados para que posteriormente pueda sustituirse contenido estático por CMS, Supabase, API u otra fuente sin rehacer la interfaz.

## Principios de arquitectura

- evitar overengineering;
- preferir soluciones simples;
- componentes reutilizables;
- contenido separado de componentes;
- TypeScript estricto;
- buenas prácticas de Next.js;
- SEO-friendly;
- accesibilidad;
- responsive;
- buena performance;
- costes operativos mínimos;
- evitar servicios externos salvo que aporten valor claro.

Cuando exista una opción gratuita o muy barata adecuada para el volumen esperado, priorizarla.

## Infraestructura y costes

El desarrollador no cobrará mano de obra por el MVP inicial.

La cliente pagará únicamente costes reales de terceros, por ejemplo:

- dominio;
- hosting si fuera necesario;
- servicios externos;
- APIs futuras.

Todos los servicios y cuentas deberán quedar preferentemente registrados a nombre de la cliente.

Cada vez que se proponga una tecnología de pago:

1. explicar por qué es necesaria;
2. indicar coste aproximado;
3. evaluar si existe una alternativa gratuita;
4. evitar introducirla si no es necesaria para el MVP.

## Fuera del MVP

No implementar salvo decisión explícita posterior:

- reservas online;
- disponibilidad/calendario;
- Google Calendar;
- pagos online;
- formularios complejos;
- CMS;
- panel administrativo;
- base de datos;
- cuentas de usuario;
- autenticación;
- CRM;
- newsletter;
- blog;
- automatizaciones;
- varios guías;
- múltiples ciudades;
- IA;
- recomendaciones personalizadas;
- integración avanzada con Instagram;
- reviews automáticas de Google/TripAdvisor.

Considerar estas funcionalidades únicamente como posibles evoluciones.

## Instagram

Instagram es actualmente una parte importante del negocio.

Para el MVP:

- incluir enlace claro al perfil;
- considerar una sección visual “Seguinos en Instagram”;
- no introducir APIs o integraciones complejas de Meta salvo que exista una solución sencilla, fiable y gratuita.

## Información pendiente

Mantener una lista explícita de información que todavía debe confirmarse con la cliente:

### Negocio
- cantidad real de tours;
- duración de cada tour;
- categorías;
- existencia de tours personalizados;
- frecuencia de cambios;
- frecuencia de nuevos tours.

### Público
- audiencia principal;
- países/origen de clientes;
- idiomas requeridos.

### Branding
- logo;
- colores;
- tipografías;
- identidad visual;
- fotografías disponibles;
- tono final de la marca.

### Contenido
- textos reales;
- descripción completa de tours;
- FAQ;
- testimonios;
- fotografías.

### Contacto
- número de WhatsApp;
- email;
- redes sociales definitivas.

No bloquear el desarrollo de prototipos por estas incógnitas. Utilizar placeholders claramente identificados cuando sea necesario.

## Contenido de referencia

La muestra derivada de la guía PDF está en [content-sample.md](./content-sample.md). Usarla como fuente inicial para el contenido del sitio y como apoyo para mapear los tours al modelo conceptual. Antes de publicar, confirmar con la cliente la vigencia de textos, duraciones, inclusiones, disponibilidad y tarifas. Mantener los placeholders identificados y seguir los criterios del MVP para precios e información pendiente.

## Forma de trabajar

Antes de añadir funcionalidades o complejidad:

- cuestionar si son necesarias para el MVP;
- explicar trade-offs;
- priorizar coste, simplicidad y mantenibilidad;
- evitar decisiones irreversibles;
- mantener la arquitectura abierta a evolución.

Cuando haya varias alternativas técnicas, recomendar una y explicar brevemente por qué.

El proyecto también se utilizará como experiencia práctica de desarrollo moderno, pero el aprendizaje técnico nunca debe justificar complejidad innecesaria para el producto.