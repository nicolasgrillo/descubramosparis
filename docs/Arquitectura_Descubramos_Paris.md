# Descubramos París — Arquitectura y operación del sitio

**Fecha de revisión de precios y límites:** 18 de octubre de 2026  
**Estado:** decisiones de arquitectura acordadas para el MVP; pendientes de contenido y configuración listados al final.

## 1. Resumen

Descubramos París tendrá un sitio público generado como archivos estáticos con **Next.js, React, TypeScript y Tailwind CSS**, publicado en **Cloudflare Pages**. El contenido se administrará en **Sanity Studio**. Sanity alojará el CMS, los documentos de contenido y los archivos multimedia, y expondrá una API que el proceso de compilación consulta para generar la web.

No se necesita una API propia ni un servidor Node permanente para el MVP. La API de Sanity se usa durante la compilación. Cuando la clienta publica contenido, un webhook de Sanity solicita una nueva compilación a Cloudflare Pages. Los visitantes reciben las páginas ya generadas.

El plan inicial previsto es gratuito mientras el proyecto permanezca dentro de las cuotas aplicables. La clienta paga directamente el dominio y es titular de las cuentas y servicios. El coste de desarrollo del MVP se considera **0 € de mano de obra**, según las instrucciones del proyecto.

### ¿El sitio necesita una API propia?

No para este alcance. El frontend consulta la API de Sanity **durante la compilación** para obtener los tours y demás contenido publicado. El resultado es HTML, CSS, JavaScript y recursos estáticos desplegados en Cloudflare Pages. El navegador no llama a una API propia para cargar cada página.

Sanity sí ofrece una API: es parte del CMS y el Content Lake. No equivale a construir y mantener una API/backend dedicado para la aplicación.

### ¿El Content Lake es almacenamiento? ¿Tiene coste?

Sí. El Content Lake conserva los documentos de contenido estructurado; Sanity almacena y distribuye los archivos mediante su servicio de Assets/CDN. No hay que contratar una base de datos ni un bucket por separado para este MVP. En el plan Free esos recursos vienen con cuotas incluidas; no son ilimitados. Al alcanzar las cuotas del plan gratuito, Sanity bloquea ciertas operaciones hasta el reinicio mensual o el cambio de plan.

## 2. Diagrama de arquitectura

```mermaid
flowchart LR
  Clienta[Clienta / editora]
  Studio[Sanity Studio<br/>alojado por Sanity]
  Lake[Sanity Content Lake<br/>documentos publicados y borradores]
  API[Sanity API / Content API]
  Assets[Sanity Assets + CDN<br/>imágenes y transformaciones]
  Hook[Webhook de Sanity<br/>solo eventos publicados]
  DeployHook[Cloudflare Pages Deploy Hook]
  GitHub[GitHub<br/>repositorio del sitio]
  Build[Cloudflare Pages<br/>compilación Next.js estática]
  Site[Cloudflare Pages<br/>sitio publicado]
  Visitor[Visitantes]
  Dev[Desarrollador]

  Clienta -->|edita y publica| Studio
  Studio <-->|lectura y escritura autenticadas| Lake
  Lake --> API
  Lake --> Assets
  Lake -->|publicar, actualizar o retirar| Hook
  Hook -->|POST con URL secreta| DeployHook
  DeployHook --> Build
  Dev -->|cambios de código| GitHub
  GitHub -->|push a rama de producción| Build
  Build -->|consulta contenido publicado| API
  Build -->|genera archivos estáticos| Site
  Visitor -->|HTML, CSS y JavaScript| Site
  Visitor -->|imágenes optimizadas| Assets
```

## 3. Qué ocurre al publicar

1. La clienta accede al Studio, alojado por Sanity en una dirección del tipo `descubramos-paris.sanity.studio`.
2. Edita un tour, una página o una imagen. Los borradores se guardan en Sanity y no se muestran en el sitio público.
3. Al pulsar **Publicar**, el documento publicado se guarda en el Content Lake. El contenido público puede consultarse mediante la API.
4. El webhook configurado para el dataset de producción envía una petición a la URL privada del Deploy Hook de Cloudflare Pages. Se filtra para reaccionar solo a los cambios publicados que afectan al sitio.
5. Cloudflare obtiene el código desde la rama de producción de GitHub, instala las dependencias y ejecuta la compilación de Next.js.
6. Durante esa compilación, Next.js consulta Sanity y crea las páginas de tours y demás rutas en el directorio `out`.
7. Cloudflare publica la nueva versión. Si la compilación falla, la última versión correcta seguirá siendo la publicada; el contenido nuevo no aparecerá hasta que una compilación posterior termine correctamente.

