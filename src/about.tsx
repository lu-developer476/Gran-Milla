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
          <span className="contact-detail-label">Línea alternativa</span>
          <a href="tel:+541199999995">+54 11 9999 9995</a>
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
    </section>
  );
}
