"use client";

import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import Scenery, { THEME, type Mood } from "./Scenery";
import { FORM_URL, MOVES, PHOTOS, VIDEOS } from "../lib/content";

const btn =
  "pixel rounded-xl border-b-4 border-black/40 bg-lime-300 px-6 py-3 text-lg font-bold text-black active:translate-y-1 active:border-b-0";

function Clip({ src, fallback = null }: { src: string; fallback?: React.ReactNode }) {
  if (!src) return <>{fallback}</>;
  return <video src={src} autoPlay muted loop playsInline controls className="max-h-[45vh] w-full rounded-2xl object-cover" />;
}

function Hook({ next }: { next: () => void }) {
  const [reels, setReels] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setReels((r) => (r < 47 ? r + 1 : r)), 45);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <div className="pop w-full">
        <Clip
          src={VIDEOS.hook}
          fallback={
            <div className="relative mx-auto h-56 w-36">
              <svg viewBox="0 0 36 56" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
                <path fill="#1b1230" d="M4 0h28v2h2v2h2v48h-2v2h-2v2H4v-2H2v-2H0V4h2V2h2z" />
                <rect x="3" y="7" width="30" height="40" fill="#7c3aed" />
                <rect x="3" y="33" width="30" height="14" fill="#4c1d95" />
                <rect x="14" y="3" width="8" height="2" fill="#6b6385" />
                <rect x="15" y="49" width="6" height="4" fill="#6b6385" />
                <path fill="#ff7bb0" d="M27 33h2v1h1v2h-1v1h-1v1h-1v-1h-1v-1h-1v-2h1v-1h1z" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="logo text-5xl font-bold tabular-nums">{reels}</span>
                <span className="text-sm">reels today</span>
              </div>
            </div>
          }
        />
      </div>
      <h1 className="pop pixel text-3xl font-bold sm:text-5xl">
        You&apos;ve scrolled 47 reels today.
        <br />
        <span className="text-rose-800">Planted 0 trees.</span>
      </h1>
      <button className={`pop ${btn}`} onClick={next}>Oof. Continue ▶</button>
    </>
  );
}

function Future({ next }: { next: () => void }) {
  return (
    <>
      <p className="pop pixel text-3xl font-bold">PLOT TWIST: it&apos;s 2070</p>
      <Clip src={VIDEOS.future} />
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">&ldquo;What was a tree?&rdquo;</h2>
      <p className="pop font-bold">Nia, age 10. She has never seen one.</p>
      <button className={`pop ${btn}`} onClick={next}>Wait, what?! ▶</button>
    </>
  );
}

function Rewind({ next, fixed, fix }: { next: () => void; fixed: boolean; fix: () => void }) {
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">You&apos;re back in {new Date().getFullYear()}.</h2>
      <Clip src={fixed ? VIDEOS.rewind : ""} />
      <p className="pop text-lg font-bold" role="status">
        {fixed ? "See that? One generation can flip the whole map. 🌳" : "Abhi time hai. Fix it."}
      </p>
      {fixed ? (
        <button className={btn} onClick={next}>Show me how ▶</button>
      ) : (
        <button className={`pop ${btn}`} onClick={fix}>🌱 Plant it</button>
      )}
    </>
  );
}

function Moves({ next }: { next: () => void }) {
  const [id, setId] = useState(MOVES[0].id);
  const move = MOVES.find((m) => m.id === id) ?? MOVES[0];
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-4xl">Choose your move</h2>
      <div className="pop grid w-full grid-cols-2 gap-2">
        {MOVES.map((m) => (
          <button
            key={m.id}
            onClick={() => setId(m.id)}
            aria-pressed={m.id === id}
            className={`rounded-xl border-4 p-2 font-bold text-white ${m.id === id ? "border-lime-300 bg-[#14522e]" : "border-transparent bg-[#14522e]/75"}`}
          >
            <span className="block text-2xl">{m.icon}</span>
            {m.title}
          </button>
        ))}
      </div>
      <div className="pop w-full rounded-2xl bg-[#0f3b22]/90 p-4 text-left text-white">
        <p className="pixel text-xl text-lime-300">{move.line}</p>
        <ul className="mt-2 list-inside list-[square] space-y-1">
          {move.steps.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <p className="pop rounded-xl bg-white/80 px-3 py-2 text-sm text-black">Pro tip: plant when the monsoon starts, then water through the first two summers.</p>
      <button className={`pop ${btn}`} onClick={next}>See the proof ▶</button>
    </>
  );
}