Los cambios de código siguen una ruta paralela: el desarrollador sube cambios a GitHub y Cloudflare Pages despliega automáticamente. Se pueden usar despliegues de vista previa para revisar cambios antes de incorporarlos a la rama de producción.

## 4. Componentes y responsabilidades

| Componente | Función | Responsable principal |
|---|---|---|
| Next.js, React, TypeScript y Tailwind CSS | Interfaz móvil, páginas, navegación, SEO técnico y generación estática | Desarrollador |
| GitHub | Repositorio, historial de cambios y colaboración | Clienta como titular; desarrollador como colaborador |
| Cloudflare Pages | Compilar y servir la web estática, despliegues automáticos y dominio | Clienta como titular de la cuenta; desarrollador configura |
| Sanity Studio | Panel web para crear, revisar y publicar tours y contenido | Clienta administra el contenido |
| Sanity Content Lake y API | Guardar y consultar documentos publicados y borradores | Sanity como proveedor; proyecto a nombre de la clienta |
| Sanity Assets/CDN | Guardar, transformar y entregar imágenes y otros archivos | Sanity como proveedor; proyecto a nombre de la clienta |
| Dominio | Dirección pública de la web y DNS | Clienta compra, paga y conserva la titularidad |

**La cuenta y el método de pago de cada servicio quedan a nombre de la clienta.** El desarrollador recibe solo el acceso necesario durante la implementación y el mantenimiento acordado. Las contraseñas no se comparten; se invitan cuentas individuales. Se recomienda habilitar autenticación multifactor.

## 5. Costes estimados y cuotas que revisar

Precios y cuotas consultados en fuentes oficiales el **18 de octubre de 2026**. Pueden cambiar; las tarifas de Sanity se muestran en USD y el importe final puede variar por impuestos, cambio de moneda o país de facturación.

| Servicio | Coste inicial previsto | Cuotas o condiciones relevantes |
|---|---:|---|
| GitHub Free | 0 USD/mes | Repositorios públicos y privados ilimitados. El build se ejecuta en Cloudflare, así que no hace falta consumir minutos de GitHub Actions para desplegar este sitio. |
| Cloudflare Pages Free | 0 USD/mes para el sitio estático | Hasta 500 builds/mes, un build simultáneo, 20.000 archivos por sitio y 25 MiB por archivo; cada build puede durar hasta 20 minutos. Cloudflare indica que las solicitudes estáticas y el ancho de banda de Pages son ilimitados y gratuitos. |
| Sanity Free | 0 USD/mes mientras no se superen las cuotas | La tabla vigente muestra 10.000 documentos, 2.000 atributos únicos, 1 millón de solicitudes API CDN/mes, 250.000 solicitudes API/mes, 100 GB de Assets y 100 GB de transferencia/mes. Incluye 2 datasets públicos y 20 usuarios, pero solo los roles Administrador y Viewer. El plan gratuito no aplica cargos por exceso: al llegar a ciertas cuotas puede bloquear solicitudes o nuevas cargas hasta el reinicio del mes o una actualización. |
| Sanity Growth, si se necesita un rol Editor | 15 USD por asiento/mes | El rol Editor está disponible en Growth. Los usuarios con rol Viewer no consumen un asiento de pago. Si el desarrollador también necesita un rol de pago, puede sumarse otro asiento. Confirmar el número de asientos y el precio en la cuenta antes de contratar. |
| Dominio .fr, referencia de OVHcloud España | 8,46 €/año, IVA incluido, primer año | La página consultada indica renovación a 9,43 €/año, IVA incluido. El dominio se paga directamente por la clienta. El nombre y el registrador definitivos aún están pendientes. |
| Dominio .com, referencia de OVHcloud España | 9,67 €/año, IVA incluido, primer año | La página consultada indica renovación a 16,32 €/año, IVA incluido. El precio cambia según registrador, disponibilidad y promoción; comprobar renovación antes de comprar. Los importes con IVA pueden variar según país de facturación. |

### Escenarios de coste recurrente

