import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("save-your-claude-design-projects-before-it-closes")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "List what you have in Claude Design", text: "Open claude.ai/design and write down every project, design system and slide deck you'd miss, plus any page you shared with a public link. Five minutes now saves a panic on December 14." },
  { name: "Save the decisions buried in your chats and comments", text: "Chats with Claude and comments on your projects don't move and don't download. For each project that matters, copy the important decisions into a plain notes file, or ask Claude in that project to summarize them for you with the copy-paste prompt below." },
  { name: "Download a ZIP of every project you care about", text: "In each project click Share, then Project HTML, keep Project archive selected and click Export. You get a .zip of every file in the project. It's free and doesn't count toward your usage. If a Download all option appears on the standalone home page, use that instead." },
  { name: "Move what you want to keep using into Claude", text: "Move your design systems first, then your projects, from the Artifacts page in Claude or the banner inside each project. Each project becomes an artifact. A move can't be undone, and the old copy becomes read-only, which is why you download first." },
  { name: "Pick where to keep designing, then hand off to your coding agent", text: "Keep designing in Claude as artifacts, or import your ZIP into Magic Patterns' MagicOS, which takes Claude Design exports as working prototypes. Either way, give the design to Claude Code, Cursor or Codex to build into your real app." },
];
const faq = [
  { q: "When exactly does Claude Design close?", a: "Anthropic says the standalone site at claude.ai/design closes on December 14, 2026. Claude Design itself isn't going away: it now lives inside Claude as an artifact type on every plan, including Free. What's closing is the separate website and anything you leave behind on it." },
  { q: "What happens if I do nothing?", a: "Projects you didn't move or download stay on the standalone site until it closes, and are deleted some time after that under Anthropic's data retention practices. Chats and comments are lost either way, since they can't be moved or downloaded, so save what matters from them now." },
  { q: "Will my shared links break?", a: "Pages you published with Publish as artifact are already artifacts in Claude, so their links keep working. Temporary public links expire on their own after about an hour. If you rely on a public Claude Design link, open it now and copy what you need; Magic Patterns' Chrome extension can also copy a published page into a project as a frame." },
  { q: "Can my coding agent use the ZIP directly?", a: "Yes. The project archive is ordinary HTML, CSS and image files, so you can unzip it into a folder in your project (say design/) and ask Claude Code, Cursor or Codex to rebuild those screens using your app's real components. It won't be a perfect copy on the first try, so review it screen by screen." },
  { q: "Is Magic Patterns free?", a: "It has a Free plan with monthly credits that includes design systems, its MCP connection for coding agents and GitHub sync. Paid plans start at $20 a month for 1,000 credits, with unlimited team members and no per-seat pricing. A simple change uses fewer credits than a full multi-page prototype." },
  { q: "Should I move to Claude or to Magic Patterns?", a: "If you mostly made one-off screens or slide decks and already pay for Claude, moving into Claude artifacts is the least work. If you liked comparing several directions side by side, working with a team on one canvas, or want your coding agent to read designs over MCP, try importing a ZIP into Magic Patterns. You can do both: the ZIP is yours to keep." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const summaryPrompt = `Before this project moves, write me a short DESIGN-NOTES summary I can save:
1. What this design is for, in one sentence.
2. Every decision we made in this chat and in the comments
   (colors, fonts, layout, wording, what we rejected and why).
3. Anything still unfinished or that we planned to change.
Use plain bullet points. Don't change the design.`;
const exportSteps = `1. Open the project at claude.ai/design
2. Click Share  ->  Project HTML
   (slide decks: Share  ->  More formats and apps)
3. Keep "Project archive" selected  ->  Export
4. Save the .zip somewhere safe (not just Downloads),
   next to your DESIGN-NOTES file`;
const buildPrompt = `I unzipped my old Claude Design project into ./design
and saved my design decisions in ./design/DESIGN-NOTES.md.
1. Read both and list the screens you find. Don't change any code yet.
2. Then rebuild the first screen in this app using our existing
   components and styles (not the raw HTML), and show me how to
   preview it. We'll do one screen at a time.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to save your Claude Design projects before the standalone site closes on December 14, 2026", description: g.description, totalTime: "PT30M",
      tool: ["Claude", "Magic Patterns", "Claude Code", "Cursor", "Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["magic-patterns", "claude-code", "cursor", "shotmaxxing", "trigger-dev", "chord"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 8, 2026.</p>
      <p>If you sketched your app&apos;s screens, landing page or pitch deck in Claude Design, there&apos;s a deadline coming: Anthropic is closing the standalone site at <code>claude.ai/design</code> on <b>December 14, 2026</b>. Claude Design now lives inside Claude as a kind of artifact, and you can move your work there, but your chats with Claude and the comments on your projects don&apos;t come along, and anything you leave behind is deleted some time after the site closes. This guide walks you through saving everything in about 30 minutes, then choosing where to keep designing: inside Claude, or in <T s="magic-patterns">Magic Patterns</T>, whose MagicOS canvas launched on Product Hunt on December 8 as a Claude Design alternative and imports Claude Design exports directly.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="what-moves">What moves, what doesn&apos;t</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Your stuff</th><th className="py-2 pr-4">Move to Claude</th><th className="py-2">ZIP download</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Projects (designs, prototypes)</td><td className="py-2 pr-4">Yes, each becomes an artifact. Only the owner can move it.</td><td className="py-2">Yes, every file in the project.</td></tr>
        <tr><td className="py-2 pr-4">Slide decks</td><td className="py-2 pr-4">Yes</td><td className="py-2">Yes (under More formats and apps).</td></tr>
        <tr><td className="py-2 pr-4">Design systems</td><td className="py-2 pr-4">Yes, move these first. Empty ones and ones made from a built-in starter theme aren&apos;t moved.</td><td className="py-2">Yes, if a move fails there&apos;s a Download design system button.</td></tr>
        <tr><td className="py-2 pr-4">Chats with Claude</td><td className="py-2 pr-4">No</td><td className="py-2">No. Save what matters by hand (step 2).</td></tr>
        <tr><td className="py-2 pr-4">Comments</td><td className="py-2 pr-4">No</td><td className="py-2">No. Save what matters by hand (step 2).</td></tr>
        <tr><td className="py-2 pr-4">Pages made with Publish as artifact</td><td className="py-2 pr-4">Already in Claude; links keep working.</td><td className="py-2">Not needed.</td></tr>
      </tbody></table></div>

      <H2 id="list">Step 1: List what you have</H2>
      <p>Open <code>claude.ai/design</code> and look through your projects, design systems and slide decks. Write down the ones you&apos;d actually miss; it&apos;s fine to let old experiments go. Note any page you sent to someone as a public link, too. If you&apos;re on a Team or Enterprise plan, check with whoever owns your Claude organization: an owner can move everyone&apos;s projects at once, but only if Artifacts (and, for design systems, Design systems) are turned on in Organization settings.</p>

      <H2 id="decisions">Step 2: Save the decisions buried in your chats and comments</H2>
      <p>This is the part people forget. The design itself moves, but the conversation where you and Claude decided <i>why</i> the button is green, which headline won and what you rejected does not. Your future self (and your coding agent) will want that context. Open each project that matters and paste this into the chat:</p>
      <Code>{summaryPrompt}</Code>
      <p>Copy the answer into a plain text file called <code>DESIGN-NOTES.md</code> (any text editor works) and skim your comments for anything it missed. If you&apos;d rather not use your Claude usage on this, copying the key points by hand works just as well.</p>

      <H2 id="download">Step 3: Download a ZIP of every project you care about</H2>
      <p>Do this even if you plan to move everything into Claude: moving can&apos;t be undone, some files can fail to move, and the ZIP is a copy you control. It&apos;s free and doesn&apos;t count against your usage:</p>
      <Code>{exportSteps}</Code>
      <p>Anthropic is also rolling out a single download of all the projects you own on the standalone home page; if you see it, it saves you clicking through each one. It includes your files, not chats or comments.</p>

      <H2 id="move">Step 4: Move what you want to keep using into Claude</H2>
      <p>Open the Artifacts page in Claude (it may say Library) and use the &quot;Claude Design lives here now&quot; banner to move your design systems first, so moved projects can still use them. Then move projects from the banner at the top of each project, or move all of yours at once. Before each move, Claude shows a review of what moves, what will work differently and what stays behind, and offers a ZIP download; then keep the tab open until it finishes. After the move, the old copy is read-only for everyone, and that can&apos;t be undone.</p>
      <p>If a design system won&apos;t move (for example &quot;it&apos;s too large&quot;), the results list says why. Use &quot;Fix in Claude Design Standalone&quot;, run the check, and trim the files it lists; the <code>uploads</code> folder often holds duplicates and is a good place to start.</p>

      <H2 id="where-next">Step 5: Pick where to keep designing, then hand off to your coding agent</H2>
      <p><b>Option A: stay in Claude.</b> New designs, design systems and slide decks are now created as artifacts in Claude, on every plan. If you mostly made a few screens or decks and already use Claude daily, this is the least work.</p>
      <p><b>Option B: try Magic Patterns.</b> <T s="magic-patterns">Magic Patterns</T> (free plan available) gives you an infinite canvas where you and its design agent compare several directions side by side, with your PRD, screenshots and design system next to them. To bring your work in, create a project, click <b>Import from Claude Design</b>, and drop in the ZIP from step 3 (up to 500 MB, up to 10 designs at a time). It arrives as a working prototype with each screen as a frame, so you can keep prompting. Connect your GitHub repo or design system first so it builds with your real components.</p>
      <p><b>Then build it.</b> In Magic Patterns, Share &gt; Agents connects <T s="claude-code">Claude Code</T>, <T s="cursor">Cursor</T> or <T s="openai-codex">Codex</T> over MCP, so you can tell your agent &quot;integrate this design into my codebase&quot; with the project link. No Magic Patterns? Unzip your Claude Design export into your project and paste this into your coding agent:</p>
      <Code>{buildPrompt}</Code>
      <p>Coming from Figma instead? Magic Patterns also takes Figma frames by copy and paste; see <T s="figma">Figma</T> for its own AI features.</p>

      <H2 id="extras">Three more launches from today</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Let your agent film the demo:</b> <T s="shotmaxxing">Shotmaxxing</T> 1.0 (on Product Hunt December 8) is a Mac and Windows screen recorder your coding agent can drive: it plans the take, you allow it, and the recording comes out with auto zooms and a smooth cursor. Free to try at 480p, then a one-time $19 ($12 until January 31). Pairs with <Link className="underline" href="/guides/make-a-launch-video-with-your-ai-coding-agent">making a launch video with your AI coding agent</Link>.</li>
        <li><b>See why your app&apos;s AI agent failed:</b> <T s="trigger-dev">Trigger.dev</T> agent observability puts every model call, tool call, retry and human approval in one trace with cost per step, groups failures into the one bug behind them, and alerts you when LLM spend jumps. Free plan; open source.</li>
        <li><b>Codex, Claude Code and Antigravity in one app:</b> <T s="chord">Chord</T> runs all three on your Mac with their quotas side by side, and lets your iPhone send instructions and approve actions while you&apos;re away. Free locally; Pro is a $5.99 one-time early-bird price. See <Link className="underline" href="/guides/check-on-your-ai-coding-agent-from-your-phone">checking on your agent from your phone</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>The standalone Claude Design site closes December 14, 2026; chats and comments don&apos;t move or download.</li><li>Save your decisions to a notes file, download a ZIP of every project, then move design systems and projects into Claude.</li><li>Keep designing in Claude artifacts or import the ZIP into Magic Patterns, then let your coding agent build it one screen at a time.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">write a spec your coding agent will follow</Link>, <Link className="underline" href="/guides/add-an-animated-background-to-your-landing-page">add an animated background to your landing page</Link>, <Link className="underline" href="/guides/make-ai-coding-agent-write-modern-web-code">make your agent write modern web code</Link>, <Link className="underline" href="/use-case/ui-design">the best AI UI and design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Looking for a design tool that keeps designs in your repo? See <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">how to design your app screens with AI before you build them</Link>.</p>
    </article>
  );
}
