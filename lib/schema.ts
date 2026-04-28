import { z } from "zod";

export const rsvpSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(50),
  lastName: z.string().trim().min(1, "Last name is required").max(50),
  email: z.string().trim().email("Enter a valid email"),
  company: z.string().trim().min(1, "Company is required").max(100),
  jobTitle: z.string().trim().min(1, "Job title is required").max(100),
  problem: z.string().trim().max(280).optional().or(z.literal("")),
  // Honeypot — accepts any string so the route can silently drop bot submissions.
  website: z.string().optional(),
});

export type RsvpInput = z.infer<typeof rsvpSchema>;
