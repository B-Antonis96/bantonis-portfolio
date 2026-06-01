'use client';

import { ReactNode, useEffect, useRef } from 'react';

import styles from './TerminalReveal.module.css';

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

const revealedTerminalKeys = new Set<string>();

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
  const terminalKey = revealKey ?? sectionId;
  const hasAlreadyRevealed = revealedTerminalKeys.has(terminalKey);
  const sectionHash = `#${sectionId}`;

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasRevealed = revealedTerminalKeys.has(terminalKey);

    const markDocumentAsRevealed = () => {
      if (documentDataAttribute) {
        document.documentElement.setAttribute(
          `data-${documentDataAttribute}`,
          documentDataValue,
        );
      }
    };

    const updateLocationHash = () => {
      if (updateHashOnReveal && window.location.hash !== sectionHash) {
        history.pushState(null, '', sectionHash);
      }
    };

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

      if (shouldScroll && !reduceMotion) {
        window.setTimeout(() => {
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };

    revealRef.current = reveal;

    if (hasRevealed) {
      root.classList.add(styles.isVisible);
      root.classList.add(styles.isDismissed);
      root.classList.add(styles.isSettled);
      markDocumentAsRevealed();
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
    };
  }, [documentDataAttribute, documentDataValue, sectionHash, terminalKey, updateHashOnReveal]);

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
