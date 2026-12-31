"use client";

import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import World from "./World";
import { FORM_URL, MOVES, PHOTOS, VIDEOS } from "../lib/content";

const btn =
  "pixel rounded-xl border-b-4 border-black/40 bg-lime-300 px-6 py-3 text-lg font-bold text-black active:translate-y-1 active:border-b-0";

function Clip({ src, fallback }: { src: string; fallback: React.ReactNode }) {
  if (!src) return <>{fallback}</>;
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      controls
      className="max-h-[45vh] w-full rounded-2xl object-cover"
    />
  );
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
            <div className="mx-auto flex h-64 w-44 flex-col items-center justify-center rounded-3xl border-4 border-white/30 bg-gradient-to-b from-fuchsia-600 to-indigo-900">
              <span className="text-5xl">📱</span>
              <span className="pixel mt-3 text-5xl font-bold tabular-nums">
                {reels}
              </span>
              <span className="text-sm">reels today</span>
            </div>
          }
        />
      </div>
      <h1 className="pop pixel text-3xl font-bold sm:text-5xl">
        You&apos;ve scrolled 47 reels today.
        <br />
        <span className="text-orange-300">Planted 0 trees.</span>
      </h1>
      <button className={`pop ${btn}`} onClick={next}>
        Oof. Continue ▶
      </button>
    </>
  );
}

function Future({ next }: { next: () => void }) {
  return (
    <>
      <p className="pop pixel text-3xl font-bold text-orange-300">
        PLOT TWIST: it&apos;s 2070
      </p>
      <div className="pop w-full">
        <Clip
          src={VIDEOS.future}
          fallback={<World green={false} kids={["sprout", "nia"]} />}
        />
      </div>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">
        &ldquo;What was a tree?&rdquo;
      </h2>
      <p className="pop text-white/80">Nia, age 10. She has never seen one.</p>
      <button className={`pop ${btn}`} onClick={next}>
        Wait, what?! ▶
      </button>
    </>
  );
}

function Rewind({ next }: { next: () => void }) {
  const [fixed, setFixed] = useState(false);
  const world = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !fixed ||
      !world.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    animate(world.current.querySelectorAll(".tree"), {
      translateY: [60, 0],
      opacity: [0, 1],
      delay: stagger(180),
      duration: 700,
      ease: "outBack",
    });
  }, [fixed]);
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">
        You&apos;re back in {new Date().getFullYear()}.
      </h2>
      <div ref={world} className="pop w-full">
        <Clip
          src={fixed ? VIDEOS.rewind : ""}
          fallback={<World green={fixed} />}
        />
      </div>
      <p className="pop text-lg" role="status">
        {fixed
          ? "See that? One generation can flip the whole map. 🌳"
          : "Abhi time hai. Fix it."}
      </p>
      {fixed ? (
        <button className={btn} onClick={next}>
          Show me how ▶
        </button>
      ) : (
        <button className={`pop ${btn}`} onClick={() => setFixed(true)}>
          🌱 Plant it
        </button>
      )}
    </>
  );
}

function Moves({ next }: { next: () => void }) {
  const [id, setId] = useState(MOVES[0].id);
  const move = MOVES.find((m) => m.id === id) ?? MOVES[0];
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-4xl">
        Choose your move
      </h2>
      <div className="pop grid w-full grid-cols-2 gap-2">
        {MOVES.map((m) => (
          <button
            key={m.id}
            onClick={() => setId(m.id)}
            aria-pressed={m.id === id}
            className={`rounded-xl border-4 p-2 font-bold ${m.id === id ? "border-lime-300 bg-lime-300/20" : "border-white/20"}`}
          >
            <span className="block text-2xl">{m.icon}</span>
            {m.title}
          </button>
        ))}
      </div>
      <div className="pop w-full rounded-2xl bg-white/10 p-4 text-left">
        <p className="pixel text-xl text-lime-300">{move.line}</p>
        <ul className="mt-2 list-inside list-[square] space-y-1">
          {move.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <p className="pop text-sm text-white/80">
        Pro tip: plant when the monsoon starts, then water through the first two
        summers.
      </p>
      <button className={`pop ${btn}`} onClick={next}>
        See the proof ▶
      </button>
    </>
  );
}

