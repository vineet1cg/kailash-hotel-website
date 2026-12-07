import { afterEach, describe, expect, it, vi } from "vitest";
import { contactSchema, formatZodErrors, reservationSchema } from "@/lib/validation";

describe("contact validation", () => {
  it("accepts a complete contact enquiry", () => {
    const result = contactSchema.safeParse({
      type: "contact",
      name: "Anika Shah",
      phone: "+91 98765 43210",
      email: "anika@example.com",
      subject: "General question",
      message: "Do you have space for a family lunch on Sunday?",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("returns field-level messages for bad input", () => {
    const result = contactSchema.safeParse({
      type: "contact",
      name: "A",
      phone: "12",
      email: "not-an-email",
      subject: "",
      message: "short",
      website: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = formatZodErrors(result.error);
      expect(fields).toHaveProperty("name");
      expect(fields).toHaveProperty("phone");
      expect(fields).toHaveProperty("email");
      expect(fields).toHaveProperty("message");
    }
  });
});

describe("reservation validation", () => {
  afterEach(() => vi.useRealTimers());

  it("rejects reservations in the past", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-06T12:00:00+05:30"));

    const result = reservationSchema.safeParse({
      type: "reservation",
      name: "Rohan Mehta",
      phone: "+91 98765 43210",
      email: "",
      date: "2026-12-05",
      time: "19:30",
      guests: "4",
      message: "A quiet table for a family dinner, please.",
      website: "",
    });

    expect(result.success).toBe(false);
  });

  it("accepts a future request and coerces the guest count", () => {
    const result = reservationSchema.safeParse({
      type: "reservation",
      name: "Rohan Mehta",
      phone: "+91 98765 43210",
      email: "",
      date: "2099-12-20",
      time: "19:30",
      guests: "4",
      message: "A quiet table for a family dinner, please.",
      website: "",
    });

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.guests).toBe(4);
  });
});
