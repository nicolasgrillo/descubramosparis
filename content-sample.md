# Muestra de contenido: Descubramos París

> Documento de referencia editorial basado en la transcripción de la guía PDF recibida. Los números de página corresponden a la paginación del PDF. El contenido no está conectado a la interfaz ni constituye aprobación final para publicar.

## Relación con el MVP

`AGENTS.md` define una web cercana, centrada en Ivana y sus recorridos, con contenido separado de los componentes. Esta muestra organiza información recuperada del PDF para facilitar ese trabajo y propone una entrada compatible con el modelo conceptual `Tour` descrito allí.

El prototipo actual continúa usando el contenido provisional de `app/content.ts`. Antes de trasladar material de esta muestra a la web, confirmar con la cliente la vigencia del texto, las duraciones, inclusiones, disponibilidad y tarifas. Las tarifas del PDF se omiten aquí como contenido de muestra; no mostrarlas en el MVP hasta confirmar los datos. Las fotografías y datos de contacto también deben validarse antes de usarlos.

## Marca y guía

- **Marca:** Descubramos París.
- **Frase de portada:** “¡Tours parisinos!”
- **Instagram que aparece en la guía:** `@descubramosparis`.
- **Guía:** Ivana Gutt, nacida en Bahía Blanca, Argentina. La guía indica que estudió Turismo, trabajó como guía en español e inglés y que en 2024 se convirtió en Guía Oficial de Patrimonio y Monumentos de Francia. (PDF, p. 3)
- **Enfoque sugerido por la fuente:** acompañamiento personal, planificación según el tiempo e intereses del viajero y descubrimiento de París con una guía local. (PDF, p. 4)

## Catálogo encontrado en la guía

Los títulos conservan la numeración y el agrupamiento que aparecen en el PDF. Las salidas a Brujas y Giverny y los servicios adicionales aparecen sin número de tour.

### Tours en París y alrededores

| Tour | Título en la guía | PDF |
|---|---|---:|
| 1 | Centro Histórico de París | p. 5 |
| 2 | Monumental | p. 6 |
| 3 | Montmartre | p. 7 |
| 4 | Tour de la Torre Eiffel con ascenso a la cima | p. 8 |
| 5 | Barrio Latino | p. 9 |
| 6 | Leyendas y misterios de París | p. 10 |
| 7 | Versalles: excursión al Palacio y Jardines | pp. 11–12 |
| 8 | Espectáculo nocturno en Versalles con tour por los jardines | pp. 13–14 |
| 9 | Crucero por el Río Sena | p. 15 |
| 10 | La moda en París | p. 16 |
| — | Tour privado a Brujas, un día entero | pp. 18–19 |
| — | Giverny: la casa de Claude Monet | p. 20 |
| 11 | Museo del Louvre | pp. 22–23 |
| 12 | Museo de Orsay | p. 24 |
| 13 | Ópera Garnier | p. 25 |

### Servicios adicionales

- Gestión de entradas a museos y monumentos (p. 26).
- Sesión de fotos profesional (p. 27).
- Tours en transporte privado (p. 28).
- Transfer privado (p. 29).

## Ejemplo de contenido para `Tour`

### Centro Histórico de París

- **id:** `centro-historico-paris`
- **slug:** `centro-historico-paris`
- **title:** Centro Histórico de París
- **shortDescription:** Paseo privado a pie por el París histórico, desde Notre-Dame y la Sainte-Chapelle hasta el Louvre, las Tullerías y Rue de Rivoli.
- **description:** El recorrido comienza en Notre-Dame y continúa por el Palais de Justice, la Sainte-Chapelle, la Conciergerie, el Pont Neuf y el Pont des Arts. Después visita los patios del Louvre, atraviesa el Jardín de las Tullerías y termina en Rue de Rivoli.
- **duration:** Entre 2 h 30 min y 3 h, con búsqueda en el hotel según la guía.
- **image / gallery:** Pendientes de seleccionar y validar fotografías propias.
- **source:** PDF, p. 5.
- **notas para publicación:** La fuente describe el recorrido como una caminata y aclara que las entradas a monumentos no están incluidas. Confirmar esos detalles y la duración antes de publicarlos. Consultar `AGENTS.md` antes de mostrar tarifas.

El texto breve anterior es una síntesis editorial de la guía, no una transcripción literal. La guía también recomienda este paseo como primer contacto con la ciudad y menciona la recogida en el hotel.

## Datos por confirmar antes de publicar

- Textos finales y nombres de los tours.
- Duraciones, inclusiones, exclusiones, recorridos y disponibilidad estacional.
- Tarifas vigentes y condiciones por grupo o edad.
- Fotografías y permisos de uso.
- Datos de contacto definitivos.
