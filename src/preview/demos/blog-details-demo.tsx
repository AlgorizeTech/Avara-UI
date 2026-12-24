"use client";

import { BlogDetails } from "@/components/custom/blocks/BlogDetailsBlock";

const IMG = (path: string, w = 800) => `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_${w},c_limit/${path}`;

export default function BlogDetailsDemo({ sidebar = true }: { sidebar?: boolean }) {
  return (
    <BlogDetails>
      <BlogDetails.Header
        title="What is new in Lumen 4: faster dashboards and scheduled reports"
        breadcrumb={[{ label: "Home", href: "#" }, { label: "Blog", href: "#" }, { label: "What is new in Lumen 4" }]}
        categories={[{ name: "Product", href: "#" }, { name: "Releases", href: "#" }]}
        author={{ name: "Elena Park", avatar: IMG("v1790158810/pexels-photo-220453-1790158812206.jpg", 120), href: "#" }}
        date="Dec 12, 2026"
        dateTime="2026-12-12"
        progress={false}
      />
      <BlogDetails.Layout>
        <BlogDetails.Article>
          <BlogDetails.Cover
            src={IMG("v1790159967/photo-1745674684463-62f62cb88d4c-1790159970117.jpg", 1400)}
            alt="A laptop on a desk showing the Lumen dashboard"
          />
          <BlogDetails.Content>
            <p>
              Lumen 4 is the biggest release since launch. Dashboards open in under a second, reports can be scheduled to land in
              your inbox, and the query editor has been rebuilt from the ground up.
            </p>
            <h2>Dashboards that open instantly</h2>
            <p>
              We moved every chart to a shared cache, so a dashboard you opened this morning is ready before you click it. Filters
              no longer reload the page; they re-query only the tiles they touch.
            </p>
            <blockquote>The first time I opened a dashboard and it was just there, I thought it was broken.</blockquote>
            <h2>Scheduled reports</h2>
            <p>Pick a dashboard, pick a time, pick the people. Lumen takes care of the rest:</p>
            <ul>
              <li>Daily, weekly or monthly, in each reader's time zone</li>
              <li>PDF or a live link, with the filters you chose</li>
              <li>A one-click pause when someone is away</li>
            </ul>
            <h3>Try it today</h3>
            <p>
              Lumen 4 is rolling out to every workspace this week. Read the <a href="#">full release notes</a> for the details.
            </p>
          </BlogDetails.Content>
          <BlogDetails.BackLink href="#" />
        </BlogDetails.Article>

        {sidebar && (
          <BlogDetails.Sidebar>
            <BlogDetails.AuthorCard
              author={{ name: "Elena Park", avatar: IMG("v1790158810/pexels-photo-220453-1790158812206.jpg", 120), href: "#" }}
              role="Product designer"
            />
            <BlogDetails.Related
              articles={[
                {
                  title: "How we rebuilt the query editor without a rewrite",
                  href: "#",
                  image: IMG("v1790159967/photo-1746883741141-04859907ef5f-1790159970117.jpg", 200),
                  date: "Dec 11, 2026",
                },
                {
                  title: "A practical guide to roles and permissions in a SaaS app",
                  href: "#",
                  image: IMG("v1790159968/pexels-photo-3184639-1790159970118.jpg", 200),
                  date: "Dec 10, 2026",
                },
                {
                  title: "Taking your first payment, end to end",
                  href: "#",
                  image: IMG("v1790145139/pexels-photo-7709208-1790145143489.jpg", 200),
                  date: "Dec 9, 2026",
                },
              ]}
            />
          </BlogDetails.Sidebar>
        )}
      </BlogDetails.Layout>
    </BlogDetails>
  );
}
