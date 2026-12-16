import type { AgentStatus } from "./AgentGraphBlock";

// ==========================================
// The live animation of AgentGraph as data. A script says which agent is in which state at
// each step and where the light travels. Ids are the `id` fields of your own `data` tree.
// Write your own, or start from one of the two shipped here and change the text.
// ==========================================

/** What one agent shows while the script plays. */
export type AgentLiveState = { status: AgentStatus; tokens: number; activity: string; glow: boolean };

/** Agent id to its live state. */
export type AgentStateMap = Record<string, AgentLiveState>;

export type AgentScriptStep = {
  /** Milliseconds this step stays before the next one starts. */
  delay: number;
  /** The light that travels between two agents during this step. */
  beam?: { from: string; to: string } | null;
  /** The states for this step; start from `prev` to change only some agents. */
  update: (prev: AgentStateMap) => AgentStateMap;
};

export type AgentScript = {
  /** The states shown before the first step runs (and on the server). */
  initial: AgentStateMap;
  /** The loop: after the last step it starts again. */
  steps: AgentScriptStep[];
  /** The line an agent shows after you approve it, by agent id. Default "Approved". */
  approved?: Record<string, string>;
};

/** A software team: lead, researcher, web search, coder, linter, test runner, reviewer, docs writer. */
export const ENGINEERING_SCRIPT: AgentScript = {
  initial: {
    lead: { status: "working", tokens: 36000, activity: "Planning the fix", glow: false },
    researcher: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
    "web-search": { status: "idle", tokens: 0, activity: "Idle", glow: false },
    coder: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
    linter: { status: "idle", tokens: 0, activity: "Idle", glow: false },
    "test-runner": { status: "idle", tokens: 0, activity: "Idle", glow: false },
    reviewer: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
    "docs-writer": { status: "idle", tokens: 0, activity: "Idle", glow: false },
  },
  approved: { lead: "Merged PR #482" },
  steps: [
    // 0: Initial state - Lead planning
    {
      delay: 1400,
      beam: null,
      update: () => ({
        lead: { status: "working", tokens: 36000, activity: "Planning the fix", glow: false },
        researcher: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
        "web-search": { status: "idle", tokens: 0, activity: "Idle", glow: false },
        coder: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
        linter: { status: "idle", tokens: 0, activity: "Idle", glow: false },
        "test-runner": { status: "idle", tokens: 0, activity: "Idle", glow: false },
        reviewer: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
        "docs-writer": { status: "idle", tokens: 0, activity: "Idle", glow: false },
      }),
    },
    // 1: Lead switches to "Delegating", light travels to Researcher
    {
      delay: 850,
      beam: { from: "lead", to: "researcher" },
      update: (prev) => ({
        ...prev,
        lead: { ...prev.lead, tokens: 44000, activity: "Delegating" },
      }),
    },
    // 2: Researcher receives handoff (Gradient Floor glow), starts working
    {
      delay: 1500,
      beam: null,
      update: (prev) => ({
        ...prev,
        researcher: { status: "working", tokens: 32000, activity: "Reading the bug report", glow: true },
      }),
    },
    // 3: Researcher traces cart.ts, hands off to Web search
    {
      delay: 800,
      beam: { from: "researcher", to: "web-search" },
      update: (prev) => ({
        ...prev,
        researcher: { status: "working", tokens: 62000, activity: "Tracing cart.ts", glow: false },
      }),
    },
    // 4: Web search receives handoff (glow), starts searching
    {
      delay: 1400,
      beam: null,
      update: (prev) => ({
        ...prev,
        "web-search": { status: "working", tokens: 14000, activity: "Searching docs", glow: true },
      }),
    },
    // 5: Web search completes, returns to Researcher
    {
      delay: 800,
      beam: { from: "web-search", to: "researcher" },
      update: (prev) => ({
        ...prev,
        "web-search": { status: "done", tokens: 26000, activity: "Found 3 matches", glow: false },
        researcher: { status: "working", tokens: 88000, activity: "Comparing reports", glow: false },
      }),
    },
    // 6: Researcher completes, returns to Lead
    {
      delay: 850,
      beam: { from: "researcher", to: "lead" },
      update: (prev) => ({
        ...prev,
        researcher: { status: "done", tokens: 104000, activity: "Found the cause", glow: false },
        lead: { status: "working", tokens: 58000, activity: "Assigning the patch", glow: false },
      }),
    },
    // 7: Lead hands off to Coder
    {
      delay: 800,
      beam: { from: "lead", to: "coder" },
      update: (prev) => ({
        ...prev,
        lead: { ...prev.lead, activity: "Watching the patch" },
      }),
    },
    // 8: Coder receives handoff (cyan Gradient Floor glow), starts editing
    {
      delay: 1600,
      beam: null,
      update: (prev) => ({
        ...prev,
        coder: { status: "working", tokens: 76000, activity: "Editing cart.ts", glow: true },
      }),
    },
    // 9: Coder writes tests, hands off to Linter
    {
      delay: 750,
      beam: { from: "coder", to: "linter" },
      update: (prev) => ({
        ...prev,
        coder: { status: "working", tokens: 112000, activity: "Writing 2 tests", glow: false },
      }),
    },
    // 10: Linter runs
    {
      delay: 1100,
      beam: null,
      update: (prev) => ({
        ...prev,
        linter: { status: "working", tokens: 13000, activity: "Linting 3 files", glow: true },
      }),
    },
    // 11: Linter finishes, hands off to Test runner
    {
      delay: 750,
      beam: { from: "coder", to: "test-runner" },
      update: (prev) => ({
        ...prev,
        linter: { status: "done", tokens: 15000, activity: "All clean", glow: false },
        coder: { ...prev.coder, tokens: 136000, activity: "Waiting on tests" },
      }),
    },
    // 12: Test runner runs
    {
      delay: 1300,
      beam: null,
      update: (prev) => ({
        ...prev,
        "test-runner": { status: "working", tokens: 37000, activity: "182/214 passing", glow: true },
      }),
    },
    // 13: Test runner finishes (214/214 pass), Coder finishes PR #482 (86% orange meter)
    {
      delay: 900,
      beam: { from: "test-runner", to: "coder" },
      update: (prev) => ({
        ...prev,
        "test-runner": { status: "done", tokens: 47000, activity: "All 214 pass", glow: false },
        coder: { status: "done", tokens: 172000, activity: "Opened PR #482", glow: false },
      }),
    },
    // 14: Coder hands off to Reviewer
    {
      delay: 850,
      beam: { from: "lead", to: "reviewer" },
      update: (prev) => ({
        ...prev,
      }),
    },
    // 15: Reviewer receives handoff (emerald Gradient Floor), reviews PR
    {
      delay: 1500,
      beam: null,
      update: (prev) => ({
        ...prev,
        reviewer: { status: "working", tokens: 68000, activity: "Reading the diff", glow: true },
      }),
    },
    // 16: Reviewer delegates to Docs writer
    {
      delay: 750,
      beam: { from: "reviewer", to: "docs-writer" },
      update: (prev) => ({
        ...prev,
        reviewer: { status: "working", tokens: 94000, activity: "Checking the tests", glow: false },
      }),
    },
    // 17: Docs writer writes notes
    {
      delay: 1300,
      beam: null,
      update: (prev) => ({
        ...prev,
        "docs-writer": { status: "working", tokens: 36000, activity: "Writing the release note", glow: true },
      }),
    },
    // 18: Docs writer completes, Reviewer approves
    {
      delay: 800,
      beam: { from: "docs-writer", to: "reviewer" },
      update: (prev) => ({
        ...prev,
        "docs-writer": { status: "done", tokens: 45000, activity: "Note written", glow: false },
        reviewer: { status: "done", tokens: 104000, activity: "Approved PR #482", glow: false },
      }),
    },
    // 19: Reviewer hands back to Lead
    {
      delay: 850,
      beam: { from: "reviewer", to: "lead" },
      update: (prev) => ({
        ...prev,
      }),
    },
    // 20: Settled State: Lead enters "Needs you" (amber badge, Merge PR #482?, 66k)
    {
      delay: 3400,
      beam: null,
      update: (prev) => ({
        ...prev,
        lead: { status: "needs-you", tokens: 66000, activity: "Merge PR #482?", glow: true },
      }),
    },
  ],
};

