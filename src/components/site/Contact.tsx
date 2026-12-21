import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/site";
import { contactSchema, type ContactField, type ContactInput } from "@/lib/contact";
import { deliverContact, sendWithEmailJs } from "@/lib/contact-delivery";
import { submitContact } from "@/lib/contact.functions";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const empty = { name: "", email: "", subject: "", message: "", trap: "" };
type Errors = Partial<Record<ContactField, string>>;

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  {
    label: "LinkedIn",
    value: "peraka-abhishek",
    href: profile.linkedin,
    Icon: FaLinkedinIn,
  },
  { label: "GitHub", value: "abhishek05-web", href: profile.github, Icon: FaGithub },
];

const fieldClass =
  "mt-2 h-12 rounded-xl border-input bg-background/60 text-base focus-visible:ring-2 focus-visible:ring-ring";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const save = useServerFn(submitContact);

  const mutation = useMutation({
    // Saved to the site's inbox and emailed through EmailJS at the same time.
    mutationFn: (input: ContactInput) =>
      deliverContact(input, {
        save: async (data) => (await save({ data })).ok,
        email: sendWithEmailJs,
      }),
    onSuccess: () => {
      setSent(true);
      setValues(empty);
      toast.success("Message sent. Thank you for reaching out!");
    },
    onError: () => toast.error("Your message couldn't be sent. Please try again."),
  });

  const update = (field: keyof typeof empty, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSent(false);
    if (field !== "trap" && errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          (field === "name" || field === "email" || field === "subject" || field === "message") &&
          !next[field]
        ) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const errorProps = (field: ContactField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  const errorText = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section id="contact" className="relative bg-surface/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect and build something together."
          description="Have an internship opportunity, an idea, or just want to say hello? Send me a message."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <ul className="space-y-4">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="glass gradient-border group flex items-center gap-4 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="bg-soft flex size-12 shrink-0 items-center justify-center rounded-xl text-cyan">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">{label}</span>
                      <span className="block truncate font-display font-semibold group-hover:text-cyan">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              noValidate
              aria-label="Contact form"
              className="glass gradient-border rounded-3xl p-6 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    className={fieldClass}
                    {...errorProps("name")}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={fieldClass}
                    {...errorProps("email")}
                  />
                  {errorText("email")}
                </div>
              </div>

              <div className="mt-5">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  maxLength={150}
                  value={values.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  className={fieldClass}
                  {...errorProps("subject")}
                />
                {errorText("subject")}
              </div>

              <div className="mt-5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={2000}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${fieldClass} h-auto py-3`}
                  {...errorProps("message")}
                />
                {errorText("message")}
              </div>

              {/* Hidden from people; bots tend to fill it in. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="company-website">Company website</label>
                <input
                  id="company-website"
                  name="company-website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.trap}
                  onChange={(e) => update("trap", e.target.value)}
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="xl"
                disabled={mutation.isPending}
                className="mt-7 w-full sm:w-auto"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send Message <Send />
                  </>
                )}
              </Button>

              {sent ? (
                <p role="status" className="mt-5 flex items-center gap-2 text-success">
                  <CheckCircle2 className="size-5" aria-hidden />
                  Thank you! Your message has been sent.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
