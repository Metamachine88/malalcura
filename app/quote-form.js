"use client";

import { useRef, useState } from "react";
import { contact, fileLimitMessage, maxFileBytes, maxFiles, quoteDialogId } from "./contact";

export function QuoteButton({ children, className }) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => document.getElementById(quoteDialogId).showModal()}>
      {children}
    </button>
  );
}

export function QuoteForm() {
  const dialog = useRef(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const files = Array.from(form.elements.attachments.files);
    if (files.length > maxFiles || files.reduce((size, file) => size + file.size, 0) > maxFileBytes) {
      setStatus({ type: "error", message: fileLimitMessage });
      return;
    }

    submitting.current = true;
    setStatus({ type: "sending", message: "" });
    try {
      const response = await fetch("/api/cotizaciones", { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!response.ok) {
        setStatus({ type: "error", message: result.error });
        return;
      }
      form.reset();
      setStatus({ type: "success", message: "Enviamos tu solicitud. Te responderemos al correo que indicaste." });
    } catch {
      setStatus({
        type: "error",
        message: "No pudimos enviar tu solicitud. Intenta nuevamente o escríbenos directamente.",
      });
    } finally {
      submitting.current = false;
    }
  }

  return (
    <dialog id={quoteDialogId} className="quote-dialog" ref={dialog} aria-labelledby="quote-title">
      <div className="quote-heading">
        <h2 id="quote-title">Cotiza tu proyecto</h2>
        <button className="quote-close" type="button" aria-label="Cerrar formulario" onClick={() => dialog.current.close()}>×</button>
      </div>
      <form className="quote-form" onSubmit={submit} encType="multipart/form-data" method="post" action="/api/cotizaciones">
        <div className="quote-fields">
          <label>Nombre <input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>Correo electrónico <input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <label>Teléfono (opcional) <input type="tel" name="phone" autoComplete="tel" maxLength={40} /></label>
        <label>¿Qué necesitas? <textarea name="project" rows={4} maxLength={5000} required /></label>
        <label>Adjuntos (opcional)
          <input name="attachments" type="file" multiple aria-describedby="quote-file-limit" />
          <small id="quote-file-limit">{fileLimitMessage}</small>
        </label>
        <div hidden><label>Sitio web <input name="website" autoComplete="off" tabIndex={-1} /></label></div>
        <button className="button button-dark" type="submit" disabled={status.type === "sending"}>
          {status.type === "sending" ? "Enviando…" : "Enviar solicitud"}
        </button>
        <p className="quote-status" role="status" data-state={status.type}>
          {status.message}
          {status.type === "error" && <> <a href={`mailto:${contact.email}`}>{contact.email}</a></>}
        </p>
      </form>
    </dialog>
  );
}
