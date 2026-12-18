'use client';

import { ReactNode, useEffect, useRef } from 'react';

import styles from './TerminalReveal.module.css';

// !! Completely made with assistance of ChatGPT.

///////////////////////////////
//// TERMINAL REVEAL TYPES ///
///////////////////////////////

// Type TerminalRevealProps: Describes the terminal gate, reveal content, and optional document state.
export type TerminalRevealProps = {
  children: ReactNode;
  sectionId: string;
  command: ReactNode;
  title?: ReactNode;
  prompt?: ReactNode;
  enterLabel?: ReactNode;
  enterAriaLabel?: string;
  className?: string;
  revealKey?: string;
  documentDataAttribute?: string;
  documentDataValue?: string;
  updateHashOnReveal?: boolean;
};

////////////////////////////////
//// TERMINAL REVEAL MEMORY ///
////////////////////////////////

// Block revealedTerminalKeys: Remembers already opened sections during client-side navigation.
const revealedTerminalKeys = new Set<string>();

/////////////////////////////////
//// TERMINAL REVEAL COMPONENT ///
/////////////////////////////////

// Component TerminalReveal: Hides a section behind a terminal-like enter action.
export default function TerminalReveal({
  children,
  sectionId,
  command,
  title = 'terminal',
  prompt,
  enterLabel = 'Enter',
  enterAriaLabel = 'Run terminal command and reveal section',
  className,
  revealKey,
  documentDataAttribute,
  documentDataValue = 'revealed',
  updateHashOnReveal = false,
}: TerminalRevealProps) {
  const rootRef = useRef<HTMLElement>(null);
  const revealRef = useRef<(shouldScroll?: boolean) => void>(() => {});

  // Block terminalState: Determines unique reveal state and the hash that can open this section.
  const terminalKey = revealKey ?? sectionId;
  const hasAlreadyRevealed = revealedTerminalKeys.has(terminalKey);
  const sectionHash = `#${sectionId}`;

  // Block revealLifecycle: Handles reveal, hash navigation, reduced motion, and listener cleanup.
  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasRevealed = revealedTerminalKeys.has(terminalKey);

    // Method markDocumentAsRevealed: Optionally writes a document data attribute for CSS hooks.
    const markDocumentAsRevealed = () => {
      if (documentDataAttribute) {
        document.documentElement.setAttribute(
          `data-${documentDataAttribute}`,
          documentDataValue,
        );
      }
    };

    // Method updateLocationHash: Sets the URL hash when this reveal explicitly needs to.
    const updateLocationHash = () => {
      if (updateHashOnReveal && window.location.hash !== sectionHash) {
        history.pushState(null, '', sectionHash);
      }
    };

    // Method reveal: Shows output, stores state, and optionally scrolls to the section.
    const reveal = (shouldScroll = true) => {
      if (hasRevealed) {
        updateLocationHash();
        root.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
        return;
      }

      hasRevealed = true;
      revealedTerminalKeys.add(terminalKey);
      root.classList.add(styles.isVisible);
      root.classList.add(styles.isDismissed);
      markDocumentAsRevealed();

      if (shouldScroll) {
        updateLocationHash();
      }

      if (shouldScroll) {
        window.setTimeout(() => {
          root.scrollIntoView({
            behavior: reduceMotion ? 'instant' : 'smooth',
            block: 'start',
          });
        }, reduceMotion ? 0 : 80);
      }
    };

    revealRef.current = reveal;

    if (hasRevealed) {
      root.classList.add(styles.isVisible);
      root.classList.add(styles.isDismissed);
      root.classList.add(styles.isSettled);
      markDocumentAsRevealed();

      if (window.location.hash === sectionHash) {
        window.setTimeout(() => {
          root.scrollIntoView({
            behavior: reduceMotion ? 'instant' : 'smooth',
            block: 'start',
          });
        }, 0);
      }

      return undefined;
    }

    if (window.location.hash === sectionHash) {
      reveal();
      return undefined;
    }

    if (reduceMotion) {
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
    };
  }, [documentDataAttribute, documentDataValue, sectionHash, terminalKey, updateHashOnReveal]);

  // Block rootClassName: Combines global section styling with CSS module reveal states.
  const rootClassName = [
    'section',
    className,
    styles.terminalReveal,
    styles.isEnhanced,
    hasAlreadyRevealed ? styles.isVisible : '',
    hasAlreadyRevealed ? styles.isDismissed : '',
    hasAlreadyRevealed ? styles.isSettled : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Method handleEnterClick: Starts the reveal flow from the enter button.
  const handleEnterClick = () => {
    revealRef.current(true);
  };

  return (
    <section id={sectionId} ref={rootRef} className={rootClassName}>
      <div className={styles.terminalRail}>
        <div className={styles.terminalWindow}>
          <div className={styles.windowBar} aria-hidden="true">
            <span className={styles.windowTitle}>{title}</span>
          </div>
          <div className={styles.commandLine}>
            <span className={styles.commandText} aria-hidden="true">
              {prompt ? <span className={styles.prompt}>{prompt}</span> : null}
              <span className={styles.command}>{command}</span>
              <span className={styles.cursor} />
            </span>
            <button
              type="button"
              className={styles.enterButton}
              onClick={handleEnterClick}
              aria-label={enterAriaLabel}
            >
              {enterLabel}
            </button>
          </div>
        </div>
      </div>
      <div className={styles.output}>{children}</div>
    </section>
  );
}