/** A newsroom: editor, researcher, writer, fact checker, SEO. */
export const EDITORIAL_SCRIPT: AgentScript = {
  initial: {
    editor: { status: "working", tokens: 24000, activity: "Delegating", glow: false },
    researcher: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
    writer: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
    "fact-checker": { status: "idle", tokens: 0, activity: "Idle", glow: false },
    seo: { status: "idle", tokens: 0, activity: "Idle", glow: false },
  },
  approved: { editor: "Published launch post" },
  steps: [
    // 0: Editor planning & delegating
    {
      delay: 1300,
      beam: null,
      update: () => ({
        editor: { status: "working", tokens: 24000, activity: "Delegating", glow: false },
        researcher: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
        writer: { status: "idle", tokens: 0, activity: "Waiting for work", glow: false },
        "fact-checker": { status: "idle", tokens: 1000, activity: "Idle", glow: false },
        seo: { status: "idle", tokens: 640, activity: "Idle", glow: false },
      }),
    },
    // 1: Editor -> Researcher beam
    {
      delay: 850,
      beam: { from: "editor", to: "researcher" },
      update: (prev) => ({
        ...prev,
        editor: { ...prev.editor, tokens: 30000, activity: "Delegating" },
      }),
    },
    // 2: Researcher working
    {
      delay: 1600,
      beam: null,
      update: (prev) => ({
        ...prev,
        researcher: { status: "working", tokens: 48000, activity: "Reading 42 tickets", glow: true },
      }),
    },
    // 3: Researcher done -> returns to Editor
    {
      delay: 850,
      beam: { from: "researcher", to: "editor" },
      update: (prev) => ({
        ...prev,
        researcher: { status: "done", tokens: 74000, activity: "Summarized 6 features", glow: false },
        editor: { status: "working", tokens: 38000, activity: "Assigning draft", glow: false },
      }),
    },
    // 4: Editor -> Writer beam
    {
      delay: 850,
      beam: { from: "editor", to: "writer" },
      update: (prev) => ({
        ...prev,
      }),
    },
    // 5: Writer working
    {
      delay: 1400,
      beam: null,
      update: (prev) => ({
        ...prev,
        writer: { status: "working", tokens: 42000, activity: "Drafting launch post", glow: true },
      }),
    },
    // 6: Writer -> Fact checker beam
    {
      delay: 750,
      beam: { from: "writer", to: "fact-checker" },
      update: (prev) => ({
        ...prev,
        writer: { status: "working", tokens: 68000, activity: "Checking claims", glow: false },
      }),
    },
    // 7: Fact checker working
    {
      delay: 1200,
      beam: null,
      update: (prev) => ({
        ...prev,
        "fact-checker": { status: "working", tokens: 18000, activity: "Verifying 8 metrics", glow: true },
      }),
    },
    // 8: Fact checker done -> Writer -> SEO beam
    {
      delay: 750,
      beam: { from: "writer", to: "seo" },
      update: (prev) => ({
        ...prev,
        "fact-checker": { status: "done", tokens: 24000, activity: "All 8 verified", glow: false },
        writer: { status: "working", tokens: 84000, activity: "Optimizing copy", glow: false },
      }),
    },
    // 9: SEO working
    {
      delay: 1200,
      beam: null,
      update: (prev) => ({
        ...prev,
        seo: { status: "working", tokens: 12000, activity: "Scoring keywords", glow: true },
      }),
    },
    // 10: SEO done, Writer done -> returns to Editor
    {
      delay: 850,
      beam: { from: "writer", to: "editor" },
      update: (prev) => ({
        ...prev,
        seo: { status: "done", tokens: 16000, activity: "Score 96/100", glow: false },
        writer: { status: "done", tokens: 102000, activity: "Draft ready", glow: false },
      }),
    },
    // 11: Settled State: Editor enters "Needs you"
    {
      delay: 3400,
      beam: null,
      update: (prev) => ({
        ...prev,
        editor: { status: "needs-you", tokens: 48000, activity: "Publish launch post?", glow: true },
      }),
    },
  ],
};