- **Mínimo:** 0 USD/mes en hosting, repositorio y Sanity Free, más la renovación anual del dominio. En Sanity Free la clienta tendría que usar el rol Administrador para editar contenido; ese rol también permite gestionar la configuración del proyecto.
- **Acceso editorial con permisos acotados:** Sanity Growth a 15 USD/mes por cada asiento Editor/Developer que se necesite, más el dominio anual. Este coste compra acceso con menos privilegios que Administrador. Un Viewer puede ser gratuito, pero no es el rol para editar contenido.
- **Exceso de cuotas:** no presupuestado para el MVP. En Sanity Growth pueden aplicar cargos por uso superior a las cuotas incluidas; en Sanity Free algunas funciones dejan de estar disponibles al alcanzar el límite. En Cloudflare, el límite actual de Pages Free es de 500 builds al mes.

No se contempla una API, base de datos, autenticación propia, sistema de reservas, pagos online ni otro servicio con coste mensual.

## 6. Configuración prevista, paso a paso

1. **Abrir las cuentas a nombre de la clienta.** Crear o elegir las cuentas de GitHub, Cloudflare y Sanity con un correo que ella controle. Activar autenticación multifactor y guardar métodos de recuperación.
2. **Crear el repositorio.** Mantenerlo privado inicialmente salvo decisión distinta. Acordar la rama de producción, normalmente `main`, e invitar al desarrollador como colaborador.
3. **Crear el proyecto de Sanity.** Crear el dataset de producción y definir tipos de contenido iniciales: tours, información de la guía, FAQ, testimonios y galería, según el contenido real confirmado. La estructura del Studio y sus esquemas se versionan junto con el código del proyecto.
4. **Elegir permisos y plan de Sanity.** Confirmar si la clienta acepta el rol Administrador del plan Free o si prefiere un rol Editor de Growth. No incluir datos privados de visitantes en un dataset público.
5. **Desplegar Sanity Studio.** Publicarlo en un subdominio `*.sanity.studio`. El acceso al panel exige iniciar sesión; la dirección pública del Studio no hace público el contenido privado.
6. **Conectar GitHub con Cloudflare Pages.** Importar el repositorio, elegir Next.js Static HTML Export, usar `npx next build` y el directorio de salida `out`. El proyecto debe configurar Next.js con `output: 'export'`.
7. **Conectar la lectura de contenido.** Durante el build, consultar únicamente los documentos publicados. Si el dataset es público, evitar tokens de escritura y no exponer secretos. Si por alguna razón el dataset es privado, guardar el token de solo lectura como variable secreta de build y comprobar que no se incorpore al JavaScript público.
8. **Configurar las imágenes.** Usar las URLs transformadas de Sanity Assets para servir tamaños adecuados a móvil y escritorio. La optimización de imágenes por defecto de Next.js requiere un servidor y no funciona con la exportación estática; por eso se usaría el pipeline de imágenes de Sanity.
9. **Configurar el Deploy Hook.** Crear el hook en Cloudflare Pages y pegar su URL en un webhook de Sanity. Filtrar por el dataset de producción y por documentos relevantes. No disparar builds por cada borrador o edición intermedia. La URL del hook funciona como credencial y debe guardarse como secreto.
10. **Conectar el dominio.** La clienta compra el dominio. Para un dominio raíz como `ejemplo.fr`, Cloudflare requiere que la zona del dominio esté en esa cuenta y que los nameservers apunten a Cloudflare. Para ciertos subdominios puede bastar un registro CNAME. Decidir dominio canónico y redirección entre `www` y raíz antes de publicar.
11. **Entregar y documentar el uso.** Explicar cómo editar, previsualizar y publicar contenido; quién recibe avisos de build fallido; cómo recuperar el acceso y cómo pedir cambios de código.

## 7. Límites funcionales de la exportación estática

- Las páginas se generan durante el build. Crear o cambiar un tour requiere una nueva compilación; el webhook automatiza ese paso.
- Las rutas de tours se generan a partir de los slugs existentes al compilar. Una publicación correcta debe incluir el slug y los campos requeridos.
- No se incluyen funciones que necesiten un servidor en ejecución: API Routes, Server Actions, SSR, Middleware, ISR, modo borrador en el frontend público, sesiones o lógica con cookies del lado servidor.
- No se implementa un formulario que envíe datos a la web. Los CTA dirigen a WhatsApp, email e Instagram; los mensajes de WhatsApp pueden venir precompletados con el nombre del tour.
- El componente `next/image` no puede usar su optimizador predeterminado sin un servidor. Las imágenes se transforman con Sanity y se solicitan desde el CDN de assets.
- Si en el futuro hacen falta reservas, pagos, disponibilidad en tiempo real, formularios que guarden consultas o páginas personalizadas por visitante, habrá que añadir un servicio backend o migrar a una modalidad de ejecución dinámica y revisar costes.

