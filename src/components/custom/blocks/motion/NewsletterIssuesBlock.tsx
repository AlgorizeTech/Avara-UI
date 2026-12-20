"use client";

import { Newsletter, type NewsletterProps } from "@/components/custom/blocks/motion/NewsletterBlock";

export type {
  NewsletterFormProps,
  NewsletterIssue,
  NewsletterProofProps,
} from "@/components/custom/blocks/motion/NewsletterBlock";

export type NewsletterIssuesProps = Omit<NewsletterProps, "variant" | "portraits">;

/** Sign-up with the form on the left and the latest issues fanned on the right. */
export function NewsletterIssues(props: NewsletterIssuesProps) {
  return <Newsletter {...props} variant="issues" />;
}

NewsletterIssues.Heading = Newsletter.Heading;
NewsletterIssues.Intro = Newsletter.Intro;
NewsletterIssues.Form = Newsletter.Form;
NewsletterIssues.Proof = Newsletter.Proof;
NewsletterIssues.Issues = Newsletter.Issues;

export default NewsletterIssues;
