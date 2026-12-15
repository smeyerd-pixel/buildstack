import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("see-your-ai-built-mobile-app-on-iphone-and-android")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Check what kind of app you have", text: "Ask your coding agent whether your app is Expo or React Native, SwiftUI or UIKit (Swift), or Kotlin with Jetpack Compose. Peach, the free-in-beta simulator in this guide, supports Expo and React Native (version 0.76 or newer) and Swift apps on a simulated iPhone, while Android support is still experimental." },
  { name: "Try the simulator in your browser first", text: "Open peachsim.com on a laptop or desktop. The phone on the home page is the real simulator running in your browser tab: press play on the demo tour or tap and scroll it yourself. It costs nothing and needs no install, so you can see if it feels right before touching your project." },
  { name: "Let your agent install Peach and open your app", text: "On a Mac or Linux computer, paste the setup prompt into Claude Code, Codex or Cursor. The agent installs the peach command (no Node.js or admin password needed), asks you to sign in, runs a compatibility check and opens your app with peach open 8081 for an Expo or React Native dev server, or peach open ./MyApp.xcodeproj for a Swift app." },
  { name: "Have the agent check the screens for you", text: "Ask the agent to read the screen as text with peach describe, take screenshots on an iPhone and an Android phone, switch to dark mode, and list any errors. Then tap through the app yourself in the simulator window to confirm it works the way you expect." },
  { name: "Save one smoke test and share a preview", text: "Ask the agent to write a short Maestro test that taps through your most important path, run it with peach test, and keep it so every future change can be checked the same way. When you want feedback, a --preview run gives you a link where anyone can watch the recording and tap into your real app without installing anything." },
];
const faq = [
  { q: "Do I need a Mac to see my iPhone app?", a: "Not with Peach. The peach command runs on macOS and Linux, and it re-creates the iPhone's system screens itself, so it doesn't need Xcode or a Mac. On Windows, the command isn't available yet; you can try the simulator in your browser at peachsim.com or use Peach Cloud's hosted simulators. Note you still need Apple's tools (and a Mac or a cloud build service) when it's time to publish to the App Store." },
  { q: "Is Peach free?", a: "Running simulators on your own Mac or Linux computer is free during the public beta, including for commercial work. Peach Cloud features are pay-as-you-go: $0.005 per simulator minute, $0.02 per uploaded build or recording, and $0.10 per AI pull-request recording, with your first top-up matched up to $20. You need a Peach account, and Peach's own docs mention that some new accounts land on a waitlist." },
  { q: "Is a simulator as good as testing on a real phone?", a: "It's great for day-to-day checks, but not the final word. Peach says 305 published screens from 68 real apps match iOS 27 within 1% of pixels, and 130 third-party apps run unchanged, but it doesn't emulate phone hardware, and a large app can hit an API it doesn't support yet (peach compat lists those by name). Before you launch, still try your app on at least one real phone, for example with Expo Go." },
  { q: "My app was built with an AI app builder. Will this work?", a: "If the builder gives you the project code and it's an Expo or React Native app (as many mobile app builders, such as Rork, produce), yes: download or sync the code, start its dev server, and point Peach at it. If you only have a website (a web app from Lovable or Bolt, for example), you don't need a phone simulator; resize your browser or use your browser's device toolbar instead." },
  { q: "Does Peach send my code anywhere?", a: "Peach compiles and runs your app on your own machine for local simulators. Its setup prompt tells the agent that Peach sends nothing about your project unless you agree, and uploads only happen when you choose to share a preview or use Peach Cloud. Your coding agent itself still sends the files it reads to its AI provider, as usual." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const checkPrompt = `What kind of mobile app is this project? Tell me in one line:
Expo / React Native (and which React Native version),
SwiftUI or UIKit (Swift), or Kotlin with Jetpack Compose.
Also tell me the exact command that starts its dev server.
Don't change any files.`;
const setupPrompt = `Set up Peach, the iOS and Android simulator, for this app and
show me the app running in it. Work from the project root.
Do not add Peach to the app's dependencies or change its scripts.
1. If \`peach\` is not installed, run:
   curl -fsSL https://peachsim.com/install.sh | sh
2. Check sign-in with \`peach auth\`. If I'm not signed in, ask me
   to run \`peach login\` (it opens my browser), then \`peach setup --yes\`.
   If setup says the account is on the waitlist, tell me and stop.
3. Run \`peach skill install\` to add Peach's agent skills.
4. Run \`peach compat\` and tell me anything marked partial,
   unsupported or unknown. Then start the dev server with this
   project's own command and run \`peach open <port>\`
   (or \`peach open ./MyApp.xcodeproj\` for a Swift app).
5. Run \`peach wait ready\`, \`peach describe\` and \`peach get errors\`,
   save \`peach screenshot home.png\`, and tell me what's on screen.`;
const manualCmd = `# Mac or Linux, in your project folder
curl -fsSL https://peachsim.com/install.sh | sh

# Expo / React Native: start your dev server...
npx expo start --port 8081
# ...then in a second terminal, same folder:
peach open 8081

# Swift app instead:
peach open ./MyApp.xcodeproj`;
const reviewPrompt = `Use Peach to check my app's main screens.
1. Run \`peach describe\` on each screen and tell me anything that
   looks cut off, overlapping or missing a label.
2. Take screenshots on an iPhone and on an Android phone
   (\`peach device set pixel-8\`; Android is experimental, so tell me
   if something only breaks there).
3. Switch to dark mode with \`peach shell appearance dark\` and
   screenshot again.
4. Run \`peach get errors\` and list every error in plain English.
Don't fix anything yet. Give me a short list, worst problem first.`;
const smokeTest = `# .maestro/smoke.yaml  (replace the words with your own buttons)
- launchApp: {}
- extendedWaitUntil:
    visible: 'Welcome'
    timeout: 10000
- tapOn: 'Get Started'
- assertVisible: 'Home'
- takeScreenshot: home`;
const runTest = `peach test .maestro/smoke.yaml

# record it and get a shareable link (an upload costs $0.02)
peach test .maestro/smoke.yaml --preview --preview-open`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to see your AI-built mobile app on an iPhone and Android screen", description: g.description, totalTime: "PT30M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Peach", "Claude Code", "OpenAI Codex", "Cursor"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["peach-simulator", "claude-code", "openai-codex", "cursor", "rork", "aotus"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 15, 2026.</p>
      <p>Your AI agent says your mobile app is &quot;done,&quot; but you can&apos;t actually see it. The usual answer is Xcode (Mac only, a huge download) or Android Studio (a heavy virtual phone), which is a lot to ask of a beginner. This guide shows a lighter path with <T s="peach-simulator">Peach</T>, a new iPhone and Android simulator that runs your app from its code on a Mac, on Linux or in a browser tab, and that your coding agent (<T s="claude-code">Claude Code</T>, <T s="openai-codex">Codex</T> or <T s="cursor">Cursor</T>) can drive for you. Its makers published how it works on December 14, 2026, and it got over 230 points on Hacker News the same day.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="check">Step 1: Check what kind of app you have</H2>
      <p>Mobile apps come in a few flavors, and the simulator needs to know which. You don&apos;t have to figure it out; ask your agent:</p>
      <Code>{checkPrompt}</Code>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Your app</th><th className="py-2">Does Peach run it?</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Expo or React Native 0.76+, on iPhone</td><td className="py-2">Yes. Point it at your dev server&apos;s port.</td></tr>
        <tr><td className="py-2 pr-4">SwiftUI or UIKit (Swift), on iPhone or iPad</td><td className="py-2">Yes. It compiles your Xcode project or Swift package itself.</td></tr>
        <tr><td className="py-2 pr-4">Expo or React Native, on Android</td><td className="py-2">Experimental. Many Expo modules&apos; Android code doesn&apos;t run yet.</td></tr>
        <tr><td className="py-2 pr-4">Kotlin with Jetpack Compose</td><td className="py-2">Experimental. Older View-based Android apps don&apos;t run yet.</td></tr>
        <tr><td className="py-2 pr-4">A website or web app</td><td className="py-2">Not needed. Use your browser&apos;s phone-size view instead.</td></tr>
      </tbody></table></div>

      <H2 id="browser">Step 2: Try the simulator in your browser first</H2>
      <p>Go to <a className="underline" href="https://peachsim.com" rel="noopener">peachsim.com</a> on a laptop or desktop (on a phone it only shows a picture). The phone on the page is the real simulator. Press play to watch a tour through sample apps and the real Bluesky app, or tap and scroll it yourself. If it feels smooth on your computer, move on.</p>

      <H2 id="install">Step 3: Let your agent install Peach and open your app</H2>
      <p>On a Mac or a Linux computer, paste this into your coding agent. It&apos;s a shortened version of the setup prompt from Peach&apos;s own docs:</p>
      <Code>{setupPrompt}</Code>
      <p>The agent will pause and ask you to sign in, because running simulators needs a free Peach account. If you prefer to type the commands yourself, these are the basics:</p>
      <Code>{manualCmd}</Code>
      <p className="text-sm text-gray-500">The install line downloads and runs a script from the internet. That&apos;s normal for developer tools, but if you want to check a tool first, see <Link className="underline" href="/guides/check-a-repo-before-you-run-it">how to check a repo before you or your AI agent run it</Link>.</p>

      <H2 id="review">Step 4: Have the agent check the screens for you</H2>
      <p>The useful part for vibe coders: your agent can &quot;see&quot; the phone. <code>peach describe</code> lists every button and label on the screen as text, so the agent can tap through the app and spot problems without you narrating screenshots. Try this:</p>
      <Code>{reviewPrompt}</Code>
      <p>Then use the app yourself for two minutes. If something looks wrong only in Peach, ask the agent to explain it and, with your OK, report it with <code>peach support report</code>.</p>

      <H2 id="test">Step 5: Save one smoke test and share a preview</H2>
      <p>A smoke test is a tiny script that taps through your most important path and fails loudly if it breaks. Ask your agent to write one for your app, in the Maestro format Peach runs, something like:</p>
      <Code>{smokeTest}</Code>
      <Code>{runTest}</Code>
      <p>Run it after every big change, or ask your agent to run it before it says &quot;done.&quot; The preview link lets a friend or beta user tap through your real app in their browser, with nothing to install. Previews start private; you turn on a public link from the preview page.</p>

      <H2>Which option fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Expo or React Native app on a Mac or Linux laptop:</b> <T s="peach-simulator">Peach</T>, set up by your agent with the Step 3 prompt.</li>
        <li><b>On Windows:</b> try the browser demo, consider Peach Cloud&apos;s hosted simulators, or install Expo Go on your own phone and scan the QR code from <code>npx expo start</code>.</li>
        <li><b>Don&apos;t have code yet:</b> start from a mobile app builder like <T s="rork">Rork</T>, or create a starter with <code>npx create-expo-app@latest my-app</code> and ask your agent to build from there.</li>
        <li><b>Want the agent to keep working while you sleep:</b> <T s="aotus">Aotus</T> (launched December 14) queues tasks overnight and only marks them passed when your own test command goes green.</li>
        <li><b>Building a web app, not a phone app:</b> read <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">how to let your AI agent test your app in your browser</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Ask your agent what kind of mobile app you have; Peach runs Expo, React Native and Swift apps on a simulated iPhone, with Android experimental.</li><li>Try it free in your browser, then let your agent install it and open your app with one prompt.</li><li>Have the agent read and screenshot the screens, save one smoke test, and share a preview link for feedback, and still try a real phone before launch.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your AI-built app screens easy to use</Link>, <Link className="underline" href="/guides/make-a-launch-video-with-your-ai-coding-agent">make a launch video with your AI coding agent</Link>, <Link className="underline" href="/use-case/app-builders">the best AI app builders</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
