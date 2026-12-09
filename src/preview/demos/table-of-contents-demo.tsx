"use client";

import {
	TableOfContentsBlock,
	type TOCHeading,
	type TOCVariant,
} from "@/components/custom/blocks/TableOfContentsBlock";
import { ZapIcon } from "@/components/custom/ui/animated-icons";
import { accentStyle } from "@/lib/accent";
import { useRef, type CSSProperties } from "react";

type Section = TOCHeading & { body: string[]; code?: string };

const SECTIONS: Section[] = [
	{
		id: "overview",
		title: "Overview",
		level: 1,
		body: [
			"Webhooks let your server hear about events the moment they happen, instead of asking for them on a timer. When an invoice is paid or a subscription changes, we send a signed POST request to the endpoint you registered.",
			"Every delivery carries the event type, a unique id and the object that changed, so one handler can serve a whole product without extra API calls.",
		],
	},
	{
		id: "quickstart",
		title: "Quickstart",
		level: 1,
		body: [
			"You need an HTTPS endpoint that answers within ten seconds and a signing secret from the dashboard. The two steps below take about five minutes.",
		],
	},
	{
		id: "create-an-endpoint",
		title: "Create an endpoint",
		level: 2,
		body: [
			"Register the URL under Developers, then Webhooks. Pick only the events you handle: a narrow subscription keeps your logs readable and your queue short.",
		],
	},
	{
		id: "verify-signatures",
		title: "Verify signatures",
		level: 2,
		body: [
			"Each request includes a timestamp and an HMAC of the raw body. Recompute it with your secret and reject anything that does not match, or is older than five minutes.",
		],
		code: 'const expected = hmac("sha256", secret, `${timestamp}.${rawBody}`);\nif (!timingSafeEqual(expected, signature)) return new Response("Bad signature", { status: 400 });',
	},
	{
		id: "event-types",
		title: "Event types",
		level: 1,
		body: [
			"Events are named by resource and action, such as invoice.paid or subscription.canceled. New types are added without a version bump, so ignore the ones you do not recognise rather than failing.",
		],
	},
	{
		id: "retries",
		title: "Retries and delivery",
		level: 1,
		body: [
			"A delivery counts as successful when you return any 2xx status. Anything else, including a timeout, schedules a retry, and the dashboard shows every attempt with its response.",
		],
	},
	{
		id: "backoff-schedule",
		title: "Backoff schedule",
		level: 2,
		body: [
			"Retries run after 1 minute, 5 minutes, 30 minutes, 2 hours and 12 hours. After the last attempt the event is marked failed and can be replayed by hand for 30 days.",
		],
	},
	{
		id: "idempotency",
		title: "Idempotency",
		level: 2,
		body: [
			"The same event can arrive more than once. Store the event id you have processed and return 200 early when you see it again, so a retry never charges a customer twice.",
		],
	},
	{
		id: "testing-locally",
		title: "Testing locally",
		level: 1,
		body: [
			"Forward live events to your laptop with the CLI, or send a sample payload for any event type from the dashboard. Both use the same signing flow as production.",
		],
	},
	{
		id: "going-live",
		title: "Going to production",
		level: 1,
		body: [
			"Before you switch to live mode, rotate the test secret, confirm your endpoint answers inside the timeout under load, and alert on a run of failed deliveries.",
			"Keep the handler thin: verify, store the event, return 200, then do the heavy work from a queue.",
		],
	},
];

type LayoutProps = {
	variant: TOCVariant;
	/** `headings` passes the outline in; `page` reads it from the article. */
	source: "headings" | "page";
	style?: CSSProperties;
};

function Sections({ fromPage }: { fromPage: boolean }) {
	return (
		<>
			{SECTIONS.map((section) => {
				const Heading = section.level === 1 ? "h2" : "h3";
				return (
					<section key={section.id} className="space-y-3">
						<Heading
							id={fromPage ? undefined : section.id}
							className={
								section.level === 1
									? "text-lg font-semibold tracking-tight sm:text-xl"
									: "text-base font-semibold tracking-tight"
							}
						>
							{section.title}
						</Heading>
						{section.body.map((paragraph) => (
							<p key={paragraph} className="text-sm leading-7 text-muted-foreground">
								{paragraph}
							</p>
						))}
						{section.code && (
							<pre className="rounded-2xl bg-[#F7F7F6] p-4 text-xs leading-6 text-foreground [overflow-x:auto] dark:bg-background/50">
								<code>{section.code}</code>
							</pre>
						)}
					</section>
				);
			})}
		</>
	);
}

