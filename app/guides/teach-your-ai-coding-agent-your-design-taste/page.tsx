import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("teach-your-ai-coding-agent-your-design-taste")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Connect 21st to your coding agent", text: "Create a free 21st account, then run the setup command in your project folder. It adds the plugin, MCP server and CLI, signs you in once in the browser, and can link the folder to its project. Restart your agent afterwards." },
  { name: "Collect real screens you like", text: "Browse 21st Inspiration for real apps, landing pages and components, searching by a moment such as \"pricing\" or \"send invitations\". Save the ones you like to your project's Taste and write one sentence on why, for example \"calm spacing, reads well on a phone\"." },
  { name: "Write your preferences in plain words", text: "Tell your agent the rules you care about, each with a reason, so it saves them to Taste. Reasons that apply again are kept; a one-off request for today does not become a rule." },
  { name: "Ask for directions on the canvas", text: "Ask your agent to recall your Taste and draw two or three directions for the screen. Compare them side by side on the 21st canvas, pin comments on the exact spots you want changed, and ask for the next version." },
  { name: "Build the winner and check for design bugs", text: "Tell your agent to build the direction you picked with your existing components. Before you merge, ask it to check the last commit for UI bugs, and fix what it finds." },
];
const faq = [
  { q: "What is 21st?", a: "21st is a site for finding real screens, saving the ones you like with a reason, and comparing what your coding agent makes from them on a canvas. The new 21st opened on December 23, 2026. It also has a library of more than 12,000 community React and Tailwind CSS components." },
  { q: "Is 21st free?", a: "There is a free Starter plan for one person with 2 projects, 2 unlocks a day and 5 free Design Bug Bot reviews. Professional costs $10 per editor per month billed yearly, or $15 billed monthly. Your own agent does the drawing, so Taste and Canvas use no AI credits." },
  { q: "Which coding agents work with 21st?", a: "21st lists Claude Code, Codex, Cursor, Claude Desktop, Lovable, VS Code, Devin and any other MCP client." },
  { q: "How is this different from tastelab or Cherrypick?", a: "tastelab is a free, local MCP server from PostHog that shows you quick sketches in a browser tab while your agent works. Cherrypick is a free board for turning screenshots you like into design instructions. 21st adds a library of real screens and a Taste that your agent remembers per project across sessions. You can use them together: collect references, save the reasons in 21st, and compare sketches in tastelab or on the 21st canvas." },
  { q: "What is an unlock?", a: "Copying something for your agent unlocks all of it: a section opens its whole site, an icon opens its set, and a scene opens its video. Starter has 2 unlocks a day, and you can copy what you unlocked again at no cost." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const setup = `# Run in your project folder
npx -y @21st-dev/cli@latest setup

# If something seems missing, restart the agent first, then run
21st doctor`;
const savePrompt = `Find real examples of a <screen or section, e.g. "pricing section with a yearly switch">.
Show me a few options. I'll pick the ones I like and tell you why,
so you can save them to my Taste for this project.`;
const rulesPrompt = `Remember for this project:
- One main button per screen, because people should see the next step right away.
- One card per row on phones, because people scroll with one thumb.
- No gradients or heavy shadows, because the brand should feel calm.
Save these to my Taste with their reasons.`;
const directionsPrompt = `Recall my Taste and draw two or three directions for the <screen name>.
Put them side by side on the 21st canvas with a short note on how each follows my Taste.
Don't change any project files until I pick one.`;
const buildPrompt = `I picked <direction name> on the canvas. Build it now.
Reuse our existing components and styles, and follow my Taste.
Only change files needed for this screen. When you're done, start the app,
tell me the local URL, and check the changes for UI bugs against my Taste.`;
const checkPrompt = `Check my last commit for UI bugs, such as text that is too small,
low contrast, cramped spacing or inconsistent buttons.
List each problem with the file and line, and suggest the smallest fix.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to teach your AI coding agent your design taste", description: g.description, totalTime: "PT25M",
      tool: ["21st", "Claude Code", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["21st", "tastelab", "cherrypick", "elyx", "no-slop-ui", "claude-code"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 24, 2026.</p>
      <p>You tell your AI coding agent &quot;make it look nice&quot;, and every new chat it forgets what you meant and falls back on the same generic look. It helps to show the agent real screens you like, say why you like them, and keep those reasons somewhere it reads every time. <T s="21st">21st</T>, which relaunched on December 23, 2026 with a focus on giving your agent taste, is built for this: you save references and preferences per project, and your agent reads them before it designs. This guide shows a simple routine.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="connect">Step 1: Connect 21st to your coding agent</H2>
      <p>Sign up at 21st.dev (the Starter plan is free), open your project folder in a terminal, and run:</p>
      <Code>{setup}</Code>
      <p>Setup signs you in once in the browser, with no API key to copy. Restart the agent afterwards, because it reads new tools only when it starts. MCP is the standard way to plug extra tools into AI agents; our guide on <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">adding MCP servers to Claude Code and Codex</Link> explains it.</p>

      <H2 id="collect">Step 2: Collect real screens you like</H2>
      <p>It is easier to react to a real screen than to describe one from scratch. 21st Inspiration has real apps, landing pages, launch videos and React components, and you can search for a moment like &quot;send invitations&quot; instead of a product name. Ask your agent:</p>
      <Code>{savePrompt}</Code>
      <p>When you save a screen, add a short reason. The reason is what your agent can reuse on the next screen; &quot;I like this&quot; alone tells it little.</p>

      <H2 id="rules">Step 3: Write your preferences in plain words</H2>
      <p>Some taste is easier to say than to show. Give each rule a reason, so the agent knows when it applies:</p>
      <Code>{rulesPrompt}</Code>
      <p>According to 21st, the agent adds to Taste only when you give a reason that applies again, and today&apos;s request wins over an old note. So you can still say &quot;for this page, make it bold&quot; without changing your saved taste.</p>

      <H2 id="canvas">Step 4: Ask for directions on the canvas</H2>
      <p>Now ask for options before any code changes:</p>
      <Code>{directionsPrompt}</Code>
      <p>On the canvas, pin a comment on the exact spot you want changed, such as a headline or a button, and the agent answers with a new version. Every version is kept, so you can go back.</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Find real screens to learn from</td><td className="py-2 pr-4">21st Inspiration, searched by moment</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Keep what you like and why</td><td className="py-2 pr-4">21st Taste, saved per project</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Compare design directions</td><td className="py-2 pr-4">The 21st canvas, with pinned comments and versions</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Pick between quick sketches in a browser tab</td><td className="py-2 pr-4">tastelab, free and local</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Explain screenshots from other sites</td><td className="py-2 pr-4">Cherrypick, a free reference board</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Catch UI problems before merging</td><td className="py-2 pr-4">21st Design Bug Bot or the check command</td></tr>
        </tbody>
      </table></div>

      <H2 id="build">Step 5: Build the winner and check for design bugs</H2>
      <p>When one direction feels right, tell your agent to build it:</p>
      <Code>{buildPrompt}</Code>
      <p>Before you merge, run a design check:</p>
      <Code>{checkPrompt}</Code>
      <p>Open the app at laptop and phone sizes and compare it with the direction you picked. If the built screen still feels cluttered, our guide on <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">making AI-built app screens easy to use</Link> has review prompts.</p>

      <H2 id="other">Other tools in this guide</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><b>Quick sketches to pick from:</b> <T s="tastelab">tastelab</T> is a free, open-source MCP server from PostHog. See <Link className="underline" href="/guides/pick-ui-sketches-before-your-coding-agent-builds">how to pick UI sketches before your coding agent builds them</Link>.</li>
        <li><b>Screenshots you like:</b> <T s="cherrypick">Cherrypick</T> lets you mark the exact parts of a screenshot that matter and turns them into design instructions.</li>
        <li><b>Full design files in your repo:</b> <T s="elyx">Elyx</T> is a free design app where designs are saved next to your code. See <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">how to design your app screens with AI before you build them</Link>.</li>
        <li><b>Clear, usable screens:</b> <T s="no-slop-ui">No Slop UI</T> is a free design skill that helps your agent avoid cluttered layouts.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Connect 21st to your coding agent with one setup command in your project folder.</li><li>Save real screens you like with a reason, and write your preferences as plain rules with reasons.</li><li>Ask for directions on the canvas, pick one, build it, and check the commit for UI bugs before you merge.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/pick-ui-sketches-before-your-coding-agent-builds">pick UI sketches before your coding agent builds them</Link>, <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">design your app screens with AI before you build them</Link>, <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your AI-built app screens easy to use</Link>, <Link className="underline" href="/use-case/ui-design">the best AI UI and design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Want to put your design taste into a prototype people can try today? Follow <Link className="underline" href="/guides/test-your-app-idea-with-a-shareable-ai-prototype">how to turn design references into a shareable AI prototype</Link>.</p>
    </article>
  );
}
