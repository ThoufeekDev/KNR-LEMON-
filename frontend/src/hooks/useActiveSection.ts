import { useEffect, useState } from 'react';

/**
 * Tracks which page section is currently active in the viewport
 * so the sticky navbar can smoothly animate the active underline indicator.
 */
export function useActiveSection(sectionIds: readonly string[], offset = 140): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + offset;

      // If near the very bottom, activate the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? 'contact');
        return;
      }

      let current = sectionIds[0] ?? 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