function DocsLayout({ variant, source, style }: LayoutProps) {
	const articleRef = useRef<HTMLElement>(null);
	const fromPage = source === "page";
	return (
		<div className="w-full">
			<div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
				{/* On a real page the window scrolls; this box stands in for it. */}
				<div className="h-[34rem] p-3 [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
					<div className="grid gap-4 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-12">
						<aside className="sticky top-0 z-20 self-start md:top-3 md:h-[calc(34rem-3.5rem)]">
							<TableOfContentsBlock
								variant={variant}
								style={style}
								offset={72}
								className={variant === "tray" ? "md:h-full" : undefined}
								{...(fromPage
									? { contentRef: articleRef }
									: { headings: SECTIONS.map(({ id, title, level }) => ({ id, title, level })) })}
							/>
						</aside>
						<article ref={articleRef} className="min-w-0 max-w-2xl space-y-8 pb-24 pt-1">
							<Sections fromPage={fromPage} />
						</article>
					</div>
				</div>
			</div>
		</div>
	);
}

function ReaderCard({ variant, source, style }: LayoutProps) {
	const articleRef = useRef<HTMLElement>(null);
	const fromPage = source === "page";
	return (
		<div className="w-full">
			<div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
				{/* One scroller for the whole card: scroll over the rail or the page, both move. */}
				<div className="h-[36rem] rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
					<div className="grid min-h-full md:grid-cols-[17rem_minmax(0,1fr)]">
						<aside className="z-20 bg-[#F7F7F6] dark:bg-background/50 max-md:sticky max-md:top-0 max-md:rounded-b-[1.75rem]">
							<div className="p-3 md:sticky md:top-0 md:flex md:h-[36rem] md:flex-col md:p-5">
								<div className="mb-5 hidden items-center gap-3 px-1 pt-1 md:flex">
									<span className="grid size-9 shrink-0 place-items-center rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
										<ZapIcon className="size-4" />
									</span>
									<span className="flex min-w-0 flex-col">
										<span className="text-sm font-medium">Webhooks</span>
										<span className="text-xs text-muted-foreground">Developer guide</span>
									</span>
								</div>
								<TableOfContentsBlock
									variant={variant}
									style={style}
									offset={72}
									className="md:min-h-0 md:flex-1"
									{...(fromPage
										? { contentRef: articleRef }
										: { headings: SECTIONS.map(({ id, title, level }) => ({ id, title, level })) })}
								/>
							</div>
						</aside>
						<article ref={articleRef} className="mx-auto w-full min-w-0 max-w-2xl space-y-8 px-5 pb-24 pt-6 sm:px-8 sm:pt-8 md:px-10 md:pt-10">
							<header className="space-y-3">
								<div className="flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
									<span className="rounded-full bg-[#F7F7F6] px-2.5 py-1 dark:bg-background/50">Guide</span>
									<span className="rounded-full bg-[#F7F7F6] px-2.5 py-1 dark:bg-background/50">8 min read</span>
								</div>
								<h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
									Handling webhooks reliably
								</h1>
								<p className="text-sm leading-7 text-muted-foreground">
									Verify, retry and replay events without dropping a payment.
								</p>
							</header>
							<Sections fromPage={fromPage} />
						</article>
					</div>
				</div>
			</div>
		</div>
	);
}

export default function TableOfContentsDemo({
	variant = "tray",
	color = "primary",
	source = "headings",
}: {
	variant?: TOCVariant;
	color?: string;
	source?: "headings" | "page";
}) {
	const Layout = variant === "well" ? ReaderCard : DocsLayout;
	return <Layout variant={variant} source={source} style={accentStyle(color)} />;
}
