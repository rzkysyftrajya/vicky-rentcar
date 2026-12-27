import { NextResponse } from "next/server";
import { conversationRequestSchema } from "@/app/banjarmasin/banjarmasin-conversation-state";
import { processBanjarmasinMessage } from "@/app/banjarmasin/banjarmasin-conversation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyText = await request.text();
  if (bodyText.length > 16_000) {
    return NextResponse.json(
      { error: "Permintaan terlalu besar." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 },
    );
  }

  const parsed = conversationRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Pesan atau state percakapan tidak valid." },
      { status: 400 },
    );
  }

  const turn = processBanjarmasinMessage(
    parsed.data.message,
    parsed.data.state,
  );
  return NextResponse.json(turn, {
    headers: { "Cache-Control": "no-store" },
  });
}
