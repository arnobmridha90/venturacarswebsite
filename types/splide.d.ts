declare module "@splidejs/react-splide" {
  import type { ComponentType, ReactNode, HTMLAttributes } from "react";
  export const Splide: ComponentType<{ options?: Record<string, unknown>; children?: ReactNode; "aria-label"?: string; className?: string } & HTMLAttributes<HTMLElement>>;
  export const SplideSlide: ComponentType<{ children?: ReactNode; className?: string }>;
}
