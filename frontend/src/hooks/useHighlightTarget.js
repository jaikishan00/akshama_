import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useHighlightTarget() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.highlightId;
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('highlight-ring');
      setTimeout(() => {
        el.classList.remove('highlight-ring');
      }, 2200);
    }, 80);

    return () => clearTimeout(timer);
  }, [location]);
}
