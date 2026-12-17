import { NextResponse } from "next/server";
import { backend } from "@/lib/api";

export const revalidate = 300;

/** Only the WhatsApp number that booking forms are sent to. */
export async function GET() {
  try {
    const d = await backend("/api/home/");
    return NextResponse.json({ form_receiving_number: d.form_receiving_number ?? null });
  } catch {
    return NextResponse.json({ form_receiving_number: null }, { status: 502 });
  }
}
