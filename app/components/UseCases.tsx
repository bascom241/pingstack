"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { useCaseStories } from "../lib/use-case-data";

const robotImages = ["/images/robot-verification.png", "/images/robot-order.png", "/images/robot-reminder.png", "/images/robot-welcome.png"];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const storiesRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: storiesRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 5]);
  const updateFromScroll = useCallback(() => {
    if (!storiesRef.current) return;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const stories = Array.from(storiesRef.current.querySelectorAll<HTMLElement>("[data-usecase-story]"));
    let closest = 0, distance = Infinity;
    stories.forEach((story, index) => {
      const rect = story.getBoundingClientRect();
      if (!rect.height) return;
      const next = Math.abs(rect.top + rect.height * 0.4 - window.innerHeight * 0.5);
      if (next < distance) { distance = next; closest = index; }
      const characters = story.querySelectorAll<HTMLElement>("[data-type-character]");
      const center = rect.top + rect.height / 2;
      const travel = (window.innerHeight + rect.height) / 2;
      const progress = Math.max(0, Math.min(1, (travel - Math.abs(center - window.innerHeight / 2)) / (travel * 0.55)));
      const count = Math.ceil(progress * characters.length);
      characters.forEach((character, position) => { character.style.visibility = reducedMotion || position < count ? "visible" : "hidden"; });
    });
    if (desktop) setActive(closest);
  }, [reducedMotion]);
  useMotionValueEvent(scrollY, "change", updateFromScroll);
  useEffect(() => { updateFromScroll(); window.addEventListener("resize", updateFromScroll); return () => window.removeEventListener("resize", updateFromScroll); }, [updateFromScroll]);
  useEffect(() => { updateFromScroll(); }, [active, updateFromScroll]);
  const story = useCaseStories[active];

  return (
    <section id="use-cases" aria-labelledby="use-cases-heading" className="usecase-section bg-canvas-muted px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div data-reveal className="usecase-intro">
          <h2 id="use-cases-heading" className="text-4xl font-extrabold leading-[1.1] tracking-[-0.045em] text-foreground sm:text-5xl">Messages that <span className="usecase-heading-accent">move things forward.</span></h2>
        </div>
        <div className="usecase-layout">
          <div className="usecase-stage-column">
            <div className="usecase-stage flex items-center justify-center overflow-hidden" aria-hidden="true">
              <motion.div className="relative aspect-square w-full max-w-[540px]" style={reducedMotion ? undefined : { y: imageY, rotate: imageRotate }}>
                {robotImages.map((src, index) => (
                  <motion.div key={src} className="absolute inset-0" initial={false} animate={{ opacity: active === index ? 1 : 0, scale: active === index ? 1 : 0.96 }} transition={{ duration: reducedMotion ? 0 : 0.45 }}>
                    <Image src={src} alt="" width={1024} height={1024} className="h-auto w-full object-contain" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
            <div role="group" aria-label="Choose a messaging use case" className="usecase-mobile-nav">
              {useCaseStories.map((item, index) => <button key={item.label} type="button" aria-pressed={active === index} aria-controls={`usecase-story-${index}`} onClick={() => setActive(index)}><span>0{index + 1}</span>{item.label}</button>)}
            </div>
            <p aria-live="polite" aria-atomic="true" className="sr-only">{story.channel} example: {story.message}</p>
          </div>
          <div ref={storiesRef} className="usecase-stories">
            {useCaseStories.map((item, index) => <article id={`usecase-story-${index}`} key={item.label} data-usecase-story data-active={active === index} className="usecase-story">
              <h3 aria-label={item.title}><span aria-hidden="true">{item.title.split(" ").map((word, wordIndex) => <span className="usecase-word" key={`${word}-${wordIndex}`}>{Array.from(word + (wordIndex < item.title.split(" ").length - 1 ? " " : "")).map((character, characterIndex) => <span data-type-character key={characterIndex}>{character}</span>)}</span>)}</span></h3>
              <p className="sr-only">Example message: {item.message}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
