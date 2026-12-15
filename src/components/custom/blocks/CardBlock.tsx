"use client";

/**
 * The Card primitives (`Card`, `CardHeader`, `CardTitle`, `CardDescription`,
 * `CardContent`, `CardFooter`) live in `ui/card-parts` so that `project-card`
 * can build on them. This file re-exports them, so imports from CardBlock keep
 * working, and re-exports ProjectCard and ProductCard, which used to live
 * here. @deprecated for ProjectCard and ProductCard: import them from
 * ProjectCardBlock and ProductCardBlock in new code. They are removed from
 * here after one release.
 */
export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
} from "@/components/custom/ui/card-parts";
export { ProjectCard, ShowcaseCard } from "@/components/custom/blocks/ProjectCardBlock";
export type { ProjectCardProps, ProjectCardSpec } from "@/components/custom/blocks/ProjectCardBlock";
export { ProductCard } from "@/components/custom/blocks/ProductCardBlock";
export type { ProductCardProps, ProductColorOption } from "@/components/custom/blocks/ProductCardBlock";