## 8. Riesgos y mitigaciones

| Riesgo | Efecto | Mitigación prevista |
|---|---|---|
| Plan Free de Sanity solo ofrece roles Administrador y Viewer | La clienta puede tener que recibir permisos amplios para editar | Acordar permisos antes de invitar usuarios; si se necesita Editor, presupuestar Growth por asiento. |
| Alcanzar límites de Sanity Free | La API o CDN puede quedar bloqueada; no se podrán cargar nuevos assets al alcanzar el almacenamiento | Revisar uso mensual, optimizar imágenes y alertas; mantener exportable el contenido y definir quién decidiría una actualización de plan. |
| Cada publicación puede activar un build | Muchas ediciones/publicaciones pueden consumir los 500 builds mensuales de Cloudflare Free | Filtrar el webhook para documentos publicados que afecten al sitio; agrupar cambios cuando sea posible. |
| Se filtra la URL del Deploy Hook | Cualquier persona con la URL puede iniciar un build | Tratarla como secreto, limitar el webhook en Sanity a producción y regenerarla si se expone. Cloudflare indica que el hook no requiere autenticación adicional. |
| Build fallido o API temporalmente no disponible | El contenido recién publicado no llega al sitio | La última versión correcta permanece visible; revisar los logs de Cloudflare y volver a lanzar el build una vez resuelto el error. |
| Imágenes servidas desde Sanity CDN | El sitio depende de la disponibilidad del CDN y consume la cuota de transferencia de Sanity | Comprimir y transformar imágenes; revisar ancho de banda. Si se requiere más independencia, estudiar copiar imágenes generadas durante el build al hosting estático. |
| Dataset público | El contenido publicado puede leerse por API | Publicar solo información apta para la web; no guardar datos personales de clientes ni borradores confidenciales en el conjunto público. |
| DNS del dominio mal configurado | El dominio propio puede no resolver o mostrar errores TLS | Asociar primero el dominio al proyecto Pages y seguir el flujo de DNS recomendado; documentar quién controla nameservers y renovación. |
| Uso del plan gratuito en una web comercial | La oferta gratuita no incluye un SLA empresarial | Confirmar que la tolerancia a interrupciones y el soporte del plan gratuito son adecuados para la clienta; reevaluar si la web pasa a ser crítica para el negocio. |

## 9. Decisiones acordadas

- **Stack web:** Next.js, React, TypeScript y Tailwind CSS.
- **Renderizado y hosting:** exportación estática de Next.js desplegada en Cloudflare Pages.
- **CMS y acceso de la clienta:** Sanity Studio, alojado por Sanity.
- **Datos y medios:** Sanity Content Lake/API para contenido y Sanity Assets/CDN para imágenes y archivos.
- **Publicación:** webhook de Sanity hacia Cloudflare Pages Deploy Hook para reconstruir al publicar contenido.
- **Código y despliegue:** GitHub como repositorio; despliegues automáticos de Pages al actualizar la rama de producción.
- **Coste objetivo:** mantener hosting y servicios en planes gratuitos si las cuotas y permisos sirven para el MVP; la clienta compra y paga su dominio directamente.
- **Titularidad:** cuentas, dominio, datos y facturación bajo control de la clienta; accesos individuales delegados.
- **Alcance que se mantiene excluido:** backend propio, API de negocio, base de datos separada, login de visitantes, reservas, calendario, pagos, formularios con almacenamiento, CRM y newsletter.

### Cambio frente al archivo de instrucciones base

El archivo `sources/DescubramosParisInstrucciones.txt` indica inicialmente no crear CMS ni panel administrativo para el MVP. La decisión posterior de esta conversación incorpora **Sanity Studio y su Content Lake** para cubrir la necesidad de que la clienta administre el contenido. Esa es una actualización deliberada del alcance; las demás exclusiones del MVP siguen vigentes.

## 10. Supuestos y decisiones pendientes

### Supuestos para esta arquitectura

