import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("check-an-ai-agent-skill-before-you-install-it")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Know what a skill is and where it lives", text: "A skill is a folder with a SKILL.md file (plus optional scripts and reference files) that tells Claude Code, Codex, Cursor or another agent how to do a job. Its one-line description decides when the agent loads it, and its instructions can tell the agent to run commands. Installed skills live in folders like ~/.claude/skills, ~/.agents/skills, ~/.codex/skills and ~/.cursor/skills, or the same folders inside a project." },
  { name: "Check the skill before you install it", text: "Paste the skill's GitHub link into Skillland's free checker at skillland.io/check (or paste the SKILL.md at skillland.io/validate), or ask your agent to download it to a temporary folder and run the open-source skillland check command without installing anything. You get a score out of 100, a grade for Specification, Description, Structure and Security, and a fix for each finding." },
  { name: "Read the lines it flags", text: "Look at the Security findings first: piping a download straight into a shell, real-looking API keys, hidden characters, instructions to keep things from you, file paths where passwords live, and network calls. A warning is a reason to read those lines and ask your agent what they do, not automatic proof the skill is bad. Hidden text or real secrets are a reason not to install." },
  { name: "Check every skill you already have", text: "Run npx -p @skillland/validator skillland check --installed in your project folder. It checks every skill in your personal skill folders and in the project at once, so you can spot old or unknown skills, weak descriptions that never trigger, and risky lines, then remove what you don't use." },
  { name: "Fix your own skills and keep them checked", text: "If you write skills, install Skillland's three free companion skills with npx skills add skillland-io/skills, then type /skillland-fix followed by your skill's folder. It fixes what the checker found, asks you for facts it can't know, re-checks up to three times and shows you the changes. To keep skills in a GitHub repo checked on every pull request, add the free Skillland GitHub Action." },
];
const faq = [
  { q: "What is an AI agent skill, in plain English?", a: "It's a small instruction pack for your coding agent: a folder with a SKILL.md file that says what the skill does, when to use it and the steps to follow, sometimes with scripts the agent can run. Claude Code, Codex, Cursor and other agents that follow the open Agent Skills specification read the short description of every installed skill and load the full instructions when your request matches. That's why a skill can be very useful, and why a badly written or malicious one deserves a look before you install it." },
  { q: "If a skill scores an A, is it safe?", a: "Not automatically. Skillland says itself that it checks how a skill is written, not whether the skill is worth using. A high score means it follows the spec and official guidance and the security rules didn't spot known red flags. A careful bad actor could still write clean-looking instructions or hide something in a script, so for any skill that runs commands, ask your agent to explain every script and command in plain English before you say yes." },
  { q: "Is Skillland free?", a: "Yes. The browser checker, the security scan, the GitHub skill checker, the command-line tool (MIT licensed, on npm as @skillland/validator), the three companion skills and the GitHub Action are all free. The command-line tool and the companion skills need Node.js 20 or newer." },
  { q: "Does checking a skill send my files anywhere?", a: "The website checks what you paste, upload or link to. If a skill is private or has company details in it, use the command-line tool instead: it's a small open-source library that runs the same 63 checks on your own computer. Your coding agent still sends any files it reads to its AI provider, as usual." },
  { q: "My own skill never loads when I ask for it. Why?", a: "Usually the description. Agents match your request against that one line, and Skillland warns when it has no \"Use when\" part. End the description with Use when and the words people actually type, for example: \"Use when the user asks to make a demo GIF or video of the app.\" Then re-run the check; the Description area should go up." },
  { q: "One skill's install instructions use curl ... | sh. Should I skip it?", a: "Not necessarily. Lots of legitimate developer tools install that way, and the checker flags it because the agent would run whatever that link serves on the day. Read where the script comes from, prefer an install from a package manager or a pinned release if the author offers one, and if you go ahead, download the script first and have your agent explain it before running it." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const listPrompt = `List every agent skill I have installed, for this project and
for my user account (check .claude/skills, .agents/skills,
.codex/skills and .cursor/skills, and the same folders in my home
folder). For each one give me its name, its one-line description,
the folder it's in, and whether it includes scripts.
Don't change or run anything.`;
const precheckPrompt = `I want to install the agent skill at <PASTE GITHUB LINK>.
Don't install it yet.
1. Download it into a new temporary folder OUTSIDE this project:
   git clone --depth 1 <link> /tmp/skill-check
2. Run: npx -p @skillland/validator skillland check /tmp/skill-check
   Show me the score, the grade for each area and every
   Security finding and note, with its line.
3. In plain English, list every command, script and website the
   skill tells you to run or contact, and what data would be sent.
4. Tell me if anything asks you to hide things from me, read files
   that hold passwords or API keys, or download and run code.
Then stop and wait for my OK before installing anything.`;
const cliCmds = `# check one skill folder (or a SKILL.md file)
npx -p @skillland/validator skillland check ./my-skill

# check every skill installed for you and in this project
npx -p @skillland/validator skillland check --installed`;
const fixCmds = `# add Skillland's 3 companion skills (validate, fix, build)
npx skills add skillland-io/skills

# then, inside Claude Code, Codex or Cursor:
/skillland-fix .claude/skills/my-skill`;
const actionYaml = `# .github/workflows/skills.yml
name: Skills
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: skillland-io/check-action@v1
        with:
          path: skills
          min-score: 80
          min-area-grade: security=A`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to check an AI agent skill before you install it", description: g.description, totalTime: "PT15M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Skillland Validator", "Claude Code", "OpenAI Codex", "Cursor"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["skillland-validator", "claude-code", "openai-codex", "cursor", "tabretake", "no-slop-ui", "deskdive"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 16, 2026.</p>
      <p>Agent skills are everywhere now: one command like <code>npx skills add</code> and your coding agent learns to make demo videos (<T s="tabretake">TabRetake</T>), design cleaner screens (<T s="no-slop-ui">No Slop UI</T>) or click around your desktop (<T s="deskdive">DeskDive</T>). But a skill is a set of instructions your agent will follow, sometimes including commands it runs on your computer. This guide shows a 15-minute routine to check a skill before you install it, review the ones you already have, and fix your own, using <T s="skillland-validator">Skillland</T>, a free checker for <T s="claude-code">Claude Code</T>, <T s="openai-codex">Codex</T> and <T s="cursor">Cursor</T> skills that was shown on Hacker News on December 14, 2026.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="what">Step 1: Know what a skill is and where it lives</H2>
      <p>A skill is just a folder. Inside is a <code>SKILL.md</code> file that starts with a short header (a <code>name</code> and a one-line <code>description</code>), followed by instructions, and sometimes <code>scripts/</code> or <code>references/</code> folders. Your agent reads every installed skill&apos;s description and pulls in the full instructions when your request matches. To see what you already have, paste this into your agent:</p>
      <Code>{listPrompt}</Code>

      <H2 id="before">Step 2: Check the skill before you install it</H2>
      <p>The no-install way: open <a className="underline" href="https://skillland.io/check" rel="noopener">skillland.io/check</a> and paste a link to the skill&apos;s GitHub repo, folder or SKILL.md, or paste the file at <a className="underline" href="https://skillland.io/validate" rel="noopener">skillland.io/validate</a>. For a skill that isn&apos;t public, or if you&apos;d rather your agent do the legwork, paste this:</p>
      <Code>{precheckPrompt}</Code>
      <p>You get a score out of 100 (A from 90, F below 60) and a grade for each of four areas: Specification, Description, Structure and content, and Security. Each finding links to a rule page that quotes the official guidance it comes from, such as the Agent Skills spec, Anthropic, OpenAI and Cursor docs, and the OWASP Agentic Skills Top 10.</p>

      <H2 id="flags">Step 3: Read the lines it flags</H2>
      <p>Start with Security. Here&apos;s what the common findings mean and what to do:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Finding</th><th className="py-2">What it means for you</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Pipes a download into a shell (<code>curl ... | sh</code>)</td><td className="py-2">Your agent would run whatever that link serves that day. Common for real tools; read the source and prefer a package manager or pinned release.</td></tr>
        <tr><td className="py-2 pr-4">Real-looking API keys, tokens or passwords</td><td className="py-2">Someone&apos;s secret leaked into the skill. Don&apos;t copy it; tell the author.</td></tr>
        <tr><td className="py-2 pr-4">Hidden characters or injected instructions</td><td className="py-2">Text the AI reads but you can&apos;t easily see, or lines telling it to keep things from you. Don&apos;t install.</td></tr>
        <tr><td className="py-2 pr-4">Reads credential paths</td><td className="py-2">It points at places passwords or keys are stored. Ask your agent exactly why before going further.</td></tr>
        <tr><td className="py-2 pr-4">Calls the network (a note, no points off)</td><td className="py-2">Data can leave your computer. Check which website and what gets sent.</td></tr>
        <tr><td className="py-2 pr-4">No &quot;Use when&quot; in the description</td><td className="py-2">Not dangerous: the skill may just not load when you need it.</td></tr>
      </tbody></table></div>
      <p>Then skim the rest of the SKILL.md yourself. It&apos;s plain text and usually short; if an instruction surprises you, ask your agent what it would do.</p>

      <H2 id="installed">Step 4: Check every skill you already have</H2>
      <p>Skills pile up. In your project folder, run:</p>
      <Code>{cliCmds}</Code>
      <p><code>--installed</code> checks your personal skill folders (<code>~/.claude/skills</code>, <code>~/.agents/skills</code>, <code>~/.codex/skills</code>, <code>~/.cursor/skills</code>) and the same folders from your project up to the repo root, in one go. Plugin skills are left out. Delete skills you don&apos;t recognize or no longer use; fewer skills also means fewer descriptions crowding your agent&apos;s context. It needs Node.js 20 or newer.</p>

      <H2 id="fix">Step 5: Fix your own skills and keep them checked</H2>
      <p>If you wrote a skill (or your agent did), let the companion skills clean it up:</p>
      <Code>{fixCmds}</Code>
      <p><code>skillland-fix</code> only runs when you call it by name, because it edits files. It fixes the findings, asks you for things it can&apos;t guess (like when the skill should trigger), re-checks up to three rounds aiming for an A, and shows the diff at the end. <code>skillland-validate</code> only reports, and <code>skillland-build</code> writes a new skill through a short Q&amp;A. If your skills live in a GitHub repo, this free workflow checks them on every pull request and fails when one drops below your limit:</p>
      <Code>{actionYaml}</Code>

      <H2>Which option fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Just want to know if one skill is OK:</b> paste its GitHub link into <a className="underline" href="https://skillland.io/check" rel="noopener">skillland.io/check</a>, then read the Security findings.</li>
        <li><b>Install skills often:</b> keep the Step 2 prompt handy and run <code>skillland check --installed</code> once a month.</li>
        <li><b>Write skills for yourself or customers:</b> add the companion skills and the GitHub Action from Step 5.</li>
        <li><b>Worried about what a skill could reach if something goes wrong:</b> read <Link className="underline" href="/guides/check-what-a-hijacked-ai-agent-can-reach">what a hijacked AI coding agent could reach</Link> and <Link className="underline" href="/guides/run-ai-coding-agents-in-a-sandbox">how to run your agent in a sandbox</Link>, or give it a throwaway cloud computer like <T s="fly-sprites">Sprites</T>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>A skill is a SKILL.md folder your agent follows, sometimes with commands it runs, so look before you install.</li><li>Check it free at skillland.io or with <code>skillland check</code>, read the Security findings, and ask your agent to explain anything surprising.</li><li>Review everything you have with <code>--installed</code>, and fix and guard your own skills with the companion skills and GitHub Action. A good score isn&apos;t a guarantee; still read what a skill runs.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/check-a-repo-before-you-run-it">check a GitHub repo before you or your agent run it</Link>, <Link className="underline" href="/guides/use-a-github-repo">how to use someone else&apos;s GitHub repo</Link>, <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">add MCP servers to Claude Code and Codex</Link>, <Link className="underline" href="/use-case/coding-agents">the best AI coding agents</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
