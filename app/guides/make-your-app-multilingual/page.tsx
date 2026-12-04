import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("make-your-app-multilingual")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Pick your languages and write down your tone", text: "Choose one or two languages your real or likely customers speak, not ten. Write three lines about how you sound (\"friendly, short sentences, informal you\") and list the words that must never be translated, like your product name and plan names. This becomes your style guide and glossary." },
  { name: "Connect Localhero.ai to your builder", text: "Sign up at localhero.ai (30-day free trial, no card). In Lovable, add it under Connectors > Add custom > MCP server with the URL https://localhero.ai/mcp. In Claude Code, Cursor or Codex, run npx @localheroai/cli init in your project, then add the agent skill." },
  { name: "Ask your builder to move the text into language files", text: "Use the copy-paste prompt below. Your builder moves the words out of your pages into one file per language, adds a language switcher, and sends the text to Localhero.ai to translate using your glossary and tone." },
  { name: "Read the translations and fix the few that sound wrong", text: "Open your project's translations page in Localhero.ai, read each language, edit any string or click Suggest new. Better yet, ask one native speaker to skim it for ten minutes. Fixes are remembered, so the same mistake doesn't come back." },
  { name: "Keep building; new text is translated in the same change", text: "From now on, ask for features as usual. When a change adds text, it is written in your main language and translated in the same change or pull request. Check the switched-language version on your phone before you publish, because some languages run longer and can break buttons." },
];
const faq = [
  { q: "Can't I just ask ChatGPT or Claude to translate my app?", a: "For the first pass, yes, and Localhero.ai's founder says as much. The hard part is every release after that: a few strings change, nobody remembers to translate them, and the languages drift apart or ship half-translated. A tool that runs on every change, with your glossary and tone saved, means there's no prompt or script of your own to remember." },
  { q: "How much does it cost?", a: "Localhero.ai has a 30-day free trial with no card. After that, Starter is $29 a month (2 projects and 1,250 translation credits, about 20,000 words), Growth $79 and Professional $350, with two months free if you pay yearly. Open-source and side projects can use it free forever with 1 project and 250 credits a month. One credit translates one short string into one language, so 10 strings into 5 languages is 50 credits. Your builder (Lovable, Claude Code) also uses its own credits for the setup." },
  { q: "Will Google show my site in other languages?", a: "Not just because you added a language switcher. A switcher that swaps the text on the same page is great for visitors, but search engines generally need a separate address for each language (like /es/pricing) plus hreflang tags that link the versions. If you want search traffic in another language, ask your agent for that after the translations work, then check it with our AI-readability guide." },
  { q: "What if my app already has lots of text written straight into the pages?", a: "Then step 3 is a bigger job and uses more builder credits, because every piece of text has to move into the language files. Do it one section at a time (homepage, then signup, then the app itself) and check each one before moving on. If your app already has translations, Localhero.ai reads them first and learns your wording from them." },
  { q: "Is it safe to give my builder an API key?", a: "Create the key at localhero.ai/api-keys and paste it only into Lovable's secure secrets form or your GitHub repository secrets (named LOCALHERO_API_KEY), never into a page or the chat. The key lets your builder create your project and send text for translation; you can delete it and make a new one any time." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const styleNotes = `Tone: friendly and plain. Short sentences. Use the informal "you" (tú, du, tu).
Never translate: [your product name], [your plan names], [feature names].
Prices stay in [USD] with the $ sign. Dates as 4 December 2026, not 12/4.`;
const setupPrompt = `Set up Localhero.ai and localize the UI.
Languages: English (main) plus [Spanish] and [German].
Move every piece of user-facing text into one translation file per language,
add a small language switcher in the header that remembers the visitor's choice,
and don't change any layout, pricing, payment or login logic.
When you're done, list the pages you changed and anything you couldn't move.`;
const codePrompt = `Use the Localhero.ai skill. Move the user-facing text in [the homepage and signup page]
into our locale files, following our existing key naming. Write English only;
Localhero translates the other languages. Then run the translate command,
show me the diff, and list any text you left hard-coded and why.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to make your app multilingual with AI and keep every language up to date", description: g.description, totalTime: "PT30M",
      tool: ["Localhero.ai", "Lovable", "Claude Code", "Cursor", "Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["localhero-ai", "lovable", "claude-code", "rook-agent-assurance", "createos-sandbox", "waku-agent"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 4, 2026.</p>
      <p>Most of the world doesn&apos;t browse in English, and a visitor who can read your pricing in their own language is far more likely to trust it. Translating an app once is easy now; any AI will do it. The trap is keeping it up to date: you add a button next week, nobody translates it, and your Spanish page slowly fills with English. This guide uses <T s="localhero-ai">Localhero.ai</T>, on Product Hunt on December 2, 2026 as &quot;Make your app multilingual&quot;, to translate your app once and then automatically translate every new bit of text in the same change. It works with <T s="lovable">Lovable</T> and with coding agents like <T s="claude-code">Claude Code</T>, Cursor and Codex, and takes about 30 minutes to set up.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="languages">Step 1: Pick your languages and write down your tone</H2>
      <p>Start small. Look at where your visitors come from (your analytics, Stripe customers or waitlist) and add the one or two languages that show up most. Every language you add is something you&apos;ll want a native speaker to skim at least once.</p>
      <p>Then write a few lines about how your product sounds and which words stay as they are. Localhero.ai uses these as a style guide and glossary on every translation, which is what keeps &quot;Pro plan&quot; from becoming three different things in German. Something like:</p>
      <Code>{styleNotes}</Code>
      <p>Many languages have a formal and an informal &quot;you&quot; (Sie or du in German, usted or tú in Spanish). Pick one per language; Localhero.ai lets you set it per language so your app doesn&apos;t switch halfway through.</p>

      <H2 id="connect">Step 2: Connect Localhero.ai to your builder</H2>
      <p>Sign up at <a className="underline" href="https://localhero.ai" rel="noopener">localhero.ai</a> (30-day free trial, no card), add your style notes and glossary, then connect it to whatever you build with:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">You build with</th><th className="py-2 pr-4">How to connect</th><th className="py-2">How new text gets translated</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Lovable</td><td className="py-2 pr-4">Connectors &gt; Add custom &gt; MCP server. Name: Localhero.ai, URL: https://localhero.ai/mcp, OAuth. Approve access, then turn on &quot;Always allow all tools from this connection&quot; so it doesn&apos;t ask before every call.</td><td className="py-2">Lovable runs the translate step after each change and commits the code and translations together.</td></tr>
        <tr><td className="py-2 pr-4">Claude Code, Cursor, Codex or Copilot</td><td className="py-2 pr-4">In your project folder run <code>npx @localheroai/cli init</code> (it finds your translation files and can add a GitHub Action), then <code>npx skills add localheroai/agent-skill</code> so your agent knows your glossary and tone.</td><td className="py-2">The GitHub Action translates new and changed text on every pull request and commits it to the same pull request.</td></tr>
        <tr><td className="py-2 pr-4">Claude Desktop or ChatGPT</td><td className="py-2 pr-4">Add the same MCP server.</td><td className="py-2">Good for bulk wording changes by a non-coder; your code still needs one of the two setups above.</td></tr>
      </tbody></table></div>
      <p>It also needs an API key, which you create at localhero.ai/api-keys. Paste it only into Lovable&apos;s secure secrets form when it asks, or into your GitHub repository secrets as <code>LOCALHERO_API_KEY</code>. Never paste keys into the chat or a page.</p>

      <H2 id="setup">Step 3: Ask your builder to move the text into language files</H2>
      <p>Most AI-built apps have their words typed straight into the pages. To support a second language, that text has to move into translation files: one file per language, where each piece of text has a name (like <code>pricing.title</code>) and the page looks it up. In Lovable, paste this into your project&apos;s chat:</p>
      <Code>{setupPrompt}</Code>
      <p>Lovable reads how Localhero.ai works, asks for your API key, and should set up one translation file per language (with plural forms, so &quot;1 task&quot; and &quot;3 tasks&quot; both read right), a language switcher, and a note in the project&apos;s AGENTS.md file telling it to put new text in the language files and run the translate step every time. Using Claude Code, Cursor or Codex instead? Paste this:</p>
      <Code>{codePrompt}</Code>
      <p>Got a big app with lots of text? Do one section at a time (homepage, then signup, then the app) and click through each before moving on. Moving lots of hard-coded text is the biggest job in this guide and uses the most builder credits.</p>

      <H2 id="review">Step 4: Read the translations and fix the few that sound wrong</H2>
      <p>Open your project&apos;s translations page in Localhero.ai. You can read each language, edit any string, or click <b>Suggest new</b> for a fresh attempt; each translation comes with a short note on why it was worded that way. With the GitHub setup, every pull request gets its own review page with screenshots of where each string appears, and you can choose to block merging until translations are approved.</p>
      <p>Machine translation is good now, but a ten-minute skim by one native speaker (a customer, a friend, a freelancer) catches the odd phrase that&apos;s technically right and sounds strange. Fix it once and it goes into translation memory, so the same mistake doesn&apos;t come back. With Lovable, edits reach your app when the translations are pulled down (Localhero.ai&apos;s own test added this as <code>npm run i18n:pull</code>), so ask Lovable to pull after you edit.</p>

      <H2 id="keep">Step 5: Keep building, and check the other languages on your phone</H2>
      <p>This is where it pays off. Ask for features as usual (&quot;add a Clear all tasks button with a confirmation&quot;); your builder writes the new text in your main language and Localhero.ai translates it into the others in the same change, following your glossary and tone. No second round, no forgotten strings.</p>
      <p>Before you publish, switch languages and look at the main pages on your phone. German and some other languages often run longer than English and can overflow buttons or menus. If something breaks, ask your agent to fix the layout (wrap or shorten), not to cut the translation. Want an outside check? Run an AI visitor through your translated pages with <Link className="underline" href="/guides/test-your-website-with-ai-users">our 20-minute AI usability test</Link> and give the persona the language as its native tongue.</p>

      <H2 id="extras">Three more launches from this week</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Test the AI agent inside your product:</b> <T s="rook-agent-assurance">Rook</T> from TestMu AI (#2 on Product Hunt on December 3, 2026) reads your agent&apos;s code, writes test scenarios including prompt-injection and data-leak attacks, runs your real agent, and checks what it actually did, not what it claims. 7-day free trial.</li>
        <li><b>A walled-off computer for code you didn&apos;t write:</b> <T s="createos-sandbox">CreateOS Sandbox</T> gives each agent or user-submitted script its own Firecracker microVM, and its server code went open source (Apache-2.0) on December 2. See <Link className="underline" href="/guides/check-what-a-hijacked-ai-agent-can-reach">what a hijacked AI agent could reach</Link>.</li>
        <li><b>One memory for all your agents:</b> <T s="waku-agent">Waku</T> lets you say a decision once on your phone and have Claude Code, Codex, Cursor and ChatGPT all remember it. Local memory on one machine is free.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Start with one or two languages and write down your tone and the words that never get translated.</li><li>Connect Localhero.ai to Lovable (MCP connector) or to Claude Code, Cursor or Codex (CLI, skill and GitHub Action), and have your builder move the text into language files.</li><li>Skim each language once with a native speaker, then keep building: new text is translated in the same change, so no language falls behind.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/test-your-website-with-ai-users">watch AI visitors usability-test your site</Link>, <Link className="underline" href="/guides/check-if-ai-can-read-your-website">check if ChatGPT and AI agents can read your site</Link>, <Link className="underline" href="/guides/check-your-lovable-app-for-data-leaks">check your Lovable app for data leaks</Link>, <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">write a spec your agent follows</Link>, <Link className="underline" href="/use-case/app-builders">the best AI app builders</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
