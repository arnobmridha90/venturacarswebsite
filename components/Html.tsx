import Link from "next/link";
import parse, { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import type { ReactNode } from "react";

/**
 * Renders saved page HTML on the server. Internal links become Next links;
 * <div data-island="x"> placeholders are swapped for live components.
 */
export default function Html({ html, islands = {} }: { html: string; islands?: Record<string, ReactNode> }) {
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return;
      const island = node.attribs["data-island"];
      if (island) return <>{islands[island] ?? null}</>;
      if (node.name === "a") {
        const href = node.attribs.href;
        if (href && href.startsWith("/") && !href.startsWith("//")) {
          const { class: cls, href: _h, ...rest } = node.attribs;
          void _h;
          return (
            <Link href={href} className={cls} {...rest}>
              {domToReact(node.children as DOMNode[], options)}
            </Link>
          );
        }
      }
    },
  };
  return <>{parse(html, options)}</>;
}
