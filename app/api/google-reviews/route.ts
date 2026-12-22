import { NextResponse } from "next/server";

export const revalidate = 21600; // refresh the rating every 6 hours

/**
 * Google rating for the home page box. Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID
 * (Places API with billing on). Without them the box shows a plain "Reviews on Google" note with no rating.
 */
export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const place = process.env.GOOGLE_PLACE_ID;
  if (!key || !place) return NextResponse.json({ message: "not configured" }, { status: 503 });
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${place}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri" },
      next: { revalidate: 21600 },
    });
    if (!r.ok) return NextResponse.json({ message: "unavailable" }, { status: 503 });
    const d = await r.json();
    if (typeof d.rating !== "number") return NextResponse.json({ message: "unavailable" }, { status: 503 });
    return NextResponse.json({ rating: d.rating, userRatingsTotal: d.userRatingCount, mapsUrl: d.googleMapsUri });
  } catch {
    return NextResponse.json({ message: "unavailable" }, { status: 503 });
  }
}
