'use client';

import { ReactNode, useEffect, useRef } from 'react';

import styles from './AboutTerminalReveal.module.css';

type AboutTerminalRevealProps = {
  children: ReactNode;
};

let hasRevealedAboutTerminal = false;

export default function AboutTerminalReveal({ children }: AboutTerminalRevealProps) {
  const rootRef = useRef<HTMLElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<(shouldScroll?: boolean) => void>(() => {});
  const hasAlreadyRevealed = hasRevealedAboutTerminal;

  useEffect(() => {
    const root = rootRef.current;
    const output = outputRef.current;

    if (!root || !output) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasRevealed = hasRevealedAboutTerminal;

    const reveal = (shouldScroll = true) => {
      if (hasRevealed) {
        root.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
        return;
      }

      hasRevealed = true;
      hasRevealedAboutTerminal = true;
      root.classList.add(styles.isVisible);
      root.classList.add(styles.isDismissed);
      document.documentElement.dataset.aboutTerminal = 'revealed';

      if (shouldScroll && !reduceMotion) {
        window.setTimeout(() => {
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };

    revealRef.current = reveal;

    if (hasRevealedAboutTerminal) {
      root.classList.add(styles.isVisible);
      root.classList.add(styles.isDismissed);
      root.classList.add(styles.isSettled);
      document.documentElement.dataset.aboutTerminal = 'revealed';
      return undefined;
    }

    if (reduceMotion || window.location.hash === '#about') {
      reveal(false);
      return undefined;
    }

    const handleHashChange = () => {
      if (window.location.hash === '#about') {
        reveal();
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.documentElement.removeAttribute('data-about-terminal');
    };
  }, []);

  const className = [
    'section',
    styles.aboutTerminal,
    styles.isEnhanced,
    hasAlreadyRevealed ? styles.isVisible : '',
    hasAlreadyRevealed ? styles.isDismissed : '',
    hasAlreadyRevealed ? styles.isSettled : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleEnterClick = () => {
    revealRef.current(true);
  };

  return (
    <section id="about" ref={rootRef} className={className}>
      <div className={styles.commandLine}>
        <span className={styles.commandText} aria-hidden="true">
          <span className={styles.prompt}>bryan@portfolio:~$</span>
          <span className={styles.command}>cat about.md</span>
          <span className={styles.cursor} />
        </span>
        <button
          type="button"
          className={styles.enterButton}
          onClick={handleEnterClick}
          aria-label="Run cat about.md and open the about section"
        >
          Enter
        </button>
      </div>
      <div ref={outputRef} className={styles.output}>
        {children}
      </div>
    </section>
  );
}
