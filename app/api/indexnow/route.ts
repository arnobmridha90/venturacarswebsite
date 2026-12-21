import { INDEXNOW_KEY, SITE_URL } from "@/lib/site";
import sitemap from "@/app/sitemap";

export const dynamic = "force-dynamic";

/**
 * Tells Bing, Yandex and other IndexNow engines (Bing feeds ChatGPT search and Copilot) that pages changed.
 * Call /api/indexnow?key=<INDEXNOW_KEY> after a release. Only our own sitemap URLs are sent.
 */
export async function GET(req: Request) {
  if (new URL(req.url).searchParams.get("key") !== INDEXNOW_KEY) return new Response("Not found", { status: 404 });
  const urlList = sitemap().map((e) => e.url);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return Response.json({ status: res.status, sent: urlList.length });
}
