import { NextResponse } from "next/server";
import { backend } from "@/lib/api";

export const revalidate = 300;

/** Cars for the booking form's "Choose Your Car" list. */
export async function GET() {
  try {
    return NextResponse.json(await backend("/api/home/car-dropdown-list/"));
  } catch {
    return NextResponse.json([], { status: 502 });
  }
}
