import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("build-a-realtime-app-with-your-ai-coding-agent")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  {
    "name": "Prepare your computer",
    "text": "Ask your coding agent to check that Bun and Node.js 22.13 or later are installed. Open a separate, empty folder for this new project so you do not change an existing app."
  },
  {
    "name": "Start a local live task board",
    "text": "Run bunx andromedus@0.20.0 create taskboard --start in the terminal and leave it running. Open the printed frontend address twice with ?as=alice on the end. Add a task in one tab and watch it appear in the other."
  },
  {
    "name": "Turn it into a team board",
    "text": "Ask your agent to read the project's AGENTS.md file and make a private team board. Decide who may read, add, change and delete tasks before asking it to write code."
  },
  {
    "name": "Test two users and their permissions",
    "text": "Use two browser windows to check live updates, then sign in as different test users and confirm that someone outside the team cannot see or change the data. Restart the app to check that the data is still there."
  },
  {
    "name": "Verify and share a sample demo",
    "text": "Run bunx andromedus verify --json in the project folder and review any failures or skipped checks. Save your work, and use a separate public demo with made-up data if you want a temporary link for other people."
  }
];
const faq = [
  {
    "q": "What is a realtime app?",
    "a": "A realtime app updates its screen automatically when its data changes. If one person adds a message to a chat or checks off a task, everyone else who is allowed to see it gets the change without reloading the page."
  },
  {
    "q": "Can I build a realtime app for free?",
    "a": "Yes. Andromedus is free and open source under the MIT license. Local development needs Bun and Node.js 22.13 or later, with no Andromedus account. Its hosted service also has a free plan. Your coding agent may have its own subscription or usage costs."
  },
  {
    "q": "Can I add live updates to my existing database?",
    "a": "Andromedus can connect to an existing Postgres database. Its Postgres relay notifies subscribed clients when a change happens, and the app then fetches the updated data. Check permissions on the server before giving anyone access to those updates."
  },
  {
    "q": "Are the Alice and Bob demo users real accounts?",
    "a": "No. The local starter simulates users through ?as=alice and ?as=bob. Anyone who can reach the local development server can switch between them, so keep that server on your own computer and use real sign-in before publishing an app with private data."
  },
  {
    "q": "How long does an Andromedus preview last?",
    "a": "An anonymous preview is public for 72 hours unless you claim it. Use made-up data, and keep the claim link private."
  }
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const prompts: Record<string, string> = {
  "prep": "Check whether Bun and Node.js 22.13 or later are installed on this computer. If anything is missing, explain how to install it. Do not install or change anything until I confirm.",
  "live": "Open two tabs of my local Andromedus starter using the frontend URL with ?as=alice in both. If you cannot control a browser, give me the exact address to open. I will add a sample task in the first tab and check that it appears in the second without refreshing. Then help me open the same address with ?as=bob and confirm Bob cannot see Alice's task. Keep the app on my computer and use only sample data.",
  "build": "Read this project's AGENTS.md. Turn this private task board into a team planning board for a small studio. Team members should be able to add tasks and mark them done, and see other members' changes without refreshing. Only invited members may read or edit their team's tasks. Show which team members are currently online.\n\nBefore changing anything, explain the plan in plain English. Edit app.jsx for the screen, andromedus/schema.ts for tables and andromedus/tasks.ts for reading and writing data. Leave _generated to the CLI. Check team membership on the server for every read and write. Keep .env.local and .andromedus private. Do not publish anything.",
  "test": "Test this local team board with sample data. Use two members of the same team, one person from a different team, and a signed-out guest. Confirm that both team members see changes without reloading, and that the other person and the guest cannot read, edit or delete the team's tasks, even by using a direct link or task ID. Restart the app and confirm the tasks are still saved. Tell me exactly which checks passed, failed or were not tested."
};
const rows: [string, React.ReactNode][] = [
  ["Build a new app where screens update automatically", <T key="a" s="andromedus">Andromedus</T>],
  ["Use a hosted reactive backend with free and paid plans", <T key="c" s="convex">Convex</T>],
  ["Use a Postgres database with auth and storage included", <T key="s" s="supabase">Supabase</T>],
  ["Build and test the app locally", <span key="g"><T s="claude-code">Claude Code</T>, <T s="openai-codex">OpenAI Codex</T> or <T s="cursor">Cursor</T></span>],
  ["See which pages changed after a prompt", <T key="v" s="vibegarden">Vibegarden</T>],
];
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: g.title, description: g.description,
      tool: ["Andromedus", "Claude Code, Codex or Cursor", "Bun", "Node.js"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = (g.tools ?? []).map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 30, 2026.</p>

      <p>You add a task in the app your AI agent built. Your teammate opens the same app and sees nothing until they refresh the page. A <b>realtime</b> app sends new data to open screens as soon as it changes. That is useful for shared task boards, chats, live dashboards and multiplayer games. This guide starts with a local task board and turns it into a private team board.</p>
      <p><T s="andromedus">Andromedus</T> is a free, open-source backend (the part of an app that stores data and decides who can use it). It stores data in SQLite, a small database, and includes sign-in and file storage. You can run it on your own computer without creating an account.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="prepare">Step 1: Prepare your computer</H2>
      <p>You need Bun, a tool that runs JavaScript projects, and Node.js 22.13 or later. Start in an empty folder used only for this project. Paste this into <T s="claude-code">Claude Code</T>, <T s="openai-codex">OpenAI Codex</T> or <T s="cursor">Cursor</T>:</p>
      <Code>{prompts.prep}</Code>

      <H2 id="start">Step 2: Start a local live task board</H2>
      <p>Run this command from that folder. It creates a new folder called <code>taskboard</code>, installs what the app needs and starts it. Leave the terminal open.</p>
      <Code>{"bunx andromedus@0.20.0 create taskboard --start"}</Code>
      <p>The terminal prints the address of the frontend, which is the screen you use in the browser. It starts with <code>http://127.0.0.1</code>, meaning the app is only available on your computer. New boards keep each user&apos;s tasks private. Try it as two simulated users:</p>
      <Code>{prompts.live}</Code>
      <p>Checking two different users matters as much as checking that updates are fast. A live app sends data quickly, so it must also make sure the data reaches only the right people.</p>

      <H2 id="build">Step 3: Turn it into a team board</H2>
      <p>Open your coding agent in the <code>taskboard</code> folder. As an optional extra, install the Andromedus skill, which gives the agent instructions for this tool. Keep only the agent names you use:</p>
      <Code>{"bunx skills add Complexia/andromedus --skill andromedus -a codex claude-code cursor"}</Code>
      <p>Then send this prompt. Adapt the studio example to your own idea.</p>
      <Code>{prompts.build}</Code>
      <p>Review the plan before approving it. If you want a chat or a live dashboard instead, keep the same question at the center of your plan: which people are allowed to receive each update?</p>

      <H2 id="test">Step 4: Test two users and their permissions</H2>
      <Code>{prompts.test}</Code>
      <p>Try at least one change yourself in two windows. Unplug or stop the connection briefly if you can, reconnect, and check that the screen catches up with changes it missed. Hiding a button on the screen is not enough to protect data; the backend must refuse requests from people who are not allowed to make them.</p>

      <H2 id="share">Step 5: Verify and share a sample demo</H2>
      <p>From the <code>taskboard</code> folder, run:</p>
      <Code>{"bunx andromedus codegen --check\nbun run build\nbunx andromedus verify --json"}</Code>
      <p>The first command checks the code Andromedus generates, the second checks that the app can be built, and the third verifies the starter. Read every failed or skipped check. You can then save your work as a git commit, leaving out secrets.</p>
      <p>To show the idea to someone else, create a separate public demo with made-up tasks:</p>
      <Code>{"bunx andromedus@0.20.0 create shared-demo --access public\ncd shared-demo\nbun install\nbunx andromedus preview --branch demo"}</Code>
      <p>An anonymous preview is available to the public for 72 hours unless you claim it. Share only the preview address and when it expires. Keep the claim link, <code>.env.local</code> and <code>.andromedus</code> private. Before launching with real users, replace the simulated local users with real sign-in and test again with two separate accounts and a guest.</p>

      <H2>If your app already uses Postgres</H2>
      <p>You do not have to rebuild the whole app. Andromedus can add live notifications to an existing Postgres database. Ask your agent to read the <a className="underline" href="https://andromedus.dev/docs/postgres">Andromedus Postgres documentation</a> and try the generated changes on a test copy of your database first. See <Link className="underline" href="/guides/stop-ai-agent-deleting-your-database">how to stop your AI coding agent from deleting your database</Link>.</p>

      <H2>Which tool for what</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>{rows.map(([want, use]) => <tr key={want} className="border-b border-white/5"><td className="py-2 pr-4">{want}</td><td className="py-2 pr-4">{use}</td></tr>)}</tbody>
      </table></div>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Start a local Andromedus app and watch one change appear in two tabs.</li><li>Tell your agent who may see and change each piece of data.</li><li>Test different users, restart the app, and share only a demo with made-up data.</li></ul>
      <p className="text-sm text-gray-500">Sources: <a className="underline" href="https://andromedus.dev/docs/quickstart">Andromedus quickstart</a>, <a className="underline" href="https://andromedus.dev/docs/agents">coding agent guide</a> and <a className="underline" href="https://andromedus.dev/guides/ai-backend">AI backend guide</a>.</p>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/let-your-ai-agent-set-up-your-app-backend">let your AI agent set up your app backend</Link>, <Link className="underline" href="/guides/build-an-app-with-ai-for-free">build an app with AI for free</Link>, <Link className="underline" href="/guides/check-your-lovable-app-for-data-leaks">check your app for data leaks</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
