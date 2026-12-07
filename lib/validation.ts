import { z } from "zod";

const phonePattern = /^[+()\-\s\d]{7,20}$/;

const baseInquiryFields = {
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  phone: z
    .string()
    .trim()
    .regex(phonePattern, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please add a little more detail.").max(1200),
  website: z.string().max(0, "Spam detected.").optional().default(""),
};

export const contactSchema = z.object({
  type: z.literal("contact"),
  ...baseInquiryFields,
  subject: z.string().trim().min(2, "Please choose a subject.").max(100),
});

export const reservationSchema = z
  .object({
    type: z.literal("reservation"),
    ...baseInquiryFields,
    date: z.iso.date("Please choose a valid date."),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Please choose a time."),
    guests: z.coerce.number().int().min(1).max(30),
  })
  .superRefine((value, context) => {
    const requested = new Date(`${value.date}T${value.time}:00+05:30`);
    if (Number.isNaN(requested.getTime()) || requested.getTime() <= Date.now()) {
      context.addIssue({
        code: "custom",
        path: ["date"],
        message: "Please choose a future date and time.",
      });
    }
  });

export const inquirySchema = z.discriminatedUnion("type", [
  contactSchema,
  reservationSchema,
]);

export type ContactInput = z.infer<typeof contactSchema>;
export type ReservationInput = z.infer<typeof reservationSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;

export function formatZodErrors(error: z.ZodError) {
  return error.issues.reduce<Record<string, string>>((fields, issue) => {
    const key = issue.path[0]?.toString() ?? "form";
    fields[key] ??= issue.message;
    return fields;
  }, {});
}
