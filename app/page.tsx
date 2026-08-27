import { faqs, gallery, tours } from './content';

const whatsappUrl = (message: string) =>
  `https://wa.me/0000000000?text=${encodeURIComponent(message)}`;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function HomePage() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2200&q=90"
            alt=""
          />
        </div>
        <header className="site-header shell">
          <a className="brand" href="#inicio" aria-label="Descubramos París, inicio">
            <span className="brand-mark">DP</span>
            <span>Descubramos París</span>
          </a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            <a href="#tours">Tours</a>
            <a href="#guia">Tu guía</a>
            <a href="#faq">Preguntas</a>
            <a className="nav-contact" href="#contacto">
              Hablemos <Arrow />
            </a>
          </nav>
        </header>
        <div className="hero-content shell">
          <p className="kicker light-kicker">Prototipo con contenido de muestra</p>
          <p className="eyebrow light-kicker">Guía local · París a tu ritmo</p>
          <h1>París se disfruta mejor cuando alguien te la cuenta.</h1>
          <p className="hero-copy">
            Caminatas cercanas, historias que no aparecen en cualquier mapa y una
            mirada local para que la ciudad se quede con vos.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#tours">
              Ver los tours <Arrow />
            </a>
            <a className="text-link text-link-light" href="#guia">
              Conocé la propuesta <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-footer shell">
          <span>Una experiencia personal en París</span>
          <span className="hero-scroll">Deslizá para descubrir <span aria-hidden="true">↓</span></span>
        </div>
      </section>

      <section className="intro section shell" id="guia">
        <div className="intro-copy">
          <p className="eyebrow">Más que una visita</p>
          <h2>No venís a tachar lugares. Venís a descubrirlos.</h2>
          <p>
            Hay un París de postal y hay otro que aparece cuando bajás el ritmo:
            una calle que te sorprende, una historia que no esperabas, una mesa
            al sol. Esta guía nace para compartir ese segundo París.
          </p>
          <p>
            La idea es simple: sentirte acompañado, orientarte sin apuro y llevarte
            recuerdos que se parezcan a vos.
          </p>
          <a className="text-link" href="#contacto">
            Hablemos de tu viaje <Arrow />
          </a>
        </div>
        <div className="guide-card">
          <div className="guide-photo">
            <img
              src="https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1000&q=85"
              alt="Persona caminando junto a un edificio parisino"
            />
          </div>
          <div className="guide-note">
            <span className="note-label">Tu guía local</span>
            <strong>Una mirada cercana para recorrer París.</strong>
            <span className="note-caption">Nombre y fotos definitivas · pendiente de confirmar</span>
          </div>
        </div>
      </section>

      <section className="tours-section section" id="tours">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Elegí tu próximo paseo</p>
              <h2>Tours para sentir París, no solo verla.</h2>
            </div>
            <p>
              Una selección inicial para este prototipo. Los recorridos, duraciones
              y precios finales se confirman con la guía.
            </p>
          </div>
          <div className="tour-grid">
            {tours.map((tour, index) => (
              <article className={`tour-card tour-card-${index + 1}`} key={tour.id}>
                <div className="tour-image-wrap">
                  <img src={tour.image} alt={tour.alt} />
                  <span className="tour-number">0{index + 1}</span>
                </div>
                <div className="tour-card-body">
                  <p className="tour-eyebrow">{tour.eyebrow}</p>
                  <h3>{tour.title}</h3>
                  <p>{tour.shortDescription}</p>
                  <div className="tour-meta">
                    <span>{tour.duration}</span>
                    <a href={whatsappUrl(tour.message)} target="_blank" rel="noreferrer">
                      Consultar <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mock-note">Contenido de muestra · No se muestran precios hasta confirmar la información real.</p>
        </div>
      </section>

      <section className="manifesto section shell">
        <div className="manifesto-mark">“</div>
        <div>
          <p className="eyebrow">La filosofía</p>
          <blockquote>El mejor recuerdo de París suele empezar con una conversación.</blockquote>
          <p className="manifesto-caption">Pequeños grupos · Tiempo para mirar · Recomendaciones honestas</p>
        </div>
      </section>

      <section className="gallery-section section" id="galeria">
        <div className="shell">
          <div className="section-heading gallery-heading">
            <div>
              <p className="eyebrow">París, en detalle</p>
              <h2>Una ciudad para mirar dos veces.</h2>
            </div>
            <a className="text-link" href="https://www.instagram.com/descubramosparis/" target="_blank" rel="noreferrer">
              Seguinos en Instagram <Arrow />
            </a>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <figure className={`gallery-item gallery-item-${index + 1}`} key={item.image}>
                <img src={item.image} alt={item.alt} />
              </figure>
            ))}
          </div>
          <p className="mock-note">Galería de referencia · Reemplazar por fotografías propias de la guía.</p>
        </div>
      </section>

      <section className="social-proof section shell">
        <div className="section-heading centered-heading">
          <p className="eyebrow">Lo que queremos que pase</p>
          <h2>Que vuelvas con una historia para contar.</h2>
        </div>
        <div className="testimonial-grid">
          {[
            ['“París se sintió mucho más fácil y mucho más nuestra.”', 'Testimonio ficticio · placeholder'],
            ['“Nos llevamos lugares, sabores y una guía que escuchó lo que buscábamos.”', 'Testimonio ficticio · placeholder'],
            ['“La mejor parte fue dejar espacio para las sorpresas.”', 'Testimonio ficticio · placeholder'],
          ].map(([quote, byline]) => (
            <figure className="testimonial" key={quote}>
              <div className="stars" aria-label="5 estrellas">★★★★★</div>
              <blockquote>{quote}</blockquote>
              <figcaption>{byline}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="shell faq-layout">
          <div>
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2>Antes de salir a caminar.</h2>
            <p className="faq-intro">Si tu pregunta no aparece acá, escribinos. Estamos para orientarte.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-photo" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1800&q=85"
            alt=""
          />
        </div>
        <div className="contact-content shell">
          <p className="eyebrow light-kicker">Tu próximo recuerdo empieza acá</p>
          <h2>¿Charlamos sobre tu París?</h2>
          <p>Contanos cuándo venís, qué te gustaría descubrir y armamos algo que tenga sentido para vos.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={whatsappUrl('Hola, quiero descubrir París con ustedes.')} target="_blank" rel="noreferrer">
              Escribir por WhatsApp <Arrow />
            </a>
            <a className="contact-secondary" href="mailto:hola@descubramosparis.com">
              hola@descubramosparis.com
            </a>
          </div>
          <span className="mock-note light-note">Contacto de muestra · Reemplazar por los datos reales antes de publicar.</span>
        </div>
      </section>

      <footer className="site-footer shell">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark">DP</span>
          <span>Descubramos París</span>
        </a>
        <div className="footer-links">
          <a href="https://www.instagram.com/descubramosparis/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:hola@descubramosparis.com">Email</a>
          <a href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a>
        </div>
        <p>© 2026 · Prototipo MVP</p>
      </footer>
    </main>
  );
}
