const API_ORIGIN = process.env.DJANGO_API_ORIGIN || "https://admin.venturacars.my";

/** Reads a public endpoint of the Ventura backend (same data the dashboard manages). */
export async function backend(path: string, revalidate = 300) {
  const r = await fetch(`${API_ORIGIN}${path}`, { next: { revalidate }, headers: { Accept: "application/json" } });
  if (!r.ok) throw new Error(`backend ${path}: ${r.status}`);
  return r.json();
}
