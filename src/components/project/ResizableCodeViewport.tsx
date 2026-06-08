'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

type ResizableCodeViewportProps = {
  children: ReactNode;
  codeId: string;
};

type DragState = {
  animationFrameId: number | null;
  hasMoved: boolean;
  lastClientY: number;
  maxHeight: number;
  minHeight: number;
  startHeight: number;
  startPointerPageY: number;
};

const MIN_CODE_VIEWPORT_HEIGHT = 352;
const MAX_CODE_VIEWPORT_HEIGHT = 1152;
const AUTO_SCROLL_EDGE_SIZE = 96;
const MAX_AUTO_SCROLL_SPEED = 26;
const RESIZE_STEP = 32;

function clampHeight(value: number, minHeight: number, maxHeight: number) {
  return Math.min(Math.max(value, minHeight), maxHeight);
}

function getHeightBounds() {
  return {
    minHeight: MIN_CODE_VIEWPORT_HEIGHT,
    maxHeight: MAX_CODE_VIEWPORT_HEIGHT,
  };
}

function getPointerPageY(clientY: number) {
  return clientY + window.scrollY;
}

function getAutoScrollDelta(clientY: number) {
  const distanceFromTop = clientY;
  const distanceFromBottom = window.innerHeight - clientY;

  if (distanceFromTop < AUTO_SCROLL_EDGE_SIZE) {
    const strength = (AUTO_SCROLL_EDGE_SIZE - distanceFromTop) / AUTO_SCROLL_EDGE_SIZE;
    return -Math.ceil(strength * MAX_AUTO_SCROLL_SPEED);
  }

  if (distanceFromBottom < AUTO_SCROLL_EDGE_SIZE) {
    const strength = (AUTO_SCROLL_EDGE_SIZE - distanceFromBottom) / AUTO_SCROLL_EDGE_SIZE;
    return Math.ceil(strength * MAX_AUTO_SCROLL_SPEED);
  }

  return 0;
}

export default function ResizableCodeViewport({ children, codeId }: ResizableCodeViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<DragState | null>(null);
  const heightRef = useRef<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [isResizing, setIsResizing] = useState(false);

  const updateHeight = (nextHeight: number, minHeight: number, maxHeight: number) => {
    const clampedHeight = clampHeight(nextHeight, minHeight, maxHeight);

    heightRef.current = clampedHeight;
    setHeight(clampedHeight);

    return clampedHeight;
  };

  const getCurrentHeight = () => (
    heightRef.current ?? viewportRef.current?.getBoundingClientRect().height ?? MIN_CODE_VIEWPORT_HEIGHT
  );

  const updateHeightFromClientY = (clientY: number) => {
    const dragState = dragStateRef.current;

    if (!dragState) {
      return;
    }

    const deltaY = getPointerPageY(clientY) - dragState.startPointerPageY;
    updateHeight(
      dragState.startHeight + deltaY,
      dragState.minHeight,
      dragState.maxHeight,
    );
  };

  const keepResizingNearViewportEdge = () => {
    const dragState = dragStateRef.current;

    if (!dragState) {
      return;
    }

    let scrollDelta = dragState.hasMoved ? getAutoScrollDelta(dragState.lastClientY) : 0;

    if (scrollDelta > 0) {
      const remainingHeight = dragState.maxHeight - getCurrentHeight();
      scrollDelta = remainingHeight <= 0 ? 0 : Math.min(scrollDelta, remainingHeight);
    }

    if (scrollDelta < 0) {
      const remainingHeight = getCurrentHeight() - dragState.minHeight;
      scrollDelta = remainingHeight <= 0 ? 0 : Math.max(scrollDelta, -remainingHeight);
    }

    if (scrollDelta !== 0) {
      const previousScrollY = window.scrollY;

      window.scrollBy({
        top: scrollDelta,
        behavior: 'auto',
      });

      const actualScrollDelta = window.scrollY - previousScrollY;

      if (actualScrollDelta === 0) {
        const nextHeight = updateHeight(
          getCurrentHeight() + scrollDelta,
          dragState.minHeight,
          dragState.maxHeight,
        );

        dragState.startHeight = nextHeight;
        dragState.startPointerPageY = getPointerPageY(dragState.lastClientY);
      } else {
        updateHeightFromClientY(dragState.lastClientY);
      }
    }

    dragState.animationFrameId = window.requestAnimationFrame(keepResizingNearViewportEdge);
  };

  const stopAutoScroll = () => {
    const dragState = dragStateRef.current;

    if (dragState && dragState.animationFrameId !== null) {
      window.cancelAnimationFrame(dragState.animationFrameId);
      dragState.animationFrameId = null;
    }
  };

  useEffect(() => () => {
    const dragState = dragStateRef.current;

    if (dragState && dragState.animationFrameId !== null) {
      window.cancelAnimationFrame(dragState.animationFrameId);
    }
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    const { minHeight, maxHeight } = getHeightBounds();
    const startHeight = getCurrentHeight();

    event.preventDefault();

    dragStateRef.current = {
      animationFrameId: null,
      hasMoved: false,
      lastClientY: event.clientY,
      minHeight,
      maxHeight,
      startHeight,
      startPointerPageY: getPointerPageY(event.clientY),
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
    keepResizingNearViewportEdge();
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const dragState = dragStateRef.current;

    if (!dragState) {
      return;
    }

    if (Math.abs(getPointerPageY(event.clientY) - dragState.startPointerPageY) > 2) {
      dragState.hasMoved = true;
    }

    dragState.lastClientY = event.clientY;
    updateHeightFromClientY(event.clientY);
  };

  const stopResizing = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    stopAutoScroll();
    dragStateRef.current = null;
    setIsResizing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { minHeight, maxHeight } = getHeightBounds();
    const currentHeight = getCurrentHeight();

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      updateHeight(currentHeight - RESIZE_STEP, minHeight, maxHeight);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      updateHeight(currentHeight + RESIZE_STEP, minHeight, maxHeight);
    }

    if (event.key === 'Home') {
      event.preventDefault();
      setHeight(minHeight);
    }

    if (event.key === 'End') {
      event.preventDefault();
      setHeight(maxHeight);
    }
  };

  const viewportStyle = height === null
    ? undefined
    : ({ height: `${height}px` } satisfies CSSProperties);

  return (
    <div
      ref={viewportRef}
      className={`code-example-viewport${isResizing ? ' is-resizing' : ''}`}
      style={viewportStyle}
    >
      <div className="code-example-scroll" tabIndex={0}>
        {children}
      </div>
      <button
        type="button"
        className="code-example-resize-handle"
        aria-label="Resize code example"
        aria-controls={codeId}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopResizing}
        onPointerCancel={stopResizing}
      />
    </div>
  );
}
