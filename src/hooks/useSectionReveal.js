import { useEffect, useRef, useState } from 'react';

export function useSectionReveal(threshold = 0.06) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReduced ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setVisible(true);
      return undefined;
    }

    const checkPosition = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };

    // Immediately show if already visible or scrolled past on mount.
    if (checkPosition()) {
      return undefined;
    }

    let cleanup = () => {};

    const reveal = () => {
      setVisible(true);
      cleanup();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting || entries[0]?.boundingClientRect.top < window.innerHeight) {
          reveal();
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    const onScroll = () => {
      if (checkPosition()) {
        cleanup();
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll);

    cleanup = () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };

    return cleanup;
  }, [threshold]);

  return [ref, visible];
}