- El sitio es una guía de una persona y una ciudad, con tours informativos y consultas por WhatsApp/email/Instagram, sin transacciones.
- El contenido puede ser público y no contiene datos de clientes.
- El volumen esperado permite regenerar el sitio tras cada publicación relevante.
- Las imágenes se sirven inicialmente desde Sanity CDN con transformaciones; no se duplica su almacenamiento en Cloudflare.
- Existe acceso a un repositorio GitHub y el desarrollador será invitado como colaborador.

### Confirmar con la clienta antes de la configuración

- Nombre y extensión del dominio; preferencia por `.fr`, `.com` u otra extensión y decisión sobre `www`.
- Quién será el contacto y titular de las cuentas de GitHub, Cloudflare, Sanity y registrador del dominio.
- Si la clienta acepta ser Administradora del proyecto Sanity en el plan gratuito o prefiere un rol Editor de pago.
- Número de usuarios que realmente necesitan editar y número de desarrolladores que requieren acceso a Sanity.
- Idiomas del sitio y del contenido; la guía de instrucciones marca la audiencia e idiomas como pendientes.
- Cantidad de tours, duración y textos reales, categorías, tours personalizados y frecuencia de publicación.
- Logo, colores, tipografías, fotografías, derechos de uso, biografía y tono final de marca.
- Número de WhatsApp, email de contacto, Instagram y demás redes definitivas.
- FAQ, testimonios y galerías aprobados.
- Responsable de revisar avisos de despliegue fallido, cambios de facturación y renovación del dominio.
- Requisitos de privacidad, avisos legales, cookies y analítica. No se añaden analítica ni cookies no esenciales sin una decisión expresa.

## 11. Referencias oficiales consultadas

### Infraestructura y dominio

- [Límites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) — builds, duración, cantidad de archivos, tamaño máximo y dominios.
- [Guía de Next.js estático en Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) — preset, comando `npx next build` y directorio `out`.
- [Integración de Cloudflare Pages con GitHub](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) — despliegue automático al subir cambios y vistas previas.
- [Deploy Hooks de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) — webhook para CMS, método POST y cuidado de la URL secreta.
- [Dominios personalizados en Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/) — configuración de dominio raíz y subdominios.
- [Precios de Pages Functions](https://developers.cloudflare.com/pages/functions/pricing/) — las solicitudes estáticas de Pages son gratuitas e ilimitadas; las Functions se cobran según el plan Workers.
- [Página de producto y precios de Cloudflare Pages](https://pages.cloudflare.com/) — plan Free y sus prestaciones públicas.
- [Planes de Cloudflare](https://www.cloudflare.com/plans/) — plan Free a 0 USD/mes.
- [Planes y precios de GitHub](https://github.com/pricing) — GitHub Free y repositorios privados/públicos.
- [Precio de dominios .fr en OVHcloud España](https://www.ovhcloud.com/es-es/domains/tld/fr/) y [precios .com y otras extensiones](https://www.ovhcloud.com/es-es/domains/) — registro, promociones y renovación.

### Sanity y Next.js

- [Precios de Sanity](https://www.sanity.io/pricing) — cuotas por plan, asientos, roles y costes de Growth.
- [Planes y pagos de Sanity](https://www.sanity.io/docs/platform-management/plans-and-payments) — medición mensual, ausencia de sobrecostes en Free y bloqueo al alcanzar cuotas.
- [Límites técnicos de Content Lake](https://www.sanity.io/docs/content-lake/technical-limits) — documentos, atributos y límites de API.
- [Hosting y despliegue de Sanity Studio](https://www.sanity.io/docs/studio/deployment) — Studio alojado en `*.sanity.studio` y acceso autenticado.
- [Webhooks GROQ de Sanity](https://www.sanity.io/docs/content-lake/webhooks) — filtros de documentos, publicaciones y borradores.
- [CDN de assets de Sanity](https://www.sanity.io/docs/apis-and-sdks/asset-cdn) y [transformaciones de imágenes](https://www.sanity.io/docs/content-lake/image-urls) — entrega y optimización de imágenes.
- [Exportación estática de Next.js](https://nextjs.org/docs/app/guides/static-exports) — salida estática y funciones de servidor no compatibles.

---

Este documento describe la arquitectura propuesta y la preparación necesaria. **No se ha creado código ni configurado ninguna cuenta, webhook, dominio o infraestructura.**
