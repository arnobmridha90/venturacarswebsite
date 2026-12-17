import { notFound } from "next/navigation";
import LivePage from "@/components/LivePage";
import { allRoutes, loadPage } from "@/lib/content";
import { liveMetadata } from "@/lib/liveMeta";

export const dynamicParams = false;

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
  const p = loadPage("/" + slug.join("/"));
  if (!p) notFound();
  return <LivePage page={p} />;
}
