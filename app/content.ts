export type Tour = {
  id: string;
  eyebrow: string;
  title: string;
  shortDescription: string;
  duration: string;
  image: string;
  alt: string;
  message: string;
};

export const tours: Tour[] = [
  {
    id: 'paris-esencial',
    eyebrow: 'Para una primera vez',
    title: 'París esencial',
    shortDescription:
      'Los grandes clásicos, contados con calma y con los rincones que hacen que la ciudad se sienta tuya.',
    duration: 'Aprox. 1 hora',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85',
    alt: 'Vista de la Torre Eiffel al atardecer',
    message: 'Hola, me interesa el tour París esencial.',
  },
  {
    id: 'paris-de-barrio',
    eyebrow: 'Para mirar diferente',
    title: 'París de barrio',
    shortDescription:
      'Calles tranquilas, pequeñas historias y esa sensación de haber encontrado un secreto.',
    duration: 'Aprox. 1 hora',
    image:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85',
    alt: 'Calle parisina con edificios clásicos',
    message: 'Hola, me interesa el tour París de barrio.',
  },
  {
    id: 'dulce-paris',
    eyebrow: 'Para saborear la ciudad',
    title: 'Dulce París',
    shortDescription:
      'Una ruta breve entre vitrinas, cafés y pequeñas pausas dulces. París también se prueba.',
    duration: 'Aprox. 1 hora',
    image:
      'https://images.unsplash.com/photo-1550340499-a6c60fc8287c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Café y bollería sobre una mesa parisina',
    message: 'Hola, me interesa el tour Dulce París.',
  },
];

export const gallery = [
  {
    image:
      'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?auto=format&fit=crop&w=1000&q=85',
    alt: 'Terraza de café en París',
  },
  {
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85',
    alt: 'Torre Eiffel entre árboles',
  },
  {
    image:
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1000&q=85',
    alt: 'Río Sena y Torre Eiffel',
  },
  {
    image:
      'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&w=1000&q=85',
    alt: 'Puerta clásica en una calle parisina',
  },
];

export const faqs = [
  {
    question: '¿Los tours son privados?',
    answer:
      'Este prototipo asume grupos pequeños y un trato cercano. La modalidad final se confirma cuando se definan los tours reales.',
  },
  {
    question: '¿Cuánto cuesta cada tour?',
    answer:
      'Los precios todavía están por confirmar. Por eso el MVP invita a consultar por WhatsApp.',
  },
  {
    question: '¿Podemos pedir un recorrido a medida?',
    answer:
      'Es una posibilidad prevista para la siguiente etapa. Escribinos y contanos qué te gustaría descubrir.',
  },
];
