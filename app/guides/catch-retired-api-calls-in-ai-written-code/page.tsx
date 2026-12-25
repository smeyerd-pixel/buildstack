import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("catch-retired-api-calls-in-ai-written-code")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Scan your repository for free", text: "Open Diffkind's free scanner, paste your public GitHub repository or a code snippet, and read the list of outdated or retired API calls, soonest to break first. No account is needed." },
  { name: "Connect Diffkind to your coding agent", text: "Add the Diffkind MCP server to Claude Code, Codex or Cursor. The public address needs no login and gives your agent current facts about what providers are retiring." },
  { name: "Ask your agent to check API calls before it finishes", text: "Tell your agent to check any code that calls Stripe, OpenAI, Anthropic, Shopify, Twilio or another outside API with Diffkind before it shows you the change, and to use the replacement the provider names." },
  { name: "Add pull request reviews on GitHub", text: "If your code lives on GitHub, install the Diffkind GitHub App on the repositories you choose and pick when it reviews: every pull request, or only when you comment @diffkind review. It comments on the line that will break and links the provider's page." },
  { name: "Fix, test and decide what blocks a merge", text: "Apply the suggested fix or ask your agent to fix it, run the app, and check the provider's linked page yourself. Leave the Diffkind check as a report at first, and only make it block merges once you trust it." },
];
const faq = [
  { q: "What is a retired API call?", a: "It is a call to a model, method, parameter or endpoint that the provider has shut down or plans to shut down. The code still looks fine and your tests may still pass, but the call fails once the shutdown date arrives, or already fails if the date has passed." },
  { q: "Why does my AI coding agent write retired API calls?", a: "An AI model learns an API from the code it was trained on, and much of that code uses older names. Shutdowns that happened after its training are things it never saw, so it can suggest a model or endpoint that no longer works." },
  { q: "Is Diffkind free?", a: "Public repository scans, snippet checks and shutdown emails are free with no account. Open-source projects are free forever, including pull request reviews. Private repositories are free during early access and start with 100 credits, where each pull request review or private scan uses 1 credit." },
  { q: "Is this the same as Dependabot or a general AI code reviewer?", a: "No. Dependabot updates the packages you install, but a package can be current while the call you make with it is wrong or retired. General reviewers judge code by what their model learned. Diffkind checks each API call against the provider's current docs and links the page it relied on, and it can run next to other reviewers." },
  { q: "Which languages and APIs does Diffkind support?", a: "Diffkind reads JavaScript, TypeScript and Python, plus npm and PyPI dependency files. It checks calls to outside APIs; Stripe, Shopify, OpenAI, Anthropic, Twilio, SendGrid and AWS are in its catalog." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const scanNote = `Free scan, no account: https://diffkind.com/scan
Paste your public GitHub repository (owner/name or link) or a code snippet.
Read the results from the top: the calls that break soonest come first.`;
const mcpSetup = `# Claude Code (the public address needs no login)
claude mcp add --transport http diffkind https://diffkind.com/mcp/public

# Codex
codex mcp add diffkind --url https://diffkind.com/mcp/public

# Cursor: put this in mcp.json
# { "mcpServers": { "diffkind": { "url": "https://diffkind.com/mcp/public" } } }`;
const checkPrompt = `Before you finish this change, check every call to an outside API
(Stripe, OpenAI, Anthropic, Shopify, Twilio, SendGrid or others) with Diffkind.
If a model, method or endpoint is retired or being retired, switch to the
replacement Diffkind names and tell me the line, the date and the source page.
If you are not sure, say so instead of guessing.`;
const integrationPrompt = `Before you start this integration with <provider>, look up its current
API version, official SDK and recent breaking changes with Diffkind.
List what providers are retiring soon that we use, soonest first.
Then write the code using only current names.`;
const fixPrompt = `Fix the Diffkind findings in this pull request.
For each one, open the provider page it links to, make the smallest change,
and explain in one sentence why the old call would break.
Don't change anything else. Then run the tests and the app and tell me the result.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to catch retired API calls in AI-written code before you merge", description: g.description, totalTime: "PT20M",
      tool: ["Diffkind", "Claude Code", "OpenAI Codex", "GitHub"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["diffkind", "openqodex", "coderabbit-verify", "claude-code", "openai-codex"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 25, 2026.</p>
      <p>Your AI coding agent adds a payment or AI feature, the tests pass, and weeks later the feature breaks in production because the provider retired the model or endpoint it calls. This happens because agents write API calls from the code they were trained on, which often uses older names. <T s="diffkind">Diffkind</T>, which launched on Product Hunt on December 25, 2026, checks those calls against the provider&apos;s current docs. This guide shows a simple routine to catch retired or broken API calls before you merge.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="scan">Step 1: Scan your repository for free</H2>
      <p>Start with what you already have. Diffkind scanned 12,099 active open-source projects from December 17 to 19, 2026, and found 447 (about 1 in 27) calling an API that was retired or about to be. A model name is only a piece of text, so tests rarely notice.</p>
      <Code>{scanNote}</Code>
      <p>The free scan finds retired API calls and outdated SDKs. For each finding, open the linked provider page and confirm it yourself before changing code.</p>

      <H2 id="connect">Step 2: Connect Diffkind to your coding agent</H2>
      <p>Scanning after the fact helps, but it is better if your agent checks while it writes. MCP is the standard way to plug extra tools into AI agents; our guide on <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">adding MCP servers to Claude Code and Codex</Link> explains it. Restart your agent after adding the server.</p>
      <Code>{mcpSetup}</Code>
      <p>The public address gives API facts and docs only. If you sign up and use <code>https://diffkind.com/mcp</code> instead, your agent can also read the issues Diffkind found in your repositories. Note that when your agent asks Diffkind to check code, the code it passes is sent to Diffkind.</p>

      <H2 id="check">Step 3: Ask your agent to check API calls before it finishes</H2>
      <p>Give your agent a standing instruction, or paste this when it works on payments, AI features or other outside services:</p>
      <Code>{checkPrompt}</Code>
      <p>Before starting a new integration, ask for the current facts first:</p>
      <Code>{integrationPrompt}</Code>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Check a public repo or snippet once</td><td className="py-2 pr-4">The free Diffkind scan, no account</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">See what providers are retiring</td><td className="py-2 pr-4">The Diffkind deprecation radar</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Stop your agent writing retired calls</td><td className="py-2 pr-4">The Diffkind MCP server in Claude Code, Codex or Cursor</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Catch bad API calls in each pull request</td><td className="py-2 pr-4">Diffkind pull request reviews through the GitHub App</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Get a general second opinion on your code</td><td className="py-2 pr-4">OpenQodex or CodeRabbit Verify</td></tr>
        </tbody>
      </table></div>
      <p>The MCP server finds deprecations that name something, like a model, method, parameter or endpoint. Bugs such as a list that stops at the first page or a webhook nobody verifies need a pull request review.</p>

      <H2 id="reviews">Step 4: Add pull request reviews on GitHub</H2>
      <p>Pull request reviews check the changed lines on each push, or when you comment <code>@diffkind review</code>. A comment lands on the line that breaks, with the provider&apos;s page and a suggested change you can apply in one click. There is no config file and no CI job to add. If only an owner can install apps in your GitHub organization, they need to approve it first.</p>
      <p>Diffkind looks only at API calls and stays quiet when a change touches none. Besides retired calls, reviews look for lists that stop at the first page, Stripe payments that can run twice without an idempotency key, retries that multiply, and unverified webhooks.</p>

      <H2 id="fix">Step 5: Fix, test and decide what blocks a merge</H2>
      <Code>{fixPrompt}</Code>
      <p>By default the Diffkind check only reports. To block merges, choose &quot;Fail on high severity&quot; and require the Diffkind check in GitHub branch protection, once you have seen that its findings are right for your project. If a comment misses context, reply <code>@diffkind explain</code> for the reasoning or <code>@diffkind ignore here</code> to hide that finding in the file. For a wider check before you ship, see our guide on <Link className="underline" href="/guides/check-ai-code-before-you-ship">checking AI-written code before you ship it</Link>.</p>

      <H2 id="other">Other tools in this guide</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><b>A second AI review before you push:</b> <T s="openqodex">OpenQodex</T> is a free, open-source reviewer. See <Link className="underline" href="/guides/get-a-second-ai-review-before-you-push">how to get a second AI to review your code before you push it</Link>.</li>
        <li><b>Checking that a change does what it should:</b> <T s="coderabbit-verify">CodeRabbit Verify</T> helps check AI-written changes.</li>
        <li><b>Your coding agents:</b> <T s="claude-code">Claude Code</T> and <T s="openai-codex">OpenAI Codex</T> can both connect to the Diffkind MCP server.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Run the free Diffkind scan on your repository or a snippet to find retired or outdated API calls.</li><li>Connect the Diffkind MCP server to Claude Code, Codex or Cursor, and ask your agent to check outside API calls before it finishes.</li><li>Add pull request reviews on GitHub, fix what they find, test, and only then decide whether the check should block merges.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI code before you ship</Link>, <Link className="underline" href="/guides/get-a-second-ai-review-before-you-push">get a second AI to review your code before you push</Link>, <Link className="underline" href="/guides/make-ai-coding-agent-write-modern-web-code">stop your AI coding agent writing outdated JavaScript</Link>, <Link className="underline" href="/guides/let-ai-review-and-approve-your-pull-requests">let AI review and approve your pull requests</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
