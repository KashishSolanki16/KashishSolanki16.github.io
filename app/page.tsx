"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SiteNav } from "@/components/shared/SiteNav";
import { Reveal } from "@/components/shared/Reveal";
import { warmPalettes, warmFontPairs } from "@/lib/warmThemes";
import {
  profile,
  aboutParagraphs,
  experiences,
  education,
  involvement,
  hobbies,
  recommendations,
  showBeyondWork,
  showLeadership,
  socials,
  earlierStory,
  type Experience,
} from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  // Baked-in look: Clay palette + Playfair·Karla fonts.
  const themeStyle = {
    ...warmPalettes[0].vars,
    "--font-serif": warmFontPairs[2].serif,
    "--font-rounded": warmFontPairs[2].body,
  } as CSSProperties;

  return (
    <div
      id="top"
      style={themeStyle}
      className="min-h-screen bg-gradient-to-b from-warm-bg via-warm-bg to-warm-sand/40 font-rounded text-warm-ink transition-colors selection:bg-warm-clay/25"
    >
      <SiteNav variant="warm" />

      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-6 sm:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-warm-clay/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-40 -z-10 h-72 w-72 rounded-full bg-warm-moss/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-warm-ink/15 bg-warm-bg/60 px-4 py-1.5 text-sm font-medium text-warm-ink/70"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warm-moss opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-warm-moss" />
              </span>
              Open to Product Marketing · Strategy &amp; Growth roles
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.05 }}
              className="font-serif text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-br from-warm-clay to-[#d98a5f] bg-clip-text text-transparent">
                {profile.firstName}
              </span>
              <span className="text-warm-clay">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-warm-ink/75 sm:text-xl"
            >
              A {profile.tagline.toLowerCase()}. {profile.headline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-gradient-to-br from-warm-clay to-[#dd8a54] px-6 py-3 text-sm font-semibold text-warm-bg shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-warm-clay/30"
              >
                Say hello
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-3 text-sm font-semibold text-warm-ink/60 underline-offset-4 hover:text-warm-clay hover:underline"
              >
                {profile.linkedinHandle}
              </a>
            </motion.div>
          </div>

          {/* Headshot placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xs md:max-w-none"
          >
            <div className="absolute -inset-2.5 -z-10 rotate-3 rounded-[2.85rem] bg-warm-sand" />
            <div className="relative rounded-[2.85rem] border border-warm-ink/15 bg-warm-bg p-2 shadow-[0_28px_70px_-35px_rgba(44,36,32,0.55)]">
              <div className="aspect-[4/5] overflow-hidden rounded-[2.35rem] bg-warm-sand ring-1 ring-inset ring-warm-ink/5">
                <img
                  src={profile.headshot}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-warm-ink px-4 py-1.5 text-xs font-medium text-warm-bg">
              📍 {profile.location}
            </span>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------------------------------- ABOUT */}
      <section id="intro" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel>A little about me</SectionLabel>
          </Reveal>
          <div className="space-y-6">
            {aboutParagraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-xl leading-relaxed text-warm-ink/80">
                  {para.map((seg, j) => {
                    if (typeof seg === "string") return <span key={j}>{seg}</span>;

                    // A `line` group starts on its own line, but otherwise
                    // inherits the paragraph's styling so inline highlights
                    // inside it look identical to the ones around them.
                    if ("line" in seg) {
                      return (
                        <span key={j} className="block">
                          {seg.line.map((s, k) =>
                            typeof s === "string" ? (
                              <span key={k}>{s}</span>
                            ) : (
                              <em
                                key={k}
                                className="-ml-px font-semibold italic text-warm-clay"
                              >
                                {s.text}
                              </em>
                            )
                          )}
                        </span>
                      );
                    }

                    if (seg.style === "quote") {
                      return (
                        <span
                          key={j}
                          className="font-medium italic text-warm-clay"
                        >
                          {seg.text}
                        </span>
                      );
                    }

                    // "highlight" — typographic stress, no background block.
                    return (
                      <em
                        key={j}
                        className="-ml-px font-semibold italic text-warm-clay"
                      >
                        {seg.text}
                      </em>
                    );
                  })}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- EXPERIENCE */}
      <section id="experience" className="px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <SectionLabel center>The journey so far</SectionLabel>
          </Reveal>

          <div className="relative space-y-12 sm:pl-8">
            {/* timeline rail */}
            <span className="absolute left-0 top-2 hidden h-full w-px bg-warm-ink/15 sm:block" />
            {experiences.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.04}>
                <article className="relative">
                  <span className="absolute -left-8 top-2 hidden h-3 w-3 rounded-full bg-warm-clay ring-4 ring-warm-bg sm:block" />
                  <div className="rounded-[2rem] border border-warm-ink/10 bg-warm-bg/60 p-6 shadow-[0_10px_40px_-30px_rgba(44,36,32,0.6)] sm:p-8">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <LogoTile exp={exp} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
                            {exp.website ? (
                              <a
                                href={exp.website}
                                target="_blank"
                                rel="noreferrer"
                                className="underline-offset-4 transition hover:text-warm-clay hover:underline"
                              >
                                {exp.company}
                              </a>
                            ) : (
                              exp.company
                            )}
                          </h3>
                          <span className="text-sm text-warm-ink/50">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 font-medium text-warm-clay">{exp.role}</p>
                        <p className="text-sm text-warm-ink/55">{exp.context}</p>
                      </div>
                    </div>
                    <p className="mt-4 leading-relaxed text-warm-ink/75">
                      {exp.blurb}
                    </p>

                    {exp.skills.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-warm-clay/25 bg-warm-clay/10 px-3 py-1 text-xs font-medium text-warm-clay"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {exp.metrics.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.metrics.map((m) => (
                          <span
                            key={m.label}
                            className="rounded-full border border-warm-ink/10 bg-warm-sand/50 px-3 py-1.5 text-sm"
                          >
                            <span className="font-serif font-semibold text-warm-clay">
                              {m.value}
                            </span>{" "}
                            <span className="text-warm-ink/60">{m.label}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {exp.articles.length > 0 && (
                      <div className="mt-6 border-t border-warm-ink/10 pt-5">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-warm-ink/40">
                          Featured / coverage
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {exp.articles.map((a) => (
                            <a
                              key={a.title}
                              href={a.href}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-between gap-3 rounded-2xl bg-warm-sand/50 p-4 text-sm transition hover:bg-warm-sand"
                            >
                              <span>
                                <span className="block font-medium text-warm-ink">
                                  {a.title}
                                </span>
                                <span className="text-warm-ink/55">{a.outlet}</span>
                              </span>
                              <span className="text-warm-clay">↗</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Internships one-liner */}
            <Reveal delay={0.05}>
              <div className="relative">
                <span className="absolute -left-8 top-2.5 hidden h-3 w-3 rounded-full border-2 border-warm-clay bg-warm-bg sm:block" />
                <p className="rounded-2xl border border-dashed border-warm-ink/20 bg-warm-sand/30 px-5 py-4 text-sm italic leading-relaxed text-warm-ink/70">
                  <span className="mr-2 font-semibold not-italic text-warm-clay">
                    & earlier:
                  </span>
                  {earlierStory.map((seg, i) =>
                    typeof seg === "string" ? (
                      <span key={i}>{seg}</span>
                    ) : (
                      <a
                        key={i}
                        href={seg.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-warm-ink underline decoration-warm-clay/50 underline-offset-2 transition hover:text-warm-clay"
                      >
                        {seg.text}
                      </a>
                    )
                  )}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- EDUCATION */}
      <section id="education" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <SectionLabel center>Education</SectionLabel>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.05}>
                <div className="h-full rounded-[2rem] border border-warm-ink/10 bg-warm-bg/60 p-7">
                  <span className="text-sm text-warm-ink/50">{e.period}</span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold">
                    {e.school}
                  </h3>
                  <p className="font-medium text-warm-clay">{e.degree}</p>
                  <p className="text-sm text-warm-ink/55">{e.location}</p>
                  <ul className="mt-4 space-y-2">
                    {e.notes.map((n) => (
                      <li key={n} className="text-sm text-warm-ink/70">
                        ★ {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------- LEADERSHIP & COMMUNITY */}
      {/* Toggled by `showLeadership` in lib/content.ts. */}
      {showLeadership && (
      <section id="involvement" className="px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <SectionLabel center>Leadership & community</SectionLabel>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {involvement.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.05}>
                <article className="flex h-full flex-col rounded-[1.75rem] border border-warm-ink/10 bg-warm-bg/60 p-4">
                  <Slideshow
                    images={item.images}
                    alt={item.title}
                    className="aspect-[4/3]"
                  />
                  <div className="mt-4 flex min-w-0 flex-1 flex-col px-1">
                    <h3 className="font-serif text-xl font-semibold">
                      {item.title}
                    </h3>
                    {item.meta && (
                      <p className="mt-0.5 text-sm font-medium text-warm-clay">
                        {item.meta}
                      </p>
                    )}
                    <ul className="mt-3 space-y-1.5">
                      {item.points.map((p) => (
                        <li
                          key={p}
                          className="flex gap-2 text-sm leading-relaxed text-warm-ink/75"
                        >
                          <span className="mt-1 text-warm-moss">✦</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    {item.links.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-warm-ink/15 bg-warm-sand/50 px-3 py-1.5 text-sm transition hover:bg-warm-sand"
                          >
                            {l.label}
                            <span className="text-warm-clay">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ------------------------------------ HOBBIES (hidden — see content.ts) */}
      {/* Flip `showBeyondWork` in lib/content.ts to true to take this live. */}
      {showBeyondWork && (
      <section id="hobbies" className="px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <SectionLabel center>Off the clock</SectionLabel>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hobbies.map((h, i) => (
              <Reveal key={h.title} delay={(i % 4) * 0.05}>
                <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-warm-ink/10 bg-warm-bg/60 transition hover:-translate-y-1 hover:border-warm-clay/40">
                  {/* Photo slot — drop a photo in via hobby.image in content.ts */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-sand">
                    {h.image ? (
                      <img
                        src={h.image}
                        alt={h.title}
                        className={`h-full w-full ${
                          h.fit === "contain" ? "object-contain" : "object-cover"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-warm-ink/45">
                        <span className="text-3xl">{h.emoji}</span>
                        <span className="text-[11px] font-medium">
                          Add a photo →
                        </span>
                      </div>
                    )}
                    {h.image && (
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-warm-bg/85 px-2 py-0.5 text-sm shadow-sm backdrop-blur">
                        {h.emoji}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-base font-semibold">
                      {h.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-warm-ink/65">
                      {h.blurb}
                    </p>
                    {h.stat && (
                      <span className="mt-3 inline-flex rounded-full border border-warm-clay/25 bg-warm-clay/10 px-3 py-1 text-xs font-semibold text-warm-clay">
                        {h.stat}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Recommendations — "want to try one yourself?" */}
          <div className="mt-16">
            <Reveal>
              <h3 className="text-center font-serif text-2xl font-semibold sm:text-3xl">
                Want to try one yourself?
              </h3>
              <p className="mx-auto mb-8 mt-2 max-w-lg text-center text-sm text-warm-ink/60">
                A few things I&apos;m into right now, in case you want in too.
              </p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {recommendations.map((r, i) => (
                <Reveal key={r.title} delay={(i % 3) * 0.05}>
                  <div className="flex h-full flex-col rounded-[1.5rem] border border-warm-ink/10 bg-warm-sand/30 p-6">
                    <div className="mb-3 flex min-h-[1.75rem] items-start justify-between gap-2">
                      <span className="text-3xl leading-none">{r.emoji}</span>
                      {r.badge && (
                        <span className="inline-flex items-center rounded-full border border-warm-clay/25 bg-warm-clay/10 px-2.5 py-1 text-[11px] font-semibold leading-none text-warm-clay">
                          {r.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-lg font-semibold">{r.title}</h4>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-warm-ink/65">
                      {r.blurb}
                    </p>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex w-fit items-center rounded-full bg-warm-clay px-4 py-2 text-sm font-semibold text-warm-bg transition hover:bg-warm-ink"
                    >
                      {r.linkLabel}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ---------------------------------------------------------- CONTACT */}
      <section id="contact" className="px-5 pb-28 pt-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-warm-ink/10 bg-gradient-to-br from-warm-sand/60 via-warm-bg to-warm-clay/15 px-6 py-16 text-center sm:px-12 sm:py-20">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-warm-clay/15 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-warm-moss/15 blur-3xl"
              />
              <h2 className="font-serif text-4xl font-semibold sm:text-5xl">
                Let&apos;s have a chat.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-warm-ink/70">
                Open to product marketing, strategy &amp; growth roles in tech
                and consumer products. Based in {profile.location}. Always up
                for a coffee or a chat.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full bg-gradient-to-br from-warm-clay to-[#dd8a54] px-6 py-3 text-sm font-semibold text-warm-bg shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-warm-clay/30"
                >
                  {profile.email}
                </a>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-warm-ink/20 px-6 py-3 text-sm font-semibold transition hover:bg-warm-ink hover:text-warm-bg"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <p className="mt-8 text-center text-sm text-warm-ink/50">
              © {profile.name} · Made with care in {profile.location}.
            </p>
          </Reveal>
        </div>
      </section>

    </div>
  );
}

function Slideshow({
  images,
  alt,
  className = "aspect-[16/10]",
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(
      () => setIdx((i) => (i + 1) % images.length),
      3500
    );
    return () => clearInterval(id);
  }, [images.length]);

  // Empty slot — styled placeholder prompting a photo.
  if (images.length === 0) {
    return (
      <div
        className={`flex ${className} w-full items-center justify-center rounded-[1.25rem] border border-dashed border-warm-ink/20 bg-warm-sand/40 text-xs font-medium text-warm-ink/45`}
      >
        Add photos →
      </div>
    );
  }

  return (
    <div
      className={`relative ${className} w-full overflow-hidden rounded-[1.25rem] bg-warm-sand`}
    >
      <AnimatePresence mode="popLayout">
        <motion.img
          key={images[idx]}
          src={images[idx]}
          alt={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      {images.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((src, i) => (
            <span
              key={src}
              className={`h-1.5 w-1.5 rounded-full transition ${
                i === idx ? "bg-warm-bg" : "bg-warm-bg/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LogoTile({ exp }: { exp: Experience }) {
  const cls =
    "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-warm-ink/10 bg-white shadow-[0_6px_20px_-12px_rgba(44,36,32,0.5)] sm:h-16 sm:w-16";
  const inner = exp.logo ? (
    <img
      src={exp.logo}
      alt={`${exp.company} logo`}
      className="h-full w-full object-contain p-2.5"
    />
  ) : (
    <span className="font-serif text-2xl font-semibold text-warm-clay">
      {exp.company.charAt(0)}
    </span>
  );

  return exp.website ? (
    <a
      href={exp.website}
      target="_blank"
      rel="noreferrer"
      aria-label={`${exp.company} website`}
      className={`${cls} transition hover:-translate-y-0.5 hover:border-warm-clay/40`}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function SectionLabel({
  children,
  center,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <h2 className="font-serif text-sm font-semibold uppercase tracking-[0.3em] text-warm-clay">
        {children}
      </h2>
    </div>
  );
}
