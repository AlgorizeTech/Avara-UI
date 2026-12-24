"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon } from "@/components/custom/ui/animated-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/custom/ui/avatar";
import { HeroRevealStyles, Reveal } from "@/components/custom/ui/hero-reveal";
import { BreadcrumbBlock, type BreadcrumbItem } from "@/components/custom/blocks/BreadcrumbBlock";
import { GlassPanel } from "@/components/custom/blocks/GlassPanelBlock";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export interface BlogDetailsAuthor {
  name: string;
  /** Face image URL. The initials show when it is missing. */
  avatar?: string;
  href?: string;
}

export interface BlogDetailsCategory {
  name: string;
  href?: string;
}

export interface BlogDetailsRelated {
  title: string;
  href: string;
  image?: string;
  /** The date as you want it shown. */
  date?: string;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export interface BlogDetailsProps {
  /** `BlogDetails.Header`, then `BlogDetails.Layout`. */
  children?: React.ReactNode;
  className?: string;
}

/** Blog Details: the page of one article. A header, then the article beside a sidebar. */
export function BlogDetails({ children, className }: BlogDetailsProps) {
  return (
    <div className={cn("relative w-full bg-background text-foreground", className)}>
      <HeroRevealStyles />
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:pb-28 lg:pt-20">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reading progress                                                   */
/* ------------------------------------------------------------------ */

/** A thin bar across the top of the window that fills as the page is read. Writes straight to the DOM, so scrolling never re-renders. */
function BlogProgress({ className }: { className?: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const el = bar.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div aria-hidden className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5", className)}>
      <div ref={bar} className="h-full origin-left scale-x-0 bg-primary" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

export interface BlogDetailsHeaderProps {
  title: string;
  /** The trail above the title, such as Home, Blog, the article. */
  breadcrumb?: BreadcrumbItem[];
  categories?: BlogDetailsCategory[];
  author?: BlogDetailsAuthor;
  /** The date as you want it shown, such as "Dec 12, 2026". */
  date?: string;
  /** Machine-readable date for the `<time>` element, such as "2026-12-12". */
  dateTime?: string;
  /** Adds the reading-progress bar at the top of the window. Default true. */
  progress?: boolean;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
  className?: string;
}

/** The breadcrumb, category pills, title and the author line. Settles in once on load. */
function BlogDetailsHeader({
  title,
  breadcrumb,
  categories,
  author,
  date,
  dateTime,
  progress = true,
  linkComponent: Link = "a",
  className,
}: BlogDetailsHeaderProps) {
  return (
    <header className={cn("max-w-4xl", className)}>
      {progress && <BlogProgress />}
      {breadcrumb && (
        <Reveal>
          <BreadcrumbBlock items={breadcrumb} variant="ghost" linkComponent={Link} />
        </Reveal>
      )}

      <div className="mt-5 space-y-4">
        {categories && categories.length > 0 && (
          <Reveal step={1} className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const pill =
                "rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors duration-200";
              return category.href ? (
                <Link
                  key={category.name}
                  href={category.href}
                  className={cn(pill, "hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-ring")}
                >
                  {category.name}
                </Link>
              ) : (
                <span key={category.name} className={pill}>
                  {category.name}
                </span>
              );
            })}
          </Reveal>
        )}

        <Reveal as="h1" step={2} className="text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {title}
        </Reveal>

        {(author || date) && (
          <Reveal step={3} className="flex items-center gap-3">
            {author && (
              <Avatar className="size-11 ring-2 ring-card">
                {author.avatar && <AvatarImage src={author.avatar} alt={author.name} />}
                <AvatarFallback className="bg-muted text-xs font-medium">{initials(author.name)}</AvatarFallback>
              </Avatar>
            )}
            <div>
              {author &&
                (author.href ? (
                  <Link
                    href={author.href}
                    className="text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {author.name}
                  </Link>
                ) : (
                  <p className="text-sm font-medium">{author.name}</p>
                ))}
              {date && (
                <p className="text-xs text-muted-foreground">
                  <time dateTime={dateTime}>{date}</time>
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Layout, article, cover, content                                    */
/* ------------------------------------------------------------------ */

/** Article and sidebar side by side from `lg`: eight columns and four. An article with no sidebar is centred at reading width. */
function BlogDetailsLayout({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mt-10 lg:grid lg:grid-cols-12 lg:gap-12",
        "[&>article]:lg:col-span-8 [&>aside]:lg:col-span-4",
        "[&>article:only-child]:mx-auto [&>article:only-child]:w-full [&>article:only-child]:max-w-3xl [&>article:only-child]:lg:col-span-12",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** The article column. Holds `Cover`, `Content` and `BackLink`. */
function BlogDetailsArticle({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <article className={cn("min-w-0", className)}>{children}</article>;
}

/** The wide cover image under the header. */
function BlogDetailsCover({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <Reveal step={4} className={className}>
      <div className="relative h-[280px] w-full overflow-hidden rounded-3xl bg-muted shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] md:h-[420px] lg:h-[480px]">
        <img src={src} alt={alt} className="size-full object-cover" />
      </div>
    </Reveal>
  );
}

// Styles the plain HTML an article is made of, so a CMS body or MDX renders well
// without a typography plugin in your project.
const CONTENT =
  "pt-10 text-foreground/85 lg:pt-14 [&>*:first-child]:mt-0 " +
  "[&_p]:mt-5 [&_p]:text-[1.0625rem] [&_p]:leading-[1.8] " +
  "[&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-foreground " +
  "[&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-medium [&_h3]:text-foreground " +
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 " +
  "[&_strong]:font-semibold [&_strong]:text-foreground " +
  "[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2 [&_li]:leading-[1.8] " +
  "[&_blockquote]:mt-8 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/50 [&_blockquote]:pl-5 [&_blockquote]:text-lg [&_blockquote]:italic [&_blockquote]:text-foreground " +
  "[&_img]:mt-8 [&_img]:rounded-2xl " +
  "[&_pre]:mt-6 [&_pre]:overflow-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:text-sm";

/** The body. Give it plain HTML elements: paragraphs, headings, lists, quotes, images and code. */
function BlogDetailsContent({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <div className={cn(CONTENT, className)}>{children}</div>;
}

/** A pill link under the article that goes back to the list. */
function BlogDetailsBackLink({
  children = "Back to all articles",
  href,
  linkComponent: Link = "a",
  className,
}: {
  children?: React.ReactNode;
  href: string;
  linkComponent?: React.ElementType;
  className?: string;
}) {
  return (
    <div className={cn("mt-12 border-t border-border pt-8", className)}>
      <Link
        href={href}
        className="group inline-flex h-11 items-center gap-2 rounded-full bg-card px-5 text-sm font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] outline-none transition-[transform,background-color] duration-200 hover:-translate-x-0.5 hover:bg-foreground/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
      >
        <ArrowLeftIcon animated={false} className="size-4" />
        {children}
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                            */
/* ------------------------------------------------------------------ */

/** The column beside the article. Sticks under the top of the window while the article scrolls. */
function BlogDetailsSidebar({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <aside className={cn("mt-12 lg:mt-0", className)}>
      <div className="space-y-6 lg:sticky lg:top-28">{children}</div>
    </aside>
  );
}

/** "About the author": a face, a name and a role. */
function BlogDetailsAuthorCard({
  author,
  title = "About the author",
  role = "Author",
  linkComponent: Link = "a",
  className,
}: {
  author: BlogDetailsAuthor;
  title?: string;
  role?: string;
  linkComponent?: React.ElementType;
  className?: string;
}) {
  return (
    <GlassPanel variant="solid" className={cn("p-6", className)}>
      <h2 className="mb-4 text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="flex items-center gap-3">
        <Avatar className="size-12">
          {author.avatar && <AvatarImage src={author.avatar} alt={author.name} />}
          <AvatarFallback className="bg-muted text-sm font-medium">{initials(author.name)}</AvatarFallback>
        </Avatar>
        <div>
          {author.href ? (
            <Link
              href={author.href}
              className="text-base font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {author.name}
            </Link>
          ) : (
            <p className="text-base font-medium">{author.name}</p>
          )}
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </GlassPanel>
  );
}

/** "Related articles": a thumbnail, a two-line title and a date for each. Renders nothing when empty. */
function BlogDetailsRelatedList({
  articles,
  title = "Related articles",
  linkComponent: Link = "a",
  className,
}: {
  articles: BlogDetailsRelated[];
  title?: string;
  linkComponent?: React.ElementType;
  className?: string;
}) {
  if (articles.length === 0) return null;
  return (
    <GlassPanel variant="solid" className={cn("p-6", className)}>
      <h2 className="mb-5 text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="flex flex-col gap-4">
        {articles.map((article) => (
          <Link
            key={article.href}
            href={article.href}
            className="group/related flex items-center gap-4 rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
              {article.image && (
                <img
                  src={article.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover/related:scale-110 motion-reduce:transition-none motion-reduce:group-hover/related:scale-100"
                />
              )}
            </span>
            <span>
              <span className="line-clamp-2 block text-sm font-medium leading-snug transition-colors group-hover/related:text-primary">
                {article.title}
              </span>
              {article.date && <span className="mt-1 block text-xs text-muted-foreground">{article.date}</span>}
            </span>
          </Link>
        ))}
      </div>
    </GlassPanel>
  );
}

BlogDetails.Header = BlogDetailsHeader;
BlogDetails.Layout = BlogDetailsLayout;
BlogDetails.Article = BlogDetailsArticle;
BlogDetails.Cover = BlogDetailsCover;
BlogDetails.Content = BlogDetailsContent;
BlogDetails.BackLink = BlogDetailsBackLink;
BlogDetails.Sidebar = BlogDetailsSidebar;
BlogDetails.AuthorCard = BlogDetailsAuthorCard;
BlogDetails.Related = BlogDetailsRelatedList;

export default BlogDetails;
