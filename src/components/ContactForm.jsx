import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useReveal } from "../hooks/useReveal";
import { EMAIL } from "./Header";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_USER_ID;

const initial = { name: "", email: "", message: "" };

const ContactForm = () => {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const ref = useReveal();

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // `required` lets whitespace-only text through
    if (!form.name.trim() || !form.message.trim()) {
      setStatus({ state: "error", message: "Please fill in your name and a message." });
      return;
    }
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("EmailJS env vars are missing (VITE_EMAILJS_SERVICE_ID / TEMPLATE_ID / USER_ID).");
      setStatus({ state: "error", message: `The contact form isn't configured right now. Please email me directly at ${EMAIL}.` });
      return;
    }
    setStatus({ state: "sending", message: "" });
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...form, to_email: EMAIL }, { publicKey: PUBLIC_KEY });
      setStatus({ state: "success", message: "Thanks! Your message was sent — I'll get back to you soon." });
      setForm(initial);
    } catch (err) {
      // EmailJS errors look like { status, text }; log them so failures are diagnosable.
      console.error("EmailJS send failed:", err?.status, err?.text ?? err);
      const detail = err?.text ? ` (${err.text})` : "";
      setStatus({
        state: "error",
        message: `Sorry, the message couldn't be sent${detail}. Please try again or email me at ${EMAIL}.`,
      });
    }
  };

  const sending = status.state === "sending";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div ref={ref} className="reveal mx-auto max-w-xl">
        <h2 className="section-title text-center">
          Get in <span className="text-accent">touch</span>
        </h2>
        <p className="mt-3 text-center text-slate-400">
          Have a question, an opportunity, or just want to say hi? Send me a message.
        </p>
        <form onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-300">Name</span>
              <input name="name" type="text" value={form.name} onChange={update} required maxLength={100} autoComplete="name" className="input" placeholder="Jane Doe" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-300">Email</span>
              <input name="email" type="email" value={form.email} onChange={update} required maxLength={254} autoComplete="email" className="input" placeholder="jane@example.com" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">Message</span>
            <textarea name="message" value={form.message} onChange={update} required maxLength={5000} rows={5} className="input resize-y" placeholder="What would you like to talk about?" />
          </label>
          <button type="submit" disabled={sending} className="btn-primary w-full py-3 disabled:cursor-wait disabled:opacity-60">
            {sending ? "Sending…" : "Send message"}
          </button>
          {status.message && (
            <p
              role={status.state === "error" ? "alert" : "status"}
              className={`rounded-lg border px-4 py-3 text-sm ${
                status.state === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/40 bg-red-500/10 text-red-300"
              }`}
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
