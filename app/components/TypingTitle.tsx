"use client";

import { useEffect, useState } from "react";

const title = "AI Automation & CRM Integration Specialist";

export default function TypingTitle() {
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let character = 0;
    let timer: ReturnType<typeof setTimeout>;

    const typeNextCharacter = () => {
      character += 1;
      setVisibleCharacters(character);
      if (character < title.length) {
        timer = setTimeout(typeNextCharacter, 55);
      }
    };

    const startTyping = () => {
      clearTimeout(timer);
      if (!reducedMotion.matches && character < title.length) {
        // Wait for the hero's entrance animation to make the heading visible.
        timer = setTimeout(typeNextCharacter, 700);
      }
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
      <span className="sr-only"> | {title}</span>
      {/* Reserve the final wrapped height so the content below never jumps. */}
      <span aria-hidden="true" className="hero-specialty-layout invisible block">{title}</span>
      <span aria-hidden="true" className="hero-specialty-typed absolute inset-0">
        {title.slice(0, visibleCharacters)}
        {visibleCharacters < title.length && <span className="hero-typing-cursor" />}
      </span>
      <noscript>
        <span aria-hidden="true" className="absolute inset-0 bg-ink">{title}</span>
      </noscript>
    </span>
  );
}
