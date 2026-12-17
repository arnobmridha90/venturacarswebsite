import { notFound, permanentRedirect } from "next/navigation";
import LivePage from "@/components/LivePage";
import { allRoutes, loadPage } from "@/lib/content";
import { liveMetadata } from "@/lib/liveMeta";

export const dynamicParams = true;

export function generateStaticParams() {
  return allRoutes()
    .filter((r) => r !== "/")
    .map((r) => ({ slug: r.replace(/^\//, "").split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = loadPage("/" + slug.join("/"));
  return p ? liveMetadata(p) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const route = "/" + slug.join("/");
  const p = loadPage(route);
  if (!p) {
    // A colour we have no page for (the old site did the same): send people to the car's page.
    if (slug.length === 3 && slug[0] === "cars" && loadPage(`/cars/${slug[1]}`)) permanentRedirect(`/cars/${slug[1]}`);
    notFound();
  }
  return <LivePage page={p} />;
}