function Gallery({ next }: { next: () => void }) {
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">Proof we were here 📸</h2>
      <div className="pop grid w-full grid-cols-3 gap-2">
        {PHOTOS.length
          ? PHOTOS.map((p) => (
              <figure key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption} className="aspect-square w-full rounded-xl object-cover" />
                <figcaption className="text-xs">{p.caption}</figcaption>
              </figure>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex aspect-square items-center justify-center rounded-xl border-4 border-dashed border-[#0b2740]/40 bg-white/50 text-sm">
                Your tree
              </div>
            ))}
      </div>
      {FORM_URL ? (
        <a className={`pop ${btn}`} href={FORM_URL} target="_blank" rel="noopener noreferrer">Send your tree 🌳</a>
      ) : (
        <p className="pop pixel rounded-xl bg-[#0b2740] px-5 py-3 text-white">Photo submissions opening soon 🌳</p>
      )}
      <p className="pop rounded-lg bg-white/70 px-3 py-1 text-xs">Ask before showing anyone&apos;s face. Under 18? Get a parent&apos;s OK first.</p>
      <button className={`pop ${btn}`} onClick={next}>One last thing ▶</button>
    </>
  );
}

function Finale({ restart }: { restart: () => void }) {
  const [copied, setCopied] = useState("");
  const share = async () => {
    try {
      await navigator.clipboard.writeText(`Don't be the brain rot generation. Be the root generation. 🌱 ${location.href}`);
      setCopied("Copied! Send it to 3 friends.");
    } catch {
      setCopied("Couldn't copy. Share this page's link with 3 friends.");
    }
  };
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">
        Don&apos;t be the brain rot generation.
        <br />
        <span className="text-lime-300">Be the root generation.</span>
      </h2>
      <p className="pop">No rewards. No donations. The next generation gets the shade.</p>
      <p className="pop pixel text-xl">Phone down. Go plant one. 🌱</p>
      <button className={`pop ${btn}`} onClick={share}>Dare your friends</button>
      <p role="status" className="text-sm">{copied}</p>
      <button className="pop underline" onClick={restart}>↺ Play again</button>
    </>
  );
}

const SCENES = [Hook, Future, Rewind, Moves, Gallery, Finale];
const MOODS: Mood[] = ["dead", "city", "hope", "moves", "proof", "final"];

export default function Rooted() {
  const [step, setStep] = useState(0);
  // Follows the device's "reduce motion" setting until the visitor taps the button.
  const [motion, setMotion] = useState(false);
  useEffect(() => setMotion(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const [fixed, setFixed] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const Scene = SCENES[step];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!stage.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animate(stage.current.querySelectorAll(".pop"), {
      opacity: [0, 1], translateY: [24, 0], delay: stagger(110), duration: 500, ease: "outCubic",
    });
  }, [step]);

  const mood: Mood = step === 2 && fixed ? "saved" : MOODS[step];
  const go = (n: number) => { setFixed(false); setStep(n); };
  const next = () => go(Math.min(step + 1, SCENES.length - 1));

  return (
    <div className="min-h-dvh" style={{ color: THEME[mood].ink }}>
      <Scenery mood={mood} motion={motion} />
      <header className="relative mx-auto flex max-w-xl items-center gap-3 p-4">
        <span className="logo text-xl font-bold">🌱 Rooted</span>
        <div className="flex flex-1 gap-1" aria-label={`Level ${step + 1} of ${SCENES.length}`}>
          {SCENES.map((_, i) => (
            <span key={i} className={`h-3 flex-1 bg-current ${i <= step ? "" : "opacity-25"}`} />
          ))}
        </div>
        <button onClick={() => setMotion(!motion)} aria-pressed={motion} aria-label="Background animation" title="Background animation">
          {motion ? "🍃 On" : "🍃 Off"}
        </button>
        <a href="/about" className="font-bold underline">About</a>
        <button className="disabled:invisible" disabled={step === 0} onClick={() => go(step - 1)}>◀ Back</button>
      </header>
      <main key={step} ref={stage} className="relative mx-auto flex max-w-xl flex-col items-center gap-4 px-4 pb-[clamp(230px,40vh,420px)] text-center">
        <Scene next={next} restart={() => go(0)} fixed={fixed} fix={() => setFixed(true)} />
      </main>
    </div>
  );
}
