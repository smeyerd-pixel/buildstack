import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("keep-customer-data-out-of-your-ai-coding-agent")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Know what your agent sends", text: "A cloud coding agent sends the AI company everything it reads to do the job: your messages, the files it opens, the output of commands it runs, and anything you paste. If it opens your .env file or a spreadsheet of customers, that goes too. Ask your agent which files in your project contain secrets or real customer data before you start." },
  { name: "Lock away secrets and real customer data", text: "Keep API keys in a .env file that's listed in .gitignore, tell your agent it may not read it (Claude Code can block it with a deny rule; Cursor uses a .cursorignore file), and work with fake sample data instead of a real export of your users." },
  { name: "Turn on a privacy filter", text: "Lumo Code, Proton's open-source coding agent launched December 10, has a privacy mode (lumo --privacy) that swaps emails, phone numbers, card numbers, API keys and any client names you list for placeholders on your computer before a request is sent, then puts the real values back in the reply. Test it with lumo privacy check." },
  { name: "Choose where your code goes", text: "Pick one of three: Lumo's own models (requests encrypted on your computer for Proton's servers in Switzerland and the EU, no logs, never used for training), a free local model through Ollama or LM Studio (nothing leaves your laptop), or a regular provider such as Claude or OpenAI under its own data terms, ideally with the privacy filter on." },
  { name: "Review, and act fast if something slips", text: "Read what the agent changed before you keep it (Ctrl+R in Lumo Code, or your agent's diff view). If a real API key ever ends up in a chat or a commit, don't just delete it: create a new key in that service's dashboard, switch your app to it and revoke the old one." },
];
const faq = [
  { q: "Does my AI coding agent really send my code to the AI company?", a: "Yes, unless the model runs on your own computer. A model can only answer about text it receives, so the files your agent reads and the command output it sees are part of each request. What happens next depends on the provider's terms: how long it's kept, who can see it and whether it's used for training. That's why the safest habit is not letting secrets and real customer data into the conversation in the first place." },
  { q: "Isn't it enough to put .env in .gitignore?", a: ".gitignore only keeps the file out of git and GitHub. Your agent can still open it on your computer, and anything it reads goes into the request. So keep .gitignore for GitHub, and also tell the agent it may not read the file: a deny rule in Claude Code, a .cursorignore entry in Cursor, or at least a line in AGENTS.md or CLAUDE.md." },
  { q: "What does Lumo Code's privacy mode actually catch?", a: "Out of the box it masks email addresses, phone numbers, payment card numbers, IBANs, US Social Security numbers, IP addresses and common credentials (private keys, AWS, GitHub, Slack and OpenAI-style keys, and JWTs). It can't tell that a plain name is a person, so download its optional on-device name-finding model and list client names and street addresses under deny. Proton itself says detection isn't a guarantee, images aren't scanned and saved session files keep the real text." },
  { q: "Can I use privacy mode with Claude or OpenAI models?", a: "Yes. Privacy mode works with whatever model Lumo Code is connected to, and its setup offers to switch it on when you bring your own API key. The masking happens on your computer before the request leaves, but the provider's own terms still decide what happens to whatever you do send." },
  { q: "How much does Lumo Code cost?", a: "The agent itself is a free, open-source download, but it needs a model. Using your own Claude, OpenAI or OpenRouter key means paying that provider; a local model through Ollama or LM Studio is free if your computer can run one; and Lumo's own models need a Lumo API key, included with Lumo Ultra (from $39.99 a month with $50 of API credits) and some business plans." },
  { q: "Do I need any of this for a hobby project?", a: "If your app has no real users, the main thing is step 2 for your API keys, because a leaked key can be used to run up bills on your account. Once real people sign up, their emails and personal details are your responsibility, and the full routine becomes worth the 15 minutes." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const findPrompt = `Before we start, list every file in this project that
contains secrets (API keys, passwords, tokens) or real
personal data (customer emails, names, phone numbers,
addresses, exports from our database).
Tell me only the file paths and what kind of data each
holds. Do NOT print or quote any of the values.
Don't change anything.`;
const denyRule = `// .claude/settings.json (Claude Code)
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)"
    ]
  }
}`;
const agentsRule = `## Secrets and personal data
- Never open, print or copy .env files or anything in /secrets.
  If you need a key, ask me to set it as an environment variable.
- Never put real API keys in code, logs, tests or commits.
- Don't read customer exports or the production database.
  Use the fake data in /sample-data instead.`;
const samplePrompt = `Create a file sample-data/users.json with 20 FAKE users
that match the shape of our users table (same fields),
using obviously made-up names and emails like
jane@example.com. No real data. Then make the app's
dev/seed script use this file.`;
const privacyCmds = `# turn privacy mode on for this run
lumo --privacy

# or switch it inside a session (remembered for next time)
/privacy on

# see exactly what would be sent for a piece of text
lumo privacy check "Email jane@acme.com about invoice 4421"

# optional: on-device model that also finds names and places
lumo privacy download-model`;
const privacyJson = `// .lumo/privacy.json in your project (or ~/.lumo/ for all)
{
  "deny": ["Acme Corp", "Jane Doe", "12 Ocean Road"],
  "allow": ["support@myapp.example"]
}`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to keep customer data and API keys out of your AI coding agent", description: g.description, totalTime: "PT15M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Lumo Code", "Claude Code", "Cursor", "Ollama"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["lumo-code", "claude-code", "openai-codex", "cursor", "encore", "nitrobase"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 11, 2026.</p>
      <p>When your AI coding agent &quot;looks at your project,&quot; it sends what it reads to an AI company&apos;s servers. Usually that&apos;s just code. But one stray <code>cat .env</code> or an opened customer spreadsheet, and your API keys or your users&apos; emails go along too. You don&apos;t need to be a security expert to prevent that. This guide walks you through a 15-minute, 5-step setup, using <T s="lumo-code">Lumo Code</T>, the open-source coding agent Proton launched on December 10, for its privacy filter, plus settings that work with <T s="claude-code">Claude Code</T>, <T s="cursor">Cursor</T> and <T s="openai-codex">Codex</T>.</p>

      <H2>The 5-step setup</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="what">Step 1: Know what your agent sends</H2>
      <p>Think of every request as a package your agent mails to the AI company. Inside goes: what you typed, the files the agent opened, the output of commands it ran (error messages often include data from your database), and anything you pasted, such as a screenshot or a row from a spreadsheet. A model can&apos;t answer about something it never received, so this is how all cloud AI works, not a flaw in one tool. Start by finding the risky files. Paste this into your agent:</p>
      <Code>{findPrompt}</Code>

      <H2 id="lock">Step 2: Lock away secrets and real customer data</H2>
      <p>Three habits cover most of the risk. First, keys belong in a <code>.env</code> file that&apos;s listed in <code>.gitignore</code>, never typed into code or chat. Second, tell the agent it may not open that file. In Claude Code, a deny rule actually blocks it:</p>
      <Code>{denyRule}</Code>
      <p>In Cursor, add the same paths to a <code>.cursorignore</code> file in your project. For any agent, also add this to <code>AGENTS.md</code> (or <code>CLAUDE.md</code> for Claude Code):</p>
      <Code>{agentsRule}</Code>
      <p>Third, build with fake data. Instead of downloading your real user list to test a feature, have the agent make a look-alike:</p>
      <Code>{samplePrompt}</Code>
      <p className="text-sm text-gray-500">Want your agent to look at real app data anyway? Give it read-only, limited access; see <Link className="underline" href="/guides/let-your-ai-agent-query-your-app-data-safely">how to let your AI agent query your app data safely</Link>.</p>

      <H2 id="filter">Step 3: Turn on a privacy filter</H2>
      <p>Rules can be forgotten; a filter catches what slips through. <T s="lumo-code">Lumo Code</T>&apos;s privacy mode runs on your computer before every request. Each email, key or listed name becomes a placeholder like <code>&lt;EMAIL_ADDRESS_1&gt;</code>, the model works with the placeholder, and the real value is put back when the reply arrives, so edits and commands still use the real thing. Install it with Proton&apos;s one-line installer (or <code>brew install protonmail/lumo/lumo</code>), open your project folder, then:</p>
      <Code>{privacyCmds}</Code>
      <p>Add your own words to mask, such as client names, your company name and street addresses (the built-in patterns don&apos;t catch addresses):</p>
      <Code>{privacyJson}</Code>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Masked automatically</th><th className="py-2 pr-4">Masked if you set it up</th><th className="py-2">Not covered</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Emails, phone numbers, card numbers, IBANs, US SSNs, IP addresses</td><td className="py-2 pr-4">People&apos;s names and places (download the on-device model)</td><td className="py-2">Images and screenshots</td></tr>
        <tr><td className="py-2 pr-4">Private keys, AWS, GitHub, Slack and OpenAI-style keys, JWTs</td><td className="py-2 pr-4">Client names, addresses, project code names (your deny list)</td><td className="py-2">Unusual formats the patterns miss</td></tr>
      </tbody></table></div>
      <p className="text-sm text-gray-500">A project&apos;s <code>.lumo/privacy.json</code> travels with the repo and can only add protection: it can switch privacy mode on and add deny terms, but can&apos;t switch it off. Proton is clear that detection isn&apos;t a guarantee, so keep step 2 too.</p>

      <H2 id="where">Step 4: Choose where your code goes</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Option</th><th className="py-2 pr-4">Where requests go</th><th className="py-2 pr-4">Cost</th><th className="py-2">Good for</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Lumo Code + Lumo models</td><td className="py-2 pr-4">Encrypted on your computer for Proton&apos;s servers in Switzerland and the EU; no logs, never used for training</td><td className="py-2 pr-4">Lumo Ultra from $39.99/mo (includes $50 API credit)</td><td className="py-2">Client work, apps with personal data</td></tr>
        <tr><td className="py-2 pr-4">Any agent + a local model (Ollama, LM Studio)</td><td className="py-2 pr-4">Nowhere: stays on your computer</td><td className="py-2 pr-4">Free; needs a capable laptop</td><td className="py-2">Maximum privacy, smaller tasks</td></tr>
        <tr><td className="py-2 pr-4">Claude Code, Codex, Cursor (or Lumo Code with your own key)</td><td className="py-2 pr-4">The provider, under its terms</td><td className="py-2 pr-4">Your existing plan</td><td className="py-2">Most everyday building, with steps 2 and 3 on</td></tr>
      </tbody></table></div>
      <p>Whichever provider you use, open its privacy or data settings once and check whether your chats can be used to train models, and switch it off if you&apos;d rather they weren&apos;t. New to local models? See <Link className="underline" href="/guides/run-an-ai-coding-model-on-your-laptop">how to run a free AI coding model on your own laptop</Link>.</p>

      <H2 id="review">Step 5: Review, and act fast if something slips</H2>
      <p>Before you keep an agent&apos;s work, look at what it changed: in Lumo Code press <b>Ctrl+R</b> to see every file it touched and comment on lines, and run <code>lumo verify</code> to check the session&apos;s signed record hasn&apos;t been altered. Watch especially for keys pasted into code or tests. If a real key ever lands in a chat, a log or a commit, deleting it isn&apos;t enough: open that service&apos;s dashboard (Stripe, OpenAI, Supabase and so on), create a new key, put it in your <code>.env</code>, and revoke the old one. Then ask your agent to search the project for any other copies.</p>

      <H2 id="more">Going further</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Keep cloud passwords away from your agent entirely:</b> with <T s="encore">Encore</T> (on Product Hunt December 10), your agent declares databases and queues in code and Encore deploys them to your own AWS or Google Cloud account; the agent never gets cloud credentials or production secrets.</li>
        <li><b>Want your app&apos;s data on a server you control:</b> <T s="nitrobase">Nitrobase</T> (on Product Hunt December 11) is a free panel that runs Supabase, databases and your apps on your own VPS, with backups.</li>
        <li><b>Already shipped on Supabase?</b> Run our <Link className="underline" href="/guides/check-your-lovable-app-for-data-leaks">15-minute check for user-data leaks</Link>, and see <Link className="underline" href="/guides/connect-ai-agent-to-your-apps-safely">how to connect your AI agent to your apps safely</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Your agent sends what it reads to the AI company, so keep secrets and real customer data out of what it reads.</li><li>Block your .env (Claude Code deny rule, .cursorignore, AGENTS.md) and build with fake sample data.</li><li>Turn on Lumo Code&apos;s privacy mode to mask emails, keys and client names, pick private, local or regular models on purpose, and replace any key that slips out.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/check-what-a-hijacked-ai-agent-can-reach">what a hijacked AI agent could reach</Link>, <Link className="underline" href="/guides/check-your-app-packages-for-security-holes">check your app&apos;s packages for security holes</Link>, <Link className="underline" href="/use-case/coding-agents">the best AI coding agents</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
