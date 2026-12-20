import { z } from "zod";

// Shared by the contact form (browser) and its server function.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  subject: z.string().trim().min(1, "Please add a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Your message should be at least 10 characters.")
    .max(2000, "Your message should be under 2000 characters."),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "subject" | "message";
