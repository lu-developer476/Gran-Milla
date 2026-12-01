import { useState, type ChangeEvent, type FormEvent } from "react";
import { ENV } from "../config/env";

interface ContactFormProps { itinerarySummary?: string }
interface FormSubmitResponse { success?: boolean | string; message?: string }

export default function ContactForm({ itinerarySummary = "" }: ContactFormProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    if (status) setStatus("");
  }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const intent = submitter?.value === "itinerary" ? "itinerary" : "contact";
    if (!ENV.contactEmail) {
      setStatus("El formulario todavía no está habilitado. Falta configurar VITE_CONTACT_EMAIL en las variables de entorno de Vercel.");
      return;
    }
    const honeypotValue = String(new FormData(event.currentTarget).get("_honey") ?? "");
    if (intent === "contact" && !form.message.trim()) {
      setStatus("Escribí tu consulta antes de enviarla.");
      return;
    }
    if (intent === "itinerary" && !itinerarySummary.trim()) {
      setStatus("Agregá al menos una parada al itinerario antes de enviarlo.");
      return;
    }
    setIsSubmitting(true);
    setStatus("");
    const payload: Record<string, string> = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim() || "Te comparto mi itinerario para recibir orientación.",
      _replyto: form.email.trim(),
      _subject: intent === "itinerary" ? "Nuevo itinerario desde Gran Milla" : "Nueva consulta desde Gran Milla",
      _template: "table",
      _honey: honeypotValue
    };
    if (intent === "itinerary") payload.itinerary = itinerarySummary;
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + ENV.contactEmail, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({})) as FormSubmitResponse;
      if (!response.ok || result.success === false || result.success === "false") throw new Error(result.message || "FormSubmit rechazó el envío.");
      setStatus(result.message || "¡Listo! Tu mensaje fue enviado a Gran Milla.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("No se pudo enviar el mensaje. Revisá tu conexión e intentá nuevamente.");
    } finally { setIsSubmitting(false); }
  }

  return (
    <section className="workspace-contact glass-card" aria-labelledby="workspace-contact-title">
      <div>
        <p className="eyebrow">Hablemos de tu recorrido</p>
        <h2 id="workspace-contact-title">Enviar una consulta o tu itinerario</h2>
        <p className="section-description workspace-contact-description">Las consultas llegan al correo de Gran Milla. Al compartir tu itinerario se incluirán las fechas, cantidad de viajeros y paradas que organizaste.</p>
      </div>
      <form className="form workspace-form" onSubmit={handleSubmit}>
        <div className="workspace-form-grid">
          <label><span>Nombre</span><input name="name" autoComplete="name" placeholder="Tu nombre" value={form.name} onChange={handleChange} required /></label>
          <label><span>Correo electrónico</span><input name="email" type="email" autoComplete="email" placeholder="tunombre@correo.com" value={form.email} onChange={handleChange} required /></label>
        </div>
        <label><span>Mensaje (opcional al enviar el itinerario)</span><textarea name="message" placeholder="Contanos qué necesitás o qué tipo de viaje estás buscando..." value={form.message} onChange={handleChange} /></label>
        <input type="hidden" name="itinerary" value={itinerarySummary} />
        <p className="form-privacy-note">Usamos estos datos para responder tu consulta o revisar el itinerario que compartís. <a href="/privacidad">Consultá la política de privacidad</a>.</p>
        <div className="honeypot-field" aria-hidden="true"><label>Dejá este campo vacío<input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="workspace-form-actions">
          <button type="submit" name="intent" value="contact" disabled={isSubmitting || !ENV.contactEmail}>{isSubmitting ? "Enviando..." : "Enviar consulta"}</button>
          <button type="submit" name="intent" value="itinerary" className="secondary-action" disabled={isSubmitting || !ENV.contactEmail || !itinerarySummary.trim()}>Enviar mi itinerario</button>
        </div>
        {!ENV.contactEmail && <p className="configuration-note" role="note">Para activar los envíos, configurá VITE_CONTACT_EMAIL en Vercel con el correo receptor o el identificador privado de FormSubmit.</p>}
      </form>
      {status && <p className="form-status" role="status" aria-live="polite">{status}</p>}
    </section>
  );
}
