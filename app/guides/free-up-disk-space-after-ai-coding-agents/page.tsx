import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("free-up-disk-space-after-ai-coding-agents")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "See where the space actually went", text: "Before deleting anything, look. Run the three copy-paste checks below in Terminal (they only read, they change nothing) or open Furl's Overview. On an AI builder's Mac the big four are usually extra project copies (worktrees), dependency folders like node_modules, local AI models, and package caches." },
  { name: "Install Furl and give it your projects folder", text: "Download Furl free from getfurl.app (macOS 14 or later, Apple silicon or Intel), drag it to Applications and open it. Turn on Full Disk Access when it asks, and add the folder where your projects live so it can find them. Leave the default Move to Trash setting on, so every cleanup can be undone." },
  { name: "Remove the project copies your agents already merged", text: "Open Git Worktrees. Furl marks each extra copy as merged, squash-merged or active from your local Git history. Tick only merged ones you recognise; ones with uncommitted changes are never ticked for you. If you're unsure about one, leave it." },
  { name: "Clear rebuildable caches, then decide on old models", text: "In Caches & Junk, clean the items rated Safe: stale node_modules, build folders and package caches all come back with one install or build. Local AI models are never ticked for you; remove only the ones you stopped using, because they can be many gigabytes to download again." },
  { name: "Stop leftover dev servers and keep it tidy", text: "Open Processes & Sessions to see dev servers and watchers that closed agent sessions left running, with the memory each holds, and stop the ones you don't need. Then empty the Trash when you're sure, and either check once a month or turn on Auto-Sweep for safe items." },
];
const faq = [
  { q: "Why do AI coding agents use so much disk space?", a: "When an agent works on a task in parallel with others, it usually gets its own full copy of your project (a Git worktree), and that copy often gets its own node_modules or build folder, which can be hundreds of megabytes each. Add a few local models you tried once (often 2 GB to 40 GB or more each) and package caches that never shrink, and a few weeks of agent work can add tens of gigabytes without you noticing." },
  { q: "Is it safe to delete node_modules?", a: "Yes, for a project you're not running right now. node_modules only holds downloaded packages; your code isn't in there. The next time you (or your agent) run npm install, pnpm install or the app's start command, it comes back. Furl also leaves node_modules alone if the project changed recently (within 30 days by default)." },
  { q: "Can I just delete the worktree folders in Finder?", a: "Better not. Git keeps a record of every worktree, and a folder deleted by hand leaves a stale record that can stop that branch from being checked out again. Remove them with Furl or with git worktree remove, which refuses if there are uncommitted changes. If you already deleted one by hand, run git worktree prune in the main project to tidy up." },
  { q: "Will I lose my Claude Code or Codex chat history?", a: "Not with this routine. Settings and past sessions live in small hidden folders like ~/.claude and ~/.codex, usually a few hundred megabytes at most, and they aren't part of the cleanup. Leave them unless you really mean to lose your history." },
  { q: "Does Furl cost anything or upload my files?", a: "It's free and open source (MIT), with an optional pay-what-you-like amount. It needs no account and works offline; its optional Smart Review uses Apple's on-device model and only sees file names, sizes and dates, never what's inside. It shares anonymous totals (like space freed) for its public counter, never file names or paths." },
  { q: "I'm on Windows or Linux. What can I do?", a: "Furl is Mac-only. The ideas are the same everywhere: list worktrees with git worktree list and remove merged ones with git worktree remove, delete node_modules in projects you're not using, remove unused models with ollama rm, and clear your package manager's cache with its own command (for example npm cache clean --force)." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const checks = `# 1. How full is the disk? (look at "Avail")
df -h ~

# 2. Your biggest folders in your projects folder (change ~/Projects if yours is elsewhere)
du -sh ~/Projects/* 2>/dev/null | sort -h | tail -15

# 3. Local AI models and agent project copies, if you have them
du -sh ~/.ollama/models ~/.lmstudio/models ~/.cache/huggingface/hub ~/.codex/worktrees ~/.cursor/worktrees 2>/dev/null`;
const worktreeCmds = `cd ~/Projects/your-app
git worktree list                 # every extra copy of this project and its branch
git worktree remove <path>        # remove one (Git refuses if it has unsaved changes)
git worktree prune                # tidy up records of folders deleted by hand`;
const modelCmds = `ollama list           # models you've downloaded, with sizes
ollama rm <model>     # remove one (safer than deleting files by hand)`;
const agentPrompt = `Before you start this task, check for leftovers from earlier sessions:
1. Run git worktree list and tell me which worktrees belong to branches
   that are already merged into main. Don't remove anything yet.
2. List any dev servers still listening on a port
   (lsof -iTCP -sTCP:LISTEN -n -P) and which project each belongs to.
When this task is finished, stop any dev server you started
and remove the worktree you created if its branch was merged.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to safely free up Mac disk space used by AI coding agents", description: g.description, totalTime: "PT20M",
      tool: ["Furl", "Terminal", "Git", "Claude Code", "Codex", "Cursor"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["furl", "claude-code", "openai-codex", "cybedefend", "mira", "pandaprobe"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 7, 2026.</p>
      <p>You started building with AI a few weeks ago and suddenly your Mac says &quot;Your disk is almost full&quot;. You didn&apos;t download anything big, so where did 30 or 50 GB go? Usually to things your AI coding agents made and never cleaned up: extra copies of your project for parallel tasks, a fresh <code>node_modules</code> folder in each copy, local models you tried once, and dev servers still running from sessions you closed. This guide shows how to find it and clear it without breaking anything, using <T s="furl">Furl</T>, a free open-source Mac app featured on Product Hunt on December 5, 2026. It takes about 20 minutes, and almost everything goes to the Trash first, so you can undo.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="look">Step 1: See where the space actually went</H2>
      <p>Don&apos;t start deleting yet. First, look. Open Terminal (press Cmd+Space, type Terminal) and paste these. They only read sizes; they don&apos;t change anything:</p>
      <Code>{checks}</Code>
      <p>Here&apos;s what each usual suspect is, and whether it&apos;s safe to remove:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">What</th><th className="py-2 pr-4">Why it&apos;s there</th><th className="py-2">Safe to remove?</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Worktrees (extra project copies)</td><td className="py-2 pr-4">Agents running tasks in parallel get their own copy. Claude Code keeps them in <code>.claude/worktrees/</code> inside your project, Codex in <code>~/.codex/worktrees/</code>, Cursor in <code>~/.cursor/worktrees/</code>.</td><td className="py-2">Yes once the branch is merged, using Git or Furl (not Finder).</td></tr>
        <tr><td className="py-2 pr-4"><code>node_modules</code>, <code>.next</code>, <code>.venv</code>, build folders</td><td className="py-2 pr-4">Downloaded packages and build output, one set per project copy.</td><td className="py-2">Yes for projects you&apos;re not running; one install or build brings them back.</td></tr>
        <tr><td className="py-2 pr-4">Local AI models</td><td className="py-2 pr-4">Ollama, LM Studio or Hugging Face downloads, often 2 GB to 40 GB+ each.</td><td className="py-2">Yes for ones you stopped using, but re-downloading takes time.</td></tr>
        <tr><td className="py-2 pr-4">Package and Docker caches</td><td className="py-2 pr-4">npm, pnpm, pip, Homebrew and Docker keep old downloads.</td><td className="py-2">Yes; they refill as needed.</td></tr>
        <tr><td className="py-2 pr-4"><code>~/.claude</code>, <code>~/.codex</code></td><td className="py-2 pr-4">Your agent settings and chat history.</td><td className="py-2">Keep. Small, and you&apos;d lose your history.</td></tr>
      </tbody></table></div>

      <H2 id="install">Step 2: Install Furl and give it your projects folder</H2>
      <p>Download Furl from <a className="underline" href="https://getfurl.app" rel="noopener">getfurl.app</a>. It&apos;s free and open source (MIT), with an optional pay-what-you-like amount, and runs on macOS 14 Sonoma or later. Drag it to Applications and open it. Newer versions are notarized by Apple, so they open like any other app; if macOS says it can&apos;t verify an older version, Furl&apos;s install page walks you through the Open Anyway button in System Settings &gt; Privacy &amp; Security.</p>
      <p>When it asks for Full Disk Access, allow it (that&apos;s how it can see your caches), then add the folder your projects live in under scan folders. Check that the deletion mode says <b>Move to Trash</b>, which is the default. It works offline and needs no account.</p>

      <H2 id="worktrees">Step 3: Remove the project copies your agents already merged</H2>
      <p>Open the <b>Git Worktrees</b> screen. Furl finds the extra copies wherever your agent put them (as long as the main project is in a scan folder) and labels each one <b>merged</b>, <b>squash-merged</b> or <b>active</b> by checking your local Git history. Nothing starts ticked, and a copy with uncommitted changes is never ticked for you. Tick the merged ones you recognise and remove them. Unlike the caches, removing a worktree can&apos;t be undone from the Trash, so when in doubt, leave it.</p>
      <p>Prefer Terminal, or want to understand what Furl does? These are the same Git commands:</p>
      <Code>{worktreeCmds}</Code>
      <p>Don&apos;t drag worktree folders to the Trash in Finder. Git keeps a record of each one, and a stale record can stop you using that branch again; <code>git worktree prune</code> fixes it if you already did.</p>

      <H2 id="caches">Step 4: Clear rebuildable caches, then decide on old models</H2>
      <p>Open <b>Caches &amp; Junk</b>. Each item says why it was flagged, whether it&apos;s safe and what rebuilds it, and only items rated Safe are pre-selected: stale <code>node_modules</code>, <code>.next</code>, <code>.turbo</code> and <code>.venv</code> folders, Xcode and Docker build caches, and npm, pnpm, pip and Homebrew caches. Furl skips a project&apos;s <code>node_modules</code> if you changed that project in the last 30 days, so the app you&apos;re working on keeps running. Clean the safe items; your next <code>npm install</code> brings back what a project needs.</p>
      <p>Local AI models show up here too, but are never ticked for you. Remove only models you&apos;ve stopped using. If you use Ollama, removing them from Terminal works as well:</p>
      <Code>{modelCmds}</Code>
      <p>Sizes in Furl are real savings: it doesn&apos;t count files that share storage with another copy (pnpm and Finder&apos;s Duplicate make those), so you don&apos;t get a big number that frees nothing.</p>

      <H2 id="processes">Step 5: Stop leftover dev servers and keep it tidy</H2>
      <p>Closing a Claude Code, Codex, Cursor, Gemini CLI or Copilot session doesn&apos;t always stop the dev server or file watcher it started. Those eat memory (and can cause the &quot;port already in use&quot; error, see <Link className="underline" href="/guides/fix-port-already-in-use">how to fix it</Link>). Furl&apos;s <b>Processes &amp; Sessions</b> screen lists them with the memory each holds; stop the ones you don&apos;t need. Databases, tunnels and terminal multiplexers are never stopped automatically.</p>
      <p>Everything you cleaned is in the Trash, and Furl&apos;s History screen can undo a cleanup while it&apos;s still there. Use your app for a day, then empty the Trash to actually get the space back. To stop it piling up again, either repeat this monthly, turn on Furl&apos;s <b>Auto-Sweep</b> (off by default) for safe chores, or paste this at the start of an agent session:</p>
      <Code>{agentPrompt}</Code>

      <H2 id="extras">Three more launches from this weekend</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>A security audit your agent runs:</b> <T s="cybedefend">CybeDefend Open Source</T> (#4 on Product Hunt on December 5, 2026) runs open-source scanners, then has your own coding agent prove each flaw with a failing test, ending in a SHIP or NOT YET verdict. Free on your own machine. Pair it with <Link className="underline" href="/guides/check-ai-code-before-you-ship">checking AI code before you ship</Link>.</li>
        <li><b>Many agents, one workspace:</b> <T s="mira">Mira</T> (#1 on December 6) runs unlimited Claude Code and Codex sessions side by side, with a bot that flags only what needs your decision. Free with your own subscriptions. See <Link className="underline" href="/guides/run-ai-coding-agents-in-parallel">running several agents at once</Link>.</li>
        <li><b>Teach your product&apos;s agent from its mistakes:</b> <T s="pandaprobe">PandaProbe</T> (#4 on December 6) traces and scores the AI agent inside your app and lets it propose new rules that only ship if they pass your test cases. Free Hobby cloud plan.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Look before you delete: worktrees, node_modules, local models and caches are the usual culprits.</li><li>Use Furl (free) or Git to remove only merged worktrees, clear rebuildable caches, and decide on old models yourself.</li><li>Stop leftover dev servers, empty the Trash after a day, and ask your agent to clean up after itself.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/run-ai-coding-agents-in-parallel">run several AI coding agents at once</Link>, <Link className="underline" href="/guides/run-an-ai-coding-model-on-your-laptop">run a free AI coding model on your laptop</Link>, <Link className="underline" href="/guides/fix-port-already-in-use">fix &quot;port already in use&quot;</Link>, <Link className="underline" href="/guides/know-which-ai-coding-agent-needs-you">know which agent needs you</Link>, <Link className="underline" href="/use-case/coding-agents">the best AI coding agents</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
