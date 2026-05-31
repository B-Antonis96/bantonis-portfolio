'use client';

import { ReactNode, useEffect, useRef } from 'react';

import { aboutTerminalContent } from '@/data/aboutTerminal';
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
  const sectionHash = `#${aboutTerminalContent.sectionId}`;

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

    if (reduceMotion || window.location.hash === sectionHash) {
      reveal(false);
      return undefined;
    }

    const handleHashChange = () => {
      if (window.location.hash === sectionHash) {
        reveal();
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.documentElement.removeAttribute('data-about-terminal');
    };
  }, [sectionHash]);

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
    <section id={aboutTerminalContent.sectionId} ref={rootRef} className={className}>
      <div className={styles.terminalRail}>
        <div className={styles.terminalWindow}>
          <div className={styles.windowBar} aria-hidden="true">
            <span className={styles.windowTitle}>{aboutTerminalContent.title}</span>
          </div>
          <div className={styles.commandLine}>
            <span className={styles.commandText} aria-hidden="true">
              <span className={styles.prompt}>{aboutTerminalContent.prompt}</span>
              <span className={styles.command}>{aboutTerminalContent.command}</span>
              <span className={styles.cursor} />
            </span>
            <button
              type="button"
              className={styles.enterButton}
              onClick={handleEnterClick}
              aria-label={aboutTerminalContent.enterAriaLabel}
            >
              {aboutTerminalContent.enterLabel}
            </button>
          </div>
        </div>
      </div>
      <div ref={outputRef} className={styles.output}>
        {children}
      </div>
    </section>
  );
}
