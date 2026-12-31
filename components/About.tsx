import World from "./World";
import {
  ABOUT_PHOTOS,
  CHAPTERS,
  CONTACT,
  PARTNER_LINE,
  PRAKRITI_URL,
} from "../lib/about";

export default function About() {
  return (
    <div className="min-h-dvh bg-[#12351f] text-white">
      <header className="mx-auto flex max-w-xl items-center justify-between p-4">
        <a href="/" className="logo text-xl font-bold">
          🌱 Rooted
        </a>
        <a href="/" className="font-bold underline">
          ▶ Play the story
        </a>
      </header>
      <main className="mx-auto flex max-w-xl flex-col gap-4 px-4 pb-10">
        <h1 className="pixel text-center text-4xl font-bold">About us</h1>
        <World green kids={["sprout", "nia"]} />
        {CHAPTERS.map((c) => (
          <section
            key={c.level}
            className="rounded-2xl border-4 border-black/30 bg-white/10 p-4"
          >
            <p className="text-sm font-bold uppercase text-lime-300">
              {c.level}
            </p>
            <h2 className="pixel text-2xl font-bold">{c.title}</h2>
            <p className="mt-2 leading-relaxed">{c.text}</p>
          </section>
        ))}
        <section className="rounded-2xl border-4 border-lime-300 p-4">
          <p className="text-sm font-bold uppercase text-lime-300">
            Side quest
          </p>
          <h2 className="pixel text-2xl font-bold">{PARTNER_LINE} Prakriti</h2>
          <p className="mt-2">
            Prakriti is a cause by InAmigos Foundation. Read about their work on
            their official page.
          </p>
          <a
            href={PRAKRITI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-bold underline"
          >
            Visit Prakriti · InAmigos Foundation ↗
          </a>
        </section>
        <h2 className="pixel text-2xl font-bold">Photo mode 📸</h2>
        <p className="text-sm text-white/70">
          Illustrations made with AI (Gemini).
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {ABOUT_PHOTOS.map((p) =>
            p.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.shot}
                src={p.src}
                alt={p.shot}
                className="aspect-square w-full rounded-xl object-cover"
              />
            ) : (
              <div
                key={p.shot}
                className="flex min-h-28 items-center justify-center rounded-xl border-4 border-dashed border-white/30 p-3 text-center text-sm"
              >
                {p.shot}
              </div>
            ),
          )}
        </div>
        <section className="rounded-2xl bg-black/30 p-4">
          <h2 className="pixel text-2xl font-bold">Base camp</h2>
          <p className="text-sm text-white/70">
            Sample details for this demo, not real contacts.
          </p>
          <p className="mt-2">
            📧 {CONTACT.email}
            <br />
            📞 {CONTACT.phone}
            <br />
            📍 {CONTACT.address}
          </p>
        </section>
      </main>
    </div>
  );
}
