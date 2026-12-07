"use client";
import { useState, FormEvent } from "react";
import { Mail, FileDown, Github, Linkedin, Copy, Check, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";
import { useApp } from "../Providers";
import Sparkle from "../Sparkle";

export default function ContactPanel() {
  const { tr } = useApp();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const handleMailto = (e: FormEvent) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(
      subject || `Contacto desde portafolio - ${senderName || "Oportunidad"}`
    );
    const finalBody = encodeURIComponent(
      `Hola Alicia,\n\nSoy ${senderName || "..."}.\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${finalSubject}&body=${finalBody}`;
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--panel)] p-7 md:p-12"
    >
      <Sparkle className="absolute right-8 top-8 text-[var(--ink)]" size={34} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
            {tr.contactSection.eyebrow}
          </p>
          <h2 id="contact-heading" className="mt-2 text-3xl font-extrabold md:text-4xl">
            {tr.contactSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            {tr.contactSection.subtitle}
          </p>

          {/* Fila 1: Contacto directo (Correo + Copiar + WhatsApp) */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--accent)]"
            >
              <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--panel-soft)] px-4 py-2.5 text-xs font-bold text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-[var(--panel)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{tr.contactSection.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tr.contactSection.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition hover:border-[#25D366]"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>+51 925 069 362</span>
            </a>
          </div>

          {/* Fila 2: Botones principales en una sola línea (CV, LinkedIn, GitHub) */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:-translate-y-0.5"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{tr.contactSection.downloadCv}</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-bold text-[var(--panel)] transition hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-bold text-[var(--ink)] transition hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Formulario sin backend (mailto) */}
        <form
          onSubmit={handleMailto}
          className="rounded-3xl border border-[var(--border)] bg-[var(--bg)]/90 p-6 shadow-sm"
        >
          <h3 className="text-lg font-extrabold">{tr.contactSection.formTitle}</h3>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-bold uppercase">
                {tr.contactSection.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={tr.contactSection.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--panel-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold uppercase">
                {tr.contactSection.subjectLabel}
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={tr.contactSection.subjectPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--panel-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase">
                {tr.contactSection.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={tr.contactSection.messagePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--panel-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-bold text-[var(--panel)] transition hover:opacity-90"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{tr.contactSection.sendBtn}</span>
            </button>

            <p className="text-center text-xs text-[var(--ink-muted)]">
              {tr.contactSection.formNote}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}