import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("add-an-animated-background-to-your-landing-page")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Connect Shaders to your coding agent", text: "Download the free Shaders desktop app (macOS, Windows or Linux) from shaders.com, create an account and keep it open. In a terminal, run npx shaders mcp: it finds the agents on your computer (Claude Code, Cursor, Codex, VS Code, Windsurf, Antigravity) and adds Shaders to each." },
  { name: "Ask for three ideas, not one", text: "Tell your agent what the page sells and what feeling you want, and ask for three hero background ideas. Each one appears in its own frame on the Shaders canvas so you can compare them side by side, and the agent can draw your page around them to show them in context." },
  { name: "Tweak your favorite by hand", text: "Click a shader to see its layers and adjust colors, speed and other settings yourself, or ask the agent in plain words: calmer, slower, use my brand purple. Keep it simple: gradients and noise are cheap, stacked blur and glass effects are expensive." },
  { name: "Install it as normal component code", text: "Ask the agent to install the shader. It writes a component for your framework (React, Vue, Svelte, Solid, or plain JavaScript) that imports from the free, open-source shaders package, so your site keeps working without the app or an account." },
  { name: "Check speed, phones and older browsers", text: "Open the page on your phone and a laptop, make sure the headline stays readable, and check what happens in a browser without WebGPU: the effect stays transparent, so keep a plain background color behind it. Ask the agent to fade it in when it is ready and keep it to the hero section." },
];
const faq = [
  { q: "Will an animated background slow down my site?", a: "It can, if it is heavy. Shaders' own docs say a simple setup renders in under 1 millisecond per frame and that filters that read neighbouring pixels (Blur, Glass, Glow and similar) cost extra, especially when nested. A shader that starts offscreen doesn't start until it scrolls into view, and offscreen effects drop to about 1 frame per second. Keep one effect, in the hero, with flat layers instead of nested filters." },
  { q: "What do visitors see if their browser can't run it?", a: "Shaders needs WebGPU. Without it, the canvas stays transparent and the rest of the page works as normal, so set a background color or image behind it as the fallback. The library also has getWebGPUSupport() if you want the agent to show a different fallback." },
  { q: "Do I have to pay?", a: "No. The free plan includes the desktop app, exporting your work as component code and 200 agent edits a week (reset every Monday at 00:00 UTC). Pro is $15 a month or $120 a year for unlimited agent edits and 1,000+ ready-made pro shaders. The shaders npm package your site uses is free under the MIT license and needs no account." },
  { q: "Can I use it on Lovable, Framer, Webflow or WordPress?", a: "Shaders works in any web project that renders in a browser with WebGPU. Next.js, Nuxt, SvelteKit, Astro and similar frameworks use the React, Vue, Svelte or Solid components; Framer sites and pages without a build step (WordPress, Shopify, Webflow, plain HTML) load a single-file version from a CDN. Check Shaders' supported frameworks page for the exact snippet." },
  { q: "Can I do this without the app?", a: "Yes. Ask your agent to npm install shaders and write the component by hand, and run npx shaders skill so it learns the library. You lose the visual canvas, which is the easiest part for beginners, but it costs nothing." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const ideasPrompt = `Use the Shaders MCP. My landing page sells [what you sell] to [who it's for].
The brand colors are [#hex, #hex] and the feeling should be [calm / premium / playful].
Design three different hero background ideas on the Shaders canvas, each in its own frame.
Keep each one light: gradients, noise or soft motion, no nested blur or glass.
Draw my hero (headline, subheadline, button) on top of each so I can check the text is readable.`;
const installPrompt = `Install the shader I picked into this project as a component for our framework,
and use it as the background of the hero section only.
- Keep a plain background color behind it in case the browser has no WebGPU.
- Fade it in when it's ready (onReady) instead of popping in.
- Don't change any other part of the page.
Then tell me which files you changed.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to add an animated background to your landing page with your AI coding agent", description: g.description, totalTime: "PT20M",
      tool: ["Shaders", "Claude Code", "Cursor", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["shaders", "draftmux", "symphony-agent", "unhinged", "claude-code", "v0"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">How to add an animated background to your landing page with your AI coding agent (without slowing it down)</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 1, 2026.</p>
      <p>Most AI-built landing pages look the same: a centered headline, a purple gradient and three feature cards. A subtle animated background in the hero is one of the quickest ways to look designed instead of templated. The catch is that real animated effects (shaders) run on the graphics card, are hard to write by hand, and can make a page slow if you get them wrong. This guide uses <T s="shaders">Shaders</T>, a desktop app that launched on November 30, 2026, where <T s="claude-code">Claude Code</T>, <T s="cursor">Cursor</T> or <T s="openai-codex">Codex</T> designs the effect on a canvas while you watch, then installs it as normal code in your site.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="connect">Step 1: Connect Shaders to your agent (one command)</H2>
      <p>Download the app from shaders.com, sign in, and leave it open: the agent builds in the editor you have open. Then run this once in a terminal (you need Node.js installed):</p>
      <Code>{"npx shaders mcp"}</Code>
      <p>It finds the coding agents on your computer and adds Shaders to each one, and the agent signs in with the same account as the app. If your agent supports remote MCP servers some other way, you can add one named <code>shaders</code> with the URL <code>https://shaders.com/mcp</code>. New to MCP? Our guide on <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">adding MCP servers to Claude Code and Codex</Link> explains it in plain English.</p>

      <H2 id="ideas">Step 2: Ask for three ideas (copy-paste prompt)</H2>
      <p>One idea is a guess; three let you compare. Fill in the brackets and paste:</p>
      <Code>{ideasPrompt}</Code>
      <p>Each idea gets its own frame on the canvas. Asking the agent to draw your headline and button on top matters more than it sounds: a beautiful background that makes the headline hard to read costs you sign-ups.</p>

      <H2 id="tweak">Step 3: Tweak your favorite by hand</H2>
      <p>Click a shader to see its layers (each is a component, like a gradient, a noise pattern or a cursor trail) and drag its colors, speed and other settings. Or keep talking to the agent: &quot;slower&quot;, &quot;less contrast behind the text&quot;, &quot;use #7c3aed&quot;. Here&apos;s how expensive common effects are, according to Shaders&apos; performance docs (rough numbers on a modern graphics card, per frame):</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Cost</th><th className="py-2 pr-4">Examples</th><th className="py-2">Good for a hero?</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Very light (~0–0.1 ms)</td><td className="py-2 pr-4">Solid color, linear or radial gradient</td><td className="py-2">Yes, use freely</td></tr>
        <tr><td className="py-2 pr-4">Light (~0.1–0.5 ms)</td><td className="py-2 pr-4">Plasma, swirl, noise, most generators</td><td className="py-2">Yes</td></tr>
        <tr><td className="py-2 pr-4">Medium (~0.5–2 ms)</td><td className="py-2 pr-4">Blur, glow, dither, halftone, cursor trail</td><td className="py-2">One at a time</td></tr>
        <tr><td className="py-2 pr-4">Heavy (~1–2 ms+)</td><td className="py-2 pr-4">Glass, glass tiles, nested effects</td><td className="py-2">Only if you test on a cheap phone</td></tr>
      </tbody></table></div>
      <p>A smooth page has about 16.7 ms per frame for everything, so keep the background to a small slice of that. Nesting heavy effects inside each other multiplies the cost; keep them side by side instead.</p>

      <H2 id="install">Step 4: Install it as normal component code</H2>
      <p>When you&apos;re happy, paste this:</p>
      <Code>{installPrompt}</Code>
      <p>The agent writes a component for your framework that imports from the open-source <code>shaders</code> npm package (MIT license, 200+ components, React, Vue, Svelte, Solid or plain JavaScript), so it keeps working if you cancel your account or close the app. If you keep designing, <code>npx shaders connect</code> and <code>npx shaders install</code> keep the files in your project in sync. Before you merge, look at what changed with our guide on <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">seeing what your agent actually changed</Link>.</p>

      <H2 id="check">Step 5: Check speed, phones and older browsers</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Phone:</b> open the page on your phone. Does the headline stay readable? Does scrolling feel smooth?</li>
        <li><b>No WebGPU:</b> visitors whose browser can&apos;t run WebGPU see a transparent canvas and the rest of the page as normal, which is why the prompt keeps a plain background color behind it.</li>
        <li><b>Only where it counts:</b> one effect, in the hero. Shaders pauses effects that are scrolled offscreen, but a page full of them is still more work for the visitor&apos;s computer.</li>
        <li><b>Search engines and AI:</b> your headline and text must be real text on the page, not part of the effect. Our <Link className="underline" href="/guides/check-if-ai-can-read-your-website">check that ChatGPT and AI agents can read your site</Link> guide shows how to test it.</li>
      </ul>

      <H2 id="extras">Three more launches from this week</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Polish your launch post and PR description:</b> <T s="draftmux">Draftmux</T> (shown on Hacker News on December 1, 2026) opens the text your Claude Code or pi agent wrote next to a live preview of how it will look on GitHub or Slack, so you can tighten it before it goes out. Type <code>/draftmux PR description</code> in your session. Free and open source.</li>
        <li><b>Hand your agent tickets and walk away:</b> <T s="symphony-agent">Symphony</T> (shown on Hacker News on November 30, 2026) is a free, self-hosted ticket list for OpenCode, pi or Claude Code: write &quot;add a shader background to the pricing page&quot;, press Start and answer its questions from your phone. On Linux each ticket runs in a sandbox that hides your SSH keys and cloud logins.</li>
        <li><b>Close your laptop, keep the agent working:</b> <T s="unhinged">Unhinged</T> (launched November 30, 2026) is a free Mac menu bar app that moves your Claude Code session to a cloud sandbox when you shut your MacBook&apos;s lid and brings it back when you open it. Also see <Link className="underline" href="/guides/check-on-your-ai-coding-agent-from-your-phone">checking on your agent from your phone</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Install the free Shaders app and run <code>npx shaders mcp</code> once.</li><li>Ask for three light hero ideas with your headline drawn on top, then tweak one by hand.</li><li>Install it as component code with a plain background behind it, and test on your phone.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your AI-built app screens easy to use</Link>, <Link className="underline" href="/guides/make-ai-coding-agent-write-modern-web-code">make your agent write modern web code</Link>, <Link className="underline" href="/guides/make-a-launch-video-with-your-ai-coding-agent">make a launch video with your agent</Link>, <Link className="underline" href="/use-case/ui-design">the best AI design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Designed your screens in Claude Design? The standalone site closes December 14, 2026; see <Link className="underline" href="/guides/save-your-claude-design-projects-before-it-closes">how to save your Claude Design projects and where to keep designing</Link>.</p>
      <p className="text-sm text-gray-500">Want to plan whole screens before you build them? See <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">how to design your app screens with AI before you build them</Link>.</p>
    </article>
  );
}
