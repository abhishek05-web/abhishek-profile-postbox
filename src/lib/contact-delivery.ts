import type { ContactInput } from "./contact";

// EmailJS identifiers. These are publishable: EmailJS is designed to be called from the browser.
export const emailJsConfig = {
  serviceId: "service_6bzzwh2",
  templateId: "template_z5kx5cb",
  publicKey: "FO_nirKySVBlP8_iD",
};

type Channels = {
  /** Stores the message; resolves true when it was saved. */
  save: (input: ContactInput) => Promise<boolean>;
  /** Emails the message to the owner's inbox; rejects when it could not be sent. */
  email: (input: ContactInput) => Promise<void>;
};

/**
 * Sends a contact message through both channels at once.
 * The visitor sees success when at least one of them took the message,
 * so one channel being down never loses it. A filled trap field (a bot) is never emailed.
 */
export async function deliverContact(input: ContactInput, channels: Channels) {
  const [saved, emailed] = await Promise.allSettled([
    channels.save(input),
    input.trap ? Promise.reject(new Error("skipped")) : channels.email(input),
  ]);
  const result = {
    saved: saved.status === "fulfilled" && saved.value,
    emailed: emailed.status === "fulfilled",
  };
  if (!result.saved && !result.emailed) throw new Error("Message could not be delivered");
  return result;
}

/** Sends the message to the owner's Gmail through EmailJS. Browser only. */
export async function sendWithEmailJs(input: ContactInput) {
  const { default: emailjs } = await import("@emailjs/browser");
  const { name, email, subject, message } = input;
  await emailjs.send(
    emailJsConfig.serviceId,
    emailJsConfig.templateId,
    {
      name,
      email,
      subject,
      message,
      // Aliases used by EmailJS's stock templates, so either naming works.
      title: subject,
      from_name: name,
      from_email: email,
      reply_to: email,
      time: new Date().toLocaleString(),
    },
    { publicKey: emailJsConfig.publicKey },
  );
}
