import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 20_000) {
      return NextResponse.json({ message: "Request is too large." }, { status: 413 });
    }
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the form and try again." },
      { status: 422 },
    );
  }

  const submission = {
    ...parsed.data,
    website: undefined,
    receivedAt: new Date().toISOString(),
    source: "kailash-food-corner-website",
  };

  console.info("[restaurant-inquiry]", JSON.stringify(submission));

  const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhook = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(8_000),
      });
      if (!webhook.ok) throw new Error(`Webhook responded with ${webhook.status}`);
    } catch (error) {
      console.error("[restaurant-inquiry-webhook]", error);
      return NextResponse.json(
        { message: "Your request could not be delivered. Please call the restaurant instead." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json(
    {
      message:
        parsed.data.type === "reservation"
          ? "Your request is in. The restaurant will confirm availability by phone."
          : "Thanks — your message has been sent.",
    },
    { status: 201 },
  );
}