function Gallery({ next }: { next: () => void }) {
  return (
    <>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">
        Proof we were here 📸
      </h2>
      <div className="pop grid w-full grid-cols-3 gap-2">
        {PHOTOS.length
          ? PHOTOS.map((p) => (
              <figure key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.caption}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <figcaption className="text-xs">{p.caption}</figcaption>
              </figure>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-xl border-4 border-dashed border-white/25 text-sm text-white/70"
              >
                Your tree
              </div>
            ))}
      </div>
      {FORM_URL ? (
        <a
          className={`pop ${btn}`}
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send your tree 🌳
        </a>
      ) : (
        <p className="pop pixel rounded-xl bg-white/10 px-5 py-3">
          Photo submissions opening soon 🌳
        </p>
      )}
      <p className="pop text-xs text-white/70">
        Ask before showing anyone&apos;s face. Under 18? Get a parent&apos;s OK
        first.
      </p>
      <button className={`pop ${btn}`} onClick={next}>
        One last thing ▶
      </button>
    </>
  );
}

function Finale({ restart }: { restart: () => void }) {
  const [copied, setCopied] = useState("");
  const share = async () => {
    try {
      await navigator.clipboard.writeText(
        `Don't be the brain rot generation. Be the root generation. 🌱 ${location.href}`,
      );
      setCopied("Copied! Send it to 3 friends.");
    } catch {
      setCopied("Couldn't copy. Share this page's link with 3 friends.");
    }
  };
  return (
    <>
      <div className="pop w-full">
        <World green kids={["sprout", "nia"]} />
      </div>
      <h2 className="pop pixel text-3xl font-bold sm:text-5xl">
        Don&apos;t be the brain rot generation.
        <br />
        <span className="text-lime-300">Be the root generation.</span>
      </h2>
      <p className="pop">
        No rewards. No donations. The next generation gets the shade.
      </p>
      <p className="pop pixel text-xl">Phone down. Go plant one. 🌱</p>
      <button className={`pop ${btn}`} onClick={share}>
        Dare your friends
      </button>
      <p role="status" className="text-sm">
        {copied}
      </p>
      <button className="pop underline" onClick={restart}>
        ↺ Play again
      </button>
    </>
  );
}

const SCENES = [Hook, Future, Rewind, Moves, Gallery, Finale];
const SKY = ["#1a1030", "#2b2724", "#10324a", "#12351f", "#1f2547", "#0f3b2a"];

export default function Rooted() {
  const [step, setStep] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const Scene = SCENES[step];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (
      !stage.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    animate(stage.current.querySelectorAll(".pop"), {
      opacity: [0, 1],
      translateY: [24, 0],
      delay: stagger(110),
      duration: 500,
      ease: "outCubic",
    });
  }, [step]);

  const next = () => setStep((s) => Math.min(s + 1, SCENES.length - 1));

  return (
    <div
      className="min-h-dvh text-white transition-colors duration-700"
      style={{ background: SKY[step] }}
    >
      <header className="mx-auto flex max-w-xl items-center gap-3 p-4">
        <span className="logo text-xl font-bold">🌱 Rooted</span>
        <div
          className="flex flex-1 gap-1"
          aria-label={`Level ${step + 1} of ${SCENES.length}`}
        >
          {SCENES.map((_, i) => (
            <span
              key={i}
              className={`h-3 flex-1 ${i <= step ? "bg-lime-300" : "bg-white/20"}`}
            />
          ))}
        </div>
        <button
          className="disabled:invisible"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          ◀ Back
        </button>
      </header>
      <main
        key={step}
        ref={stage}
        className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 pb-10 text-center"
      >
        <Scene next={next} restart={() => setStep(0)} />
      </main>
    </div>
  );
}
