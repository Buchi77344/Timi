"use client";

import { useEffect, useState } from "react";

const titles = [
  "Full-Stack Developer",
  "AI Automation Specialist",
  "CRM Development & Integration",
];

export default function TypingTitle() {
  const [activeTitleIndex, setActiveTitleIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let titleIndex = 0;
    let character = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const typeNextCharacter = () => {
      const title = titles[titleIndex];

      if (deleting) {
        character = Math.max(0, character - 1);
        setVisibleCharacters(character);

        if (character === 0) {
          deleting = false;
          titleIndex = (titleIndex + 1) % titles.length;
          setActiveTitleIndex(titleIndex);
          timer = setTimeout(typeNextCharacter, 300);
        } else {
          timer = setTimeout(typeNextCharacter, 28);
        }
        return;
      }

      character = Math.min(title.length, character + 1);
      setVisibleCharacters(character);

      if (character === title.length) {
        deleting = true;
        timer = setTimeout(typeNextCharacter, 1400);
      } else {
        timer = setTimeout(typeNextCharacter, 55);
      }
    };

    const startTyping = () => {
      clearTimeout(timer);
      titleIndex = 0;
      character = 0;
      deleting = false;
      setActiveTitleIndex(0);

      if (reducedMotion.matches) {
        setVisibleCharacters(titles[0].length);
        return;
      }

      setVisibleCharacters(0);
      // Wait for the hero's entrance animation to make the heading visible.
      timer = setTimeout(typeNextCharacter, 700);
    };

    startTyping();
    reducedMotion.addEventListener("change", startTyping);
    return () => {
      clearTimeout(timer);
      reducedMotion.removeEventListener("change", startTyping);
    };
  }, []);

  return (
    <span className="hero-specialty relative mt-3 block text-2xl leading-tight text-blueprint-light md:text-3xl">
      <span className="sr-only"> | Full-Stack Developer, AI Automation Specialist, and CRM Development &amp; Integration.</span>
      {/* Reserve the final wrapped height so the content below never jumps. */}
      <span aria-hidden="true" className="hero-specialty-layout invisible block">CRM Development &amp; Integration</span>
      <span aria-hidden="true" className="hero-specialty-typed absolute inset-0">
        {titles[activeTitleIndex].slice(0, visibleCharacters)}
        {visibleCharacters < titles[activeTitleIndex].length && <span className="hero-typing-cursor" />}
      </span>
      <noscript>
        <span aria-hidden="true" className="absolute inset-0 bg-ink">CRM Development &amp; Integration</span>
      </noscript>
    </span>
  );
}
