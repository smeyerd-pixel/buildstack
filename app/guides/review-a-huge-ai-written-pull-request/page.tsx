import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("review-a-huge-ai-written-pull-request")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Open the pull request as a visual board", text: "Sign in to Whiteboard with GitHub and install its GitHub App on the repo. Then paste the setup prompt into Claude Code, Codex or your other agent so it can write a whiteboard for each pull request. If your agent doesn't write one, Whiteboard's hosted agent, Devbot, writes the board for you." },
  { name: "Start with the overview, not the diff", text: "Open the board for the pull request. It starts with videos and architecture diagrams that explain what changed and how the parts connect. Read the overview page first and write down, in one sentence, what the change is supposed to do for your users." },
  { name: "Click through from each diagram to the code", text: "Whiteboard's rule is that every diagram must link to the code underneath. Click each box or arrow to zoom down to the exact lines of the diff, like on a map. The semantic diff folds away unchanged code, so you only see what really changed." },
  { name: "Check the reasons, then test the app", text: "Every claim about a requirement or design decision must link to its source, like the prompt you gave. Open those links in the Sessions tab and check the agent did what you asked, and nothing extra. Then run the app and try the changed feature yourself, including a wrong input." },
  { name: "Ask questions, send fixes back, and merge yourself", text: "Comment on a diagram, a page or a line of code. Tag @devbot if you want a question answered. Paste anything unclear or risky back to your coding agent to explain or fix, wait for your automatic checks, and only then click merge yourself." },
];
const faq = [
  { q: "What is a pull request, in plain English?", a: "A pull request (PR) is a proposed set of changes to your project, saved on a separate branch, that someone reviews before it is merged into the main version. AI coding agents often finish a task by opening one. Reviewing it means checking that the changes do what you asked, don't break anything else, and don't add anything you didn't want." },
  { q: "Is Whiteboard free?", a: "Yes for small teams and open source. The Free plan covers organizations with fewer than 5 people (up to 4 people), with 100 hosted Devbot reviews a month and unlimited reviews written by your own agent over MCP. Public open-source repos are free forever with unlimited Devbot reviews. The Team plan is free until January 31, 2027, then $20 per user per month. Whiteboard is in beta." },
  { q: "Does Whiteboard upload my agent's chat history?", a: "Only if you let it. The setup command can add hooks that upload the session transcripts behind commits your agent made, and sessions that made no commits are never uploaded. Credentials in transcripts are blanked on a best-effort basis before upload, but it's best-effort, so don't paste secrets into agent chats. If you don't want sessions shared, choose the \"Whiteboards only\" setup, or run setup without -y so it asks you first. Any member of your Whiteboard organization can read the transcripts attached to a pull request." },
  { q: "Can I trust the diagrams? Could the AI make something up?", a: "Treat every board as a helpful summary, not proof. Whiteboard requires diagrams to link to the code and claims to link to their source, which makes it easy to check, but a summary can still leave things out. Click through to the code for anything involving payments, logins, user data or database changes, and use a testing tool or your own clicking to confirm the app behaves as described." },
  { q: "Do I need Whiteboard if I already use an AI code reviewer?", a: "They answer different questions. An AI reviewer comments on possible bugs line by line. Whiteboard helps you understand the change as a whole: what it does, how the parts fit together and why the agent made its choices. Many people use both, then check the app itself." },
  { q: "What if I work with a team and several agents at once?", a: "Fredrin, shown on Hacker News on December 18, 2026, puts every agent task on a shared ticket board, asks the team multiple-choice questions when a Worker needs a decision, and lets you set how many approvals a merge needs. You can open a Whiteboard board for the pull requests it produces." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const setupPrompt = `Run \`npx @whiteboard.build/cli@latest setup\` and follow what it prints.
If it asks whether to share agent sessions, explain what that means
and wait for my answer. If it prints a sign-in link, show me the
link and code right away, then run it again once I've approved it.
When it finishes, run \`wb status\` and tell me in plain English
what was installed and what I should check.`;
const boardUrl = `https://app.whiteboard.build/<owner>/<repo>/pull/<number>`;
const reviewPrompt = `I'm reviewing pull request #<number> and I can't read every line.
Please explain, in plain English:
1. What does this change do for a user of the app? One or two sentences.
2. Did you change anything I didn't ask for? List it.
3. Does it touch logins, payments, user data, database tables or
   anything that sends email? Point to the files.
4. Which tests check the new behavior, and would they fail if it broke?
5. What should I click in the running app to check it myself?
Don't change any files.`;
const guidance = `# Whiteboard guidance for my-app

- Reviewers are beginners. Explain in plain English, no jargon.
- Always add a "What changed for users" page first.
- Any change to login, payments or the database gets its own page
  with the exact files and a short risk note.
- List anything the agent changed that wasn't in the request.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to review a huge AI-written pull request without reading every line", description: g.description, totalTime: "PT20M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Whiteboard", "Claude Code", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["whiteboard", "fredrin", "genesis", "diff-tour", "claude-code", "openai-codex"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 18, 2026.</p>
      <p>AI agents write a lot of code, fast. You ask for an export button and the pull request touches 40 files. Reading every line isn&apos;t realistic if you&apos;re not a programmer, and approving it blindly is how bugs and surprises reach your users. <T s="whiteboard">Whiteboard</T>, from a YC W26 team, was shown on Hacker News on December 17, 2026 as &quot;code review for the 10k-line PR&quot;. It turns a pull request into a visual walkthrough you can click through, from the big picture down to the exact code. This guide shows a 20-minute routine for using it to review big AI-written changes with confidence.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="open">Step 1: Open the pull request as a visual board</H2>
      <p>Go to <a className="underline" href="https://app.whiteboard.build" rel="noopener">app.whiteboard.build</a>, sign in with GitHub and install the GitHub App on the repositories you want boards for. (If you can&apos;t install the app, you can sign in with GitHub instead, but comments won&apos;t sync back to GitHub.) Then open your project in <T s="claude-code">Claude Code</T>, <T s="openai-codex">Codex</T> or another supported agent and paste this prompt, based on the one in Whiteboard&apos;s docs:</p>
      <Code>{setupPrompt}</Code>
      <p>Setup installs the <code>wb</code> command, adds the Whiteboard MCP server to the agents it finds, and adds skills. Whiteboard supports Claude Code, Codex, Cursor, OpenCode, Pi, Copilot CLI and Antigravity, among others. Restart your agent when it&apos;s done. After that, a board for each pull request lives at this address:</p>
      <Code>{boardUrl}</Code>
      <p>If no agent writes a board within 15 minutes of a push, Devbot writes it for you. Devbot only reads code: it never changes files and can&apos;t push.</p>

      <H2 id="overview">Step 2: Start with the overview, not the diff</H2>
      <p>Open the board and read the first page before anything else. Whiteboard&apos;s default layout is Overview → Requirements → Design → scenarios, with one visual and at most three sentences per page. In one sentence, write down what the change should do for your users, for example: &quot;Customers can download their invoices as a CSV.&quot; If the overview doesn&apos;t match what you asked for, that&apos;s your first warning sign.</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Reading order</th><th className="py-2 pr-4">Question to answer</th><th className="py-2">If the answer is unclear</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">1. Overview</td><td className="py-2 pr-4">What does this change do for users?</td><td className="py-2">Ask @devbot, or ask your agent with the review prompt below</td></tr>
        <tr><td className="py-2 pr-4">2. Requirements</td><td className="py-2 pr-4">Does it match what I asked for, and only that?</td><td className="py-2">Open the linked source, like your original prompt</td></tr>
        <tr><td className="py-2 pr-4">3. Design diagrams</td><td className="py-2 pr-4">Which parts of the app does it touch?</td><td className="py-2">Click each box to see the code behind it</td></tr>
        <tr><td className="py-2 pr-4">4. Risky areas</td><td className="py-2 pr-4">Does it touch logins, payments, user data or the database?</td><td className="py-2">Read those lines yourself or get a second opinion</td></tr>
        <tr><td className="py-2 pr-4">5. The running app</td><td className="py-2 pr-4">Does the feature actually work, including wrong input?</td><td className="py-2">Send it back to the agent with what you saw</td></tr>
      </tbody></table></div>

      <H2 id="code">Step 3: Click through from each diagram to the code</H2>
      <p>You don&apos;t need to understand every line to spot trouble. Click each part of a diagram to zoom down to the diff behind it. Whiteboard&apos;s diff is built on a Rust library that understands code structure, folds away unchanged code and lets you filter the diff to one part of the change. While you look, watch for:</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Files that have nothing to do with your request, like settings, dependencies or unrelated pages.</li>
        <li>Deleted tests, or tests whose expected results were changed to match new behavior.</li>
        <li>Anything that looks like a password, API key or real customer data.</li>
      </ul>
      <p>For a change-by-change view of whether a test really checks each change, pair this with <T s="genesis">Genesis</T> (see <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">how to see what your AI agent changed before you merge</Link>). If you like working in the terminal, <T s="diff-tour">diff-tour</T> turns a change into a guided tour you step through with the arrow keys.</p>

      <H2 id="reasons">Step 4: Check the reasons, then test the app</H2>
      <p>Whiteboard&apos;s second rule is that every claim about a requirement or design decision must link to its source. If setup shared your agent sessions, the <b>Sessions</b> tab on the board lists the agent conversations behind the pull request&apos;s commits, so you can see what you asked for and how the agent interpreted it. Look for places where the agent decided something on its own.</p>
      <p>Then test the app itself. Run it, use the new feature the way a customer would, and try at least one wrong input (an empty field, a huge number, a logged-out visit). If you want agents to click through the app for you, see <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">how to let your AI agent test your app in your browser</Link> and <T s="coderabbit-verify">CodeRabbit Verify</T>, which runs your app on each pull request.</p>
      <p>Want your coding agent to walk you through the review? Paste this:</p>
      <Code>{reviewPrompt}</Code>

      <H2 id="merge">Step 5: Ask questions, send fixes back, and merge yourself</H2>
      <p>Comment on a diagram, a page or a line of code. Tag <b>@devbot</b> in a comment to ask a question about the change; with the GitHub App installed, its replies also appear on the GitHub pull request. Send anything unclear, risky or unrequested back to your coding agent, and ask it to fix or undo it on the same branch. When the board looks right, the app works and your automatic checks pass (see <Link className="underline" href="/guides/keep-ai-code-behind-a-quality-gate">how to keep AI code behind a quality gate</Link>), click merge yourself.</p>
      <p>Optional: to tell Whiteboard what your reviews should focus on, add a file called <code>.wb/whiteboard.md</code> in your repository. Both Devbot and your own agent read it. For example:</p>
      <Code>{guidance}</Code>

      <H2>Which tool fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Big pull requests you can&apos;t read line by line:</b> <T s="whiteboard">Whiteboard</T>, free for teams under 5 and open source.</li>
        <li><b>Checking whether tests really cover each change:</b> <T s="genesis">Genesis</T>, free and open source.</li>
        <li><b>Understanding a change step by step in the terminal:</b> <T s="diff-tour">diff-tour</T>, free and open source.</li>
        <li><b>A team running many agents at once:</b> <T s="fredrin">Fredrin</T>, a shared ticket board for people and agents, free for up to 5 people.</li>
        <li><b>Letting AI review or approve routine pull requests:</b> read <Link className="underline" href="/guides/let-ai-review-and-approve-your-pull-requests">a safe setup for AI review and approvals</Link> first.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Connect Whiteboard to your GitHub repo and let your agent (or Devbot) turn each pull request into a visual board.</li><li>Read the overview first, then click from each diagram down to the code, and check the linked reasons behind decisions.</li><li>Decide whether to share agent sessions, test the app yourself, send problems back to the agent, and merge only when you&apos;re happy.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/get-a-second-ai-review-before-you-push">get a second AI review before you push</Link>, <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">see what your AI agent changed before you merge</Link>, <Link className="underline" href="/guides/let-ai-review-and-approve-your-pull-requests">should you let AI review and approve pull requests</Link>, <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI code before you ship</Link>, <Link className="underline" href="/guides/run-ai-coding-agents-in-parallel">run several AI coding agents at once</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    <p className="text-sm text-gray-500">Need a visual overview of every page in your web app? See <Link className="underline" href="/guides/see-every-page-your-ai-coding-agent-changed">how to see every page your AI coding agent changed</Link>.</p>
    </article>
  );
}
