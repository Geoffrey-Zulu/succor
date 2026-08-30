import { z } from "zod";

/**
 * The contact form's contract. Validated client-side today in apps/web;
 * intended to validate the request body again inside the future Cloud
 * Function handler so the two can never drift apart.
 */
export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  organisation: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  service: z.enum([
    "Software development",
    "Website",
    "Mobile app",
    "UI/UX design",
    "Photography or video",
    "Digital marketing",
    "Branding",
    "IT support or consulting",
    "Not sure yet",
  ]),
  timing: z.enum(["Now", "This quarter", "Just exploring"]),
  message: z.string().trim().optional(),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

export const newsletterSubscriptionSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
});

export type NewsletterSubscription = z.infer<
  typeof newsletterSubscriptionSchema
>;
