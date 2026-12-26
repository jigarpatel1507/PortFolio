import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Reliable scroll-spy hook that works accurately for both short and very tall
 * sections (like the 7-card Projects grid) where IntersectionObserver ratio
 * thresholds can silently miss. Also supports instant feedback on nav clicks.
 */
export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');
  const lockRef = useRef<{ id: string; until: number } | null>(null);

  const selectSection = useCallback((id: string) => {
    setActiveId(id);
    // Briefly lock active highlight while smooth scroll glides across other sections
    lockRef.current = { id, until: Date.now() + 900 };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;

      // Respect recent explicit nav click while smooth scroll is in flight
      if (lockRef.current) {
        if (Date.now() < lockRef.current.until) {
          setActiveId(lockRef.current.id);
          return;
        }
        lockRef.current = null;
      }

      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;

      // If at the very bottom of the page, highlight the last tracked section (Contact)
      if (scrollY + viewportHeight >= docHeight - 60) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) setActiveId(lastId);
        return;
      }

      // Single crisp trigger line just below the sticky header
      const triggerY = Math.min(Math.max(viewportHeight * 0.25, 130), 220);

      let current = sectionIds[0] ?? 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionIds]);

  return { activeId, selectSection };
}
