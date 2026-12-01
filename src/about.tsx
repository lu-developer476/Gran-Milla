export default function About() {
  return (
    <section className="about-page glass-card" aria-labelledby="contact-page-title">
      <header className="contact-page-heading">
        <p className="eyebrow">Estamos para ayudarte</p>
        <h2 id="contact-page-title">Contacto</h2>
        <p>¿Tenés una consulta sobre tu próximo viaje? Comunicate con el equipo de Gran Milla.</p>
      </header>

      <div className="contact-details-grid">
        <article className="contact-detail-card">
          <span className="contact-detail-label">Atención telefónica</span>
          <a href="tel:08102225500">0810.222.5500</a>
        </article>
        <article className="contact-detail-card">
          <span className="contact-detail-label">WhatsApp</span>
          <a href="https://wa.me/541199999995" target="_blank" rel="noreferrer">+54 11 9999 9995</a>
        </article>
        <article className="contact-detail-card">
          <span className="contact-detail-label">Correo electrónico</span>
          <a href="mailto:contacto@agenciagranmilla.com">contacto@agenciagranmilla.com</a>
        </article>
      </div>

      <section className="contact-hours" aria-labelledby="contact-hours-title">
        <h3 id="contact-hours-title">Horarios de atención</h3>
        <p><strong>Lunes a viernes:</strong> 9:00 a 18:00 h.</p>
        <p><strong>Sábados, domingos y feriados:</strong> cerrado.</p>
      </section>

      <section className="contact-faq" aria-labelledby="contact-faq-title">
        <h3 id="contact-faq-title">Preguntas frecuentes</h3>
        <details>
          <summary>¿Puedo reservar o comprar un viaje directamente desde Gran Milla?</summary>
          <p>El sitio permite explorar destinos y organizar itinerarios. Para consultar disponibilidad, servicios o condiciones comerciales, comunicate con nuestro equipo.</p>
        </details>
        <details>
          <summary>¿Cómo puedo recibir ayuda para organizar mi viaje?</summary>
          <p>Contactanos por teléfono o correo electrónico y contanos el destino, las fechas estimadas y el tipo de experiencia que estás buscando.</p>
        </details>
        <details>
          <summary>¿Los precios, horarios y condiciones de los destinos son definitivos?</summary>
          <p>No. La información turística publicada es orientativa. Las tarifas, horarios, accesos, reservas y condiciones operativas deben confirmarse antes de viajar.</p>
        </details>
        <details>
          <summary>¿Cómo puedo compartir una consulta o un itinerario?</summary>
          <p>Podés escribirnos a contacto@agenciagranmilla.com o utilizar el formulario disponible en la sección Mi viaje.</p>
        </details>
      </section>
      <section className="about-story" aria-labelledby="about-story-title">
        <h3 id="about-story-title">Quiénes somos</h3>
        <p>
          Gran Milla es una marca argentina nacida de una experiencia muy concreta: viajar miles de
          kilómetros por el país y notar que, muchas veces, lo más valioso no aparece en una guía ni
          en una lista de “imperdibles”. Aparece en el camino, en una charla con gente local, en una
          parada inesperada o en un paisaje que obliga a bajar el ritmo.
        </p>
        <p>
          El proyecto empezó como una forma de ordenar rutas, ideas y aprendizajes reales de viaje.
          Con el tiempo, ese archivo personal se transformó en una propuesta con identidad propia:
          ayudar a otras personas a recorrer Argentina con más criterio, más información y una mirada
          más humana sobre cada destino.
        </p>
        <h3>Misión</h3>
        <p>
          Acompañar a viajeros y viajeras a construir experiencias significativas dentro de Argentina,
          combinando inspiración, datos útiles y contexto cultural para que cada recorrido tenga
          profundidad, disfrute y sentido.
        </p>
        <h3>Visión</h3>
        <p>
          Ser una referencia confiable en turismo nacional consciente: una marca que no solo muestre
          lugares, sino que también ayude a comprender territorios, valorar identidades regionales y
          promover una manera de viajar más respetuosa con las comunidades y el ambiente.
        </p>
        <h3>Presente y futuro</h3>
        <p>
          Hoy Gran Milla reúne destinos, recomendaciones y enfoques de viaje para distintos perfiles.
          Hacia adelante, el objetivo es crecer con contenido de mayor calidad: más rutas temáticas,
          guías por temporada, herramientas de planificación y alianzas con actores locales para dar
          visibilidad a experiencias auténticas en todo el país.
        </p>
        <p>
          En síntesis, Gran Milla no busca vender una promesa vacía. Busca proponer una forma de
          viajar mejor: más atenta, más informada y más conectada con lo que realmente hace único a
          cada rincón de Argentina.
        </p>
      </section>
    </section>
  );
}
