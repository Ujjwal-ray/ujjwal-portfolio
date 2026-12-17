import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { socialLinks } from "../../lib/socialLinks.js";
import { contact, socials } from "../../data/portfolio.js";
import { cn } from "../../lib/utils.js";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };
const FIELDS = ["name", "email", "subject", "message"];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please add a short subject.";
  if (values.message.trim().length < 10) errors.message = "Your message needs at least 10 characters.";
  return errors;
}

function Field({ id, label, error, as = "input", ...props }) {
  const Tag = as;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("field", as === "textarea" && "min-h-40 resize-y")}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

const STATUS = {
  sent: { icon: CheckCircle2, tone: "text-emerald-300", text: "Thanks! Your message is on its way. I'll get back to you soon." },
  mailto: { icon: CheckCircle2, tone: "text-volt-soft", text: "Your email app should now be open with the message ready. Just press send." },
  error: { icon: TriangleAlert, tone: "text-rose-300", text: `Something went wrong sending that. Please try again, or email me at ${socials.email}.` },
};

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const formRef = useRef(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // hidden field only bots fill in

    const found = validate(values);
    setErrors(found);
    const firstBad = FIELDS.find((f) => found[f]);
    if (firstBad) {
      formRef.current?.elements[firstBad]?.focus();
      return;
    }

    const { name, email, subject, message } = values;

    // No form service set up yet: open the visitor's email app instead.
    if (!contact.formEndpoint) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message, _subject: `Portfolio: ${subject}` }),
      });
      if (!res.ok) throw new Error(`Form service answered ${res.status}`);
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const shown = STATUS[status];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" autoComplete="name" placeholder="Your name" value={values.name} onChange={onChange} error={errors.name} />
        <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} />
      </div>
      <div className="mt-5">
        <Field id="subject" label="Subject" placeholder="What's it about?" value={values.subject} onChange={onChange} error={errors.subject} />
      </div>
      <div className="mt-5">
        <Field id="message" as="textarea" label="Message" rows={6} placeholder="Tell me about your idea, project or opportunity…" value={values.message} onChange={onChange} error={errors.message} />
      </div>

      {/* honeypot: hidden from people, tempting to spam bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-volt to-violet px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(77,124,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>

        <div aria-live="polite" className="min-h-6 text-sm">
          <AnimatePresence mode="wait">
            {shown && (
              <motion.p
                key={status}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={cn("flex items-start gap-2", shown.tone)}
              >
                <shown.icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {shown.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-24 py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_50%_100%,rgb(77_124_255/0.14),transparent)]"
      />
      <div className="container-x">
        <SectionHeading index="06" kicker="Contact" title="Let's Talk" id="contact-title">
          Have an idea, a project or an opportunity? My inbox is open. Send a message and I'll get back to you as soon as I can.
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ul className="space-y-3">
              {socialLinks.map(({ label, href, display, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:border-volt/50 hover:bg-white/[0.05]"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-volt/25 to-violet/25 text-fg ring-1 ring-white/10">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</span>
                      <span className="block truncate font-semibold text-fg">{display}</span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt-soft"
                      aria-hidden="true"
                    />
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="relative lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
