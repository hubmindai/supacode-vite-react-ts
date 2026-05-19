import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-coral mb-3">
        SUPACODE VITE REACT TS · v0.1
      </p>
      <h1 className="text-6xl italic font-medium leading-[1.02] mb-5">
        Vite + React + TS,<br />brand-tokenized.
      </h1>
      <p className="text-lg text-ink-soft max-w-prose leading-relaxed mb-6">
        A SupaCode-themed Vite + React + TypeScript SPA. Edit{" "}
        <code className="font-mono text-sm bg-cream-deep px-1.5 py-0.5">src/App.tsx</code> to
        change this page.
      </p>
      <p className="font-display italic text-2xl text-coral-deep mt-6 max-w-prose border-y border-cream-deep py-5">
        &ldquo;Aviation visibility check, sir. Pre-flight green across the board.&rdquo;
        <span className="block font-mono not-italic text-xs uppercase tracking-widest text-mute mt-2">
          — Edison, the SupaCode persona
        </span>
      </p>

      <section className="border-t border-ink pt-8 mt-10">
        <h2 className="text-2xl italic font-medium mb-4">Try it</h2>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="bg-ink text-paper px-4 py-2 font-mono text-sm hover:bg-ink-soft"
        >
          Count is {count}
        </button>
      </section>
    </div>
  );
}
