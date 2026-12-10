import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("check-your-app-packages-for-security-holes")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Find your app's lockfile", text: "Every app built with packages has a lockfile listing the exact version of every package it uses, including the ones those packages pulled in. For JavaScript apps it's package-lock.json, pnpm-lock.yaml, yarn.lock or bun.lock in your project folder; for Python it's requirements.txt, poetry.lock or uv.lock. Not sure? Ask your agent which lockfile your project uses." },
  { name: "Scan it for free with Fencer Intel", text: "Open intel.fencer.dev, click Check your stack and drop the lockfile in. No account or card. You get every known security hole in the exact versions you use, with the ones attackers are actively exploiting at the top, plus the version that fixes each one." },
  { name: "Fix the exploited and critical ones first", text: "Don't try to fix everything at once. Copy the top findings (exploited, then critical, then high) into your coding agent and ask it to upgrade only those packages to the fixed versions, run your app and tests, and save a version with git so you can undo it." },
  { name: "Make your agent check packages before it installs them", text: "Add Fencer Intel's free MCP server to Claude Code, Codex, Cursor or OpenCode with one line, and paste a short rule into your AGENTS.md or CLAUDE.md file so the agent looks up a package and version before adding or upgrading it." },
  { name: "Get told when a new hole affects you", text: "Your scan comes with a private report page and a feed. Add the feed to Slack or an RSS reader so you hear the moment a new problem hits a version you use, and re-scan whenever your agent adds or upgrades packages." },
];
const faq = [
  { q: "What is a \"known security hole\" in a package?", a: "When someone finds a security bug in a popular package, it gets a public ID (like CVE-2021-44228, the famous Log4j bug) and a list of the versions it affects and the version that fixes it. Attackers read the same lists, so an app still running an affected version is an easy target. Checking your lockfile just means comparing your versions against those lists." },
  { q: "Is it safe to upload my lockfile?", a: "A lockfile lists package names and versions, not your code, passwords or API keys (those should never be in it; if you see one, remove it and change the key). Fencer says the file is read on its server, then discarded, and only the package list is kept for your report. If you'd rather upload nothing, the package-list option or the MCP server lets you check specific packages instead." },
  { q: "The scan found 60 issues. Is my app hacked?", a: "No. It means your app uses versions with known problems, which is very common with AI-built apps because agents install a lot of packages. Most issues are low risk or in packages that only run while you develop. Fix the ones marked exploited or critical first, then high, and let the rest wait for your next round of upgrades." },
  { q: "A clean scan means I'm safe, right?", a: "Not quite. It means nothing has been publicly reported for those versions yet. Brand-new bugs, mistakes in your own code (like a page that shows other users' data) and leaked API keys won't show up. For those, see our guides on checking AI code before you ship and checking your Lovable app for data leaks." },
  { q: "Do I need this if GitHub already sends me Dependabot alerts?", a: "If your code is on GitHub, turn on Dependabot alerts too: they're free and email you about affected packages. Fencer Intel adds three things beginners find useful: it ranks issues by whether attackers actually exploit them, it works on any lockfile without connecting a repo, and its MCP server lets your agent check a package before it's ever installed, not after." },
  { q: "When is a paid security tool worth it?", a: "Once you have paying customers or sensitive data. Tools like Amnify go beyond package lists: they audit your own code and cloud settings, safely attack your running app, review each pull request and send fixes as pull requests, but cost money after a short free trial." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const findPrompt = `Which lockfile does this project use (for example
package-lock.json, pnpm-lock.yaml, yarn.lock, bun.lock,
requirements.txt or uv.lock)? Tell me its exact path.
Don't change anything.`;
const fixPrompt = `A security scan of our lockfile found these problems:
[paste the exploited and critical findings: package, version,
fixed version]
1. Upgrade ONLY these packages to the fixed version (or the
   nearest version that includes the fix). Nothing else.
2. If an upgrade could break something, tell me before doing it.
3. Run the app and the tests, and tell me what to click to check
   it still works.
4. Save this as one git commit: "Security: upgrade vulnerable packages".`;
const mcpLines = `# Claude Code
claude mcp add --transport http fencer-intel https://intel.fencer.dev/mcp

# Codex
codex mcp add fencer-intel --url https://intel.fencer.dev/mcp

# Cursor: add this to .cursor/mcp.json
{ "mcpServers": { "fencer-intel": { "url": "https://intel.fencer.dev/mcp" } } }`;
const agentsRule = `## Dependencies and vulnerabilities
Use the Fencer Intel MCP server (https://intel.fencer.dev/mcp).
- Before adding or upgrading any package, call check_stack with
  the package and exact version (or the lockfile contents).
- If it has a known vulnerability, pick the fixed version or ask
  me before installing it.
- No matches means none reported, not that the package is safe.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to check your app's packages for known security holes", description: g.description, totalTime: "PT20M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Fencer Intel", "Claude Code", "Codex", "Cursor"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["fencer-intel", "amnify", "cloneguard", "claude-code", "openai-codex", "cursor"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 10, 2026.</p>
      <p>Every time your AI coding agent runs <code>npm install</code> or <code>pip install</code>, it adds packages written by strangers, and those packages pull in more packages. A typical AI-built web app ends up with hundreds. When a security bug is found in one of them, it&apos;s published for everyone to see, attackers included. The good news: checking whether your app is affected now takes about 20 minutes and costs nothing. This guide uses <T s="fencer-intel">Fencer Intel</T>, a free vulnerability lookup that launched on Product Hunt on December 9, and walks you through a 5-step routine you can repeat every time your agent adds packages.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="lockfile">Step 1: Find your app&apos;s lockfile</H2>
      <p>Your <code>package.json</code> (or <code>requirements.txt</code>) says roughly which packages you want. The lockfile records the exact versions that actually got installed, including the hidden ones underneath, and that&apos;s what a security check needs. It sits in the main project folder. If you don&apos;t see one, ask your agent:</p>
      <Code>{findPrompt}</Code>
      <p className="text-sm text-gray-500">Built your app in Lovable, Bolt or Replit? Connect it to GitHub (or download the code) and the lockfile will be in the project. Not sure how? See <Link className="underline" href="/guides/use-a-github-repo">how to use a GitHub repo</Link>.</p>

      <H2 id="scan">Step 2: Scan it for free</H2>
      <p>Go to <a className="underline" href="https://intel.fencer.dev/stack" rel="noopener">intel.fencer.dev/stack</a> and drop in your lockfile. It reads 25 formats (npm, pnpm, Yarn, Bun, Python, Go, Rust, Ruby, PHP, Swift and more, plus GitHub workflow files and container SBOMs) and checks the indirect packages too, not just the ones you picked. Behind the scenes it merges the main public sources (the CVE List, GitHub advisories, OSV, NVD, the EU database and Linux distro advisories) into one entry per problem, and flags the ones that matter most:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Label you&apos;ll see</th><th className="py-2 pr-4">What it means</th><th className="py-2">What to do</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">CISA KEV / exploited</td><td className="py-2 pr-4">The US cyber agency has confirmed attackers are using it right now</td><td className="py-2">Fix today</td></tr>
        <tr><td className="py-2 pr-4">Public exploit</td><td className="py-2 pr-4">Ready-made attack code is online</td><td className="py-2">Fix today</td></tr>
        <tr><td className="py-2 pr-4">Critical (CVSS 9+)</td><td className="py-2 pr-4">Very serious if reached</td><td className="py-2">Fix this week</td></tr>
        <tr><td className="py-2 pr-4">EPSS score</td><td className="py-2 pr-4">The estimated chance it gets exploited soon (0.1 = 10%)</td><td className="py-2">Higher score, sooner fix</td></tr>
        <tr><td className="py-2 pr-4">Medium / low</td><td className="py-2 pr-4">Harder to abuse, or only matters in rare setups</td><td className="py-2">Batch into your next upgrade</td></tr>
      </tbody></table></div>

      <H2 id="fix">Step 3: Fix the exploited and critical ones first</H2>
      <p>Each finding lists the version that fixes it. Hand just the top ones to your agent, so it doesn&apos;t upgrade everything and break your app:</p>
      <Code>{fixPrompt}</Code>
      <p>Then scan the new lockfile again to confirm those findings are gone. If an upgrade breaks something, <code>git revert</code> (or asking the agent to undo the last commit) gets you back. More on testing your agent&apos;s work in <Link className="underline" href="/guides/check-ai-code-before-you-ship">how to check AI-written code before you ship it</Link>.</p>

      <H2 id="agent">Step 4: Make your agent check before it installs</H2>
      <p>Fixing after the fact is fine; never installing the bad version is better. Fencer Intel has a free MCP server (no account or key) that gives your agent four lookup tools, including <code>check_stack</code>. Add it with one line:</p>
      <Code>{mcpLines}</Code>
      <p>Then paste this rule into your project&apos;s <code>AGENTS.md</code> (Codex, Cursor and most agents) or <code>CLAUDE.md</code> (Claude Code), so the agent actually uses it:</p>
      <Code>{agentsRule}</Code>
      <p className="text-sm text-gray-500">New to MCP? See <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">how to add MCP servers to Claude Code and Codex</Link>. Fencer says it logs which tool was called (with personal data removed) but never your lockfile&apos;s contents or the answers.</p>

      <H2 id="alerts">Step 5: Get told when a new hole affects you</H2>
      <p>New problems are published every day (Fencer&apos;s feed showed hundreds in the last 24 hours when we checked), so a scan is a snapshot. Your report page comes with its own feed of new matches for your exact versions. In Slack, type <code>/feed subscribe</code> followed by the feed link to get each new one in a channel, or paste the link into any RSS reader. If your code is on GitHub, also turn on Dependabot alerts in the repoturn on Dependabot alerts in the repo&apos;s Security settings; it&apos;s freeapos;s settings; itturn on Dependabot alerts in the repo&apos;s Security settings; it&apos;s freeapos;s free. And re-scan after any session where your agent added or upgraded packages, because your lockfile changes and the old report won&apos;t know.</p>

      <H2 id="more">Going further</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Someone sent you a repo to run:</b> check it before installing anything with <T s="cloneguard">CloneGuard</T>; see <Link className="underline" href="/guides/check-a-repo-before-you-run-it">how to check a repo before you run it</Link>.</li>
        <li><b>You have paying customers:</b> <T s="amnify">Amnify</T> (also on Product Hunt December 9) runs AI security agents that audit your own code and cloud accounts, safely attack your running app and send fixes as pull requests. It has a 7-day free trial, then plans start at €192 a month.</li>
        <li><b>Worried about what your agent itself can reach:</b> see <Link className="underline" href="/guides/check-what-a-hijacked-ai-agent-can-reach">what a hijacked AI agent could reach</Link> and <Link className="underline" href="/guides/run-ai-coding-agents-in-a-sandbox">running coding agents in a sandbox</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Your lockfile lists every package version your app uses; scan it free at Fencer Intel, no account.</li><li>Fix exploited and critical findings first, with a narrow prompt and a git save point, then re-scan.</li><li>Add the free MCP server and an AGENTS.md rule so your agent checks packages before installing, and subscribe to your report&apos;s feed for new matches.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/check-your-lovable-app-for-data-leaks">check your Lovable app for data leaks</Link>, <Link className="underline" href="/guides/keep-ai-code-behind-a-quality-gate">keep AI code behind a quality gate</Link>, <Link className="underline" href="/use-case/coding-agents">the best AI coding agents</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
