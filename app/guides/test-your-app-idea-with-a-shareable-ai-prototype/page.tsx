import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("test-your-app-idea-with-a-shareable-ai-prototype")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  {
    "name": "Choose one idea and one action",
    "text": "Write down who the app is for, the problem it solves and the single action a person should try. Leave accounts, payments and extra features out of this first version."
  },
  {
    "name": "Choose a visual direction",
    "text": "Connect Skope to your coding agent, or browse its library yourself. Pick a few design references and turn what you like about them into a short set of rules for your own prototype."
  },
  {
    "name": "Build the prototype with AI",
    "text": "Open meadow's AI guide and copy its prompt, which includes a working starting program. Adapt that prompt to your idea and ask the assistant for an editable meadow link or a .meadow file."
  },
  {
    "name": "Test it and share it with a few people",
    "text": "Open the finished link in a fresh tab and on your phone. Check that it contains nothing private, then send it to a few people and watch or ask how they use it."
  },
  {
    "name": "Decide what to do next",
    "text": "Use the feedback to improve, rebuild or drop the idea. If you want to show a wider audience, ask your coding agent to make a short video with Bloodmotion."
  }
];
const faq = [
  {
    "q": "Do I need to know how to code?",
    "a": "No. meadow programs are written in C, but its AI guide gives you a ready-made prompt and a working starting program to give your assistant. You still need to open and test the result yourself."
  },
  {
    "q": "Does the person trying my prototype need an account?",
    "a": "No. meadow runs in a modern browser with JavaScript and WebAssembly, without an install or an account. If a chat app cuts off a long link, save a .meadow file and send that instead."
  },
  {
    "q": "Can several people use the same prototype together?",
    "a": "Not live. Each person runs their own copy, and there is no live connection between phones. Changing a copy does not change the version you sent. Use a full app builder or a backend if your idea needs shared accounts or shared data."
  },
  {
    "q": "Can I put private information in a meadow link?",
    "a": "No. Anyone with the complete link or file can read and change a copy of the code. Leave out passwords, API keys and personal information."
  },
  {
    "q": "Do I have to make a video?",
    "a": "No. The video is optional. Start by sharing the prototype itself. Make a video later if the idea works and you want to announce it or explain it to more people."
  }
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const prompts: Record<string, string> = {
  "scope": "I want to test this app idea: [describe your idea]. It is for [who]. Suggest the smallest interactive version that would tell me whether people find it useful. Limit it to one screen and one main action. Write that as three sentences and list three things to leave out. Do not build anything yet.",
  "design": "Use Skope to find three designs for a small [type of app] that will mostly be used on phones. For each one, tell me what it is, who made it and what to notice. Then propose an original visual direction for my prototype: background color, text color, one accent color, font style and spacing. Borrow general principles only, not the artwork. Wait for my approval before building.",
  "test": "Test this meadow prototype against these requirements: [paste requirements]. On a phone-sized screen, check the starting state, the main action and any undo or reset action. Open the final link or file again to confirm it contains the latest version. Tell me what you actually checked and what I need to check myself.",
  "video": "Read https://raw.githubusercontent.com/bikinmotion/bloodmotion/main/skills/bloodmotion/SKILL.md and make a 10-second video introducing my small app, [name]. Use the colors [colors] and simple text and CSS animations. Scene 1: the problem. Scene 2: the one thing the app does. Scene 3: an invitation to try it. Only show features that my prototype actually has. Use fonts and images that are saved locally. Show me still pictures before rendering."
};
const rows: [string, React.ReactNode][] = [
  ["Find real design references before building", <T key="s" s="skope">Skope</T>],
  ["Share a small interactive prototype as a link", <T key="m" s="meadow">meadow</T>],
  ["Turn code into a short launch video", <T key="b" s="bloodmotion">Bloodmotion</T>],
  ["Build a full app with accounts and a database", <span key="l"><T s="lovable">Lovable</T> or <T s="bolt">Bolt</T></span>],
  ["See what went into each coding agent request", <T key="v" s="starvessel">StarVessel</T>],
  ["Give coding agents shared context across an existing codebase", <T key="g" s="graphify">Graphify</T>],
];
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: g.title, description: g.description,
      tool: ["Skope", "meadow", "Claude Code, Codex or another AI assistant"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = (g.tools ?? []).map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated January 1, 2027.</p>

      <p>Before you spend days building an app, it helps to put a small version in front of real people. That small version is a <b>prototype</b>. It only needs to do one thing well enough for someone to try it.</p>
      <p>In this guide, you will choose a look with <T s="skope">Skope</T>, use AI to build a prototype with <T s="meadow">meadow</T>, and send it to a few people. As an optional extra, you can make a short video with <T s="bloodmotion">Bloodmotion</T>. For example, imagine a habit counter: each tap adds one glass of water, and another action undoes the last tap.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="scope">Step 1: Choose one idea and one action</H2>
      <p>Start with the question you want answered. For the habit counter, that might be: can someone record a glass of water without any explanation? If your test needs user accounts, payments or information shared live between people, a single small prototype probably won&apos;t cover it.</p>
      <Code>{prompts.scope}</Code>
      <p>Want a more detailed plan for a bigger project? Follow <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">how to write a spec your AI coding agent will follow</Link>.</p>

      <H2 id="design">Step 2: Choose a visual direction</H2>
      <p>You can browse <a className="underline" href="https://skope.fyi">Skope</a> yourself and save a few designs you like. To let your coding agent search it, add Skope as an <b>MCP server</b>, an add-on that connects your AI to another tool. Run one of these commands, depending on the agent you use:</p>
      <p><T s="claude-code">Claude Code</T>:</p>
      <Code>{"claude mcp add --transport http skope https://skope.fyi/mcp"}</Code>
      <p>Then type <code>/mcp</code> in Claude Code and choose skope to sign in.</p>
      <p><T s="openai-codex">OpenAI Codex</T>:</p>
      <Code>{"codex mcp add skope --url https://skope.fyi/mcp"}</Code>
      <p>If it doesn&apos;t ask you to sign in, run <code>codex mcp login skope</code>. For <T s="cursor">Cursor</T> and other apps, see <a className="underline" href="https://skope.fyi/agents">Skope&apos;s agent setup page</a>. New to MCP? Read our <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">beginner&apos;s guide to adding MCP servers</Link>. Skope&apos;s connection is read-only: the agent can look at designs but cannot change anything through it.</p>
      <Code>{prompts.design}</Code>
      <p>Keep the approved colors and layout notes. You can use the same ones in the prototype and, later, in the video. Each design belongs to the person who made it, so use references for general ideas rather than copying images or layouts exactly.</p>

      <H2 id="build">Step 3: Build the prototype with AI</H2>
      <p><T s="meadow">meadow</T> is a playground for small interactive programs. When you copy a link from its editor, the program itself is stored in that link. You don&apos;t need to buy hosting or create an account to open it.</p>
      <p>Open <a className="underline" href="https://meadow.page/guide/agents/">meadow&apos;s guide to creating a page with an AI agent</a> and choose <b>copy prompt</b>. The copied prompt includes a working counter program and instructions. Paste it into your assistant, such as ChatGPT, Claude, Claude Code or Codex. Add your three-sentence description and your approved design notes, and replace the example behavior with the behavior you want.</p>
      <p>For the habit counter, you could ask for these changes:</p>
      <Code>{"Adapt this meadow program into a water counter. Show the title 'Water today' and start at '0 glasses'. Each tap adds one glass. Backspace undoes a tap without going below zero. Use these colors: [paste your approved colors]. Make the text readable on a phone. Send me an editable meadow link or a complete water.meadow file."}</Code>
      <p>Starting from a working program gives the AI something concrete to adapt. Open the result yourself. If you received a <code>.meadow</code> file, drop it onto <a className="underline" href="https://meadow.page">meadow</a> or use <b>open .meadow file</b>.</p>

      <H2 id="share">Step 4: Test it and share it with a few people</H2>
      <Code>{prompts.test}</Code>
      <p>Even if the AI reports that it tested the app, try it yourself. Open the complete link in a fresh tab and on your phone. For the water counter, two taps should show two glasses, and one undo should show one. Make sure undo doesn&apos;t take the counter below zero.</p>
      <p>Save a copy of each working version with <b>save .meadow</b>. meadow links are independent and editing one copy doesn&apos;t change another. If a messaging app cuts off a long link, send the saved file instead. Read <a className="underline" href="https://meadow.page/guide/sharing/">meadow&apos;s sharing guide</a> for the size limits.</p>
      <p>Check for passwords, API keys and personal details before sending: anyone with the complete link or file can read the code. Then send the prototype to a few people who match your intended audience. Ask them to try the main action without explaining it first. Note where they hesitate and what they expected to happen.</p>

      <H2 id="next">Step 5: Decide what to do next</H2>
      <p>If several people get stuck in the same place, change the prototype and send a new link. If they use it easily and want more, you have a better reason to build a full version. For accounts or a database, compare <T s="lovable">Lovable</T> and <T s="bolt">Bolt</T>, or see <Link className="underline" href="/guides/let-your-ai-agent-set-up-your-app-backend">how to set up an app backend</Link>.</p>
      <p>To announce the idea, <T s="bloodmotion">Bloodmotion</T> can turn a web page into a video. It is free and open source, and it needs your coding agent to run commands on your computer. Follow the <a className="underline" href="https://github.com/bikinmotion/bloodmotion#install">Bloodmotion installation instructions</a>, including the separate FFmpeg requirement, then run <code>bloodmotion doctor</code> to check what is missing. It supports Linux, Apple silicon Macs and Windows on x86-64; Intel Macs are not supported.</p>
      <Code>{prompts.video}</Code>
      <p>Review the still pictures and ask the agent to run Bloodmotion&apos;s check before rendering. If it saved the video page as <code>film/index.html</code>, it can then create the video:</p>
      <Code>{"bloodmotion render film/ -o prototype.mp4"}</Code>
      <p>Watch the whole video before sharing it yourself. For more on scripting and recording, see <Link className="underline" href="/guides/make-a-launch-video-with-your-ai-coding-agent">how to make a launch video with your AI coding agent</Link>.</p>

      <H2>Which tool for what</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>{rows.map(([want, use]) => <tr key={want} className="border-b border-white/5"><td className="py-2 pr-4">{want}</td><td className="py-2 pr-4">{use}</td></tr>)}</tbody>
      </table></div>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Test one idea with one main action.</li><li>Choose design references, then build and test a small shareable prototype.</li><li>Share only a version without private information, and use feedback to decide what to build next.</li></ul>
      <p className="text-sm text-gray-500">Sources: <a className="underline" href="https://skope.fyi/agents">Skope for agents</a>, <a className="underline" href="https://meadow.page/guide/agents/">meadow AI guide</a>, <a className="underline" href="https://meadow.page/guide/sharing/">meadow sharing guide</a> and <a className="underline" href="https://github.com/bikinmotion/bloodmotion">Bloodmotion on GitHub</a>.</p>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/teach-your-ai-coding-agent-your-design-taste">teach your AI coding agent your design taste</Link>, <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your app screens easy to use</Link>, <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI-written code before you ship</Link>, or <Link className="underline" href="/new">see the newest AI tools</Link>.</p>
    </article>
  );
}
