import { useEffect, useState } from 'react';
import UiIcon from './UiIcon.jsx';

// Appears two screens down, or near the end of a short page, so it stays clear of the height slider on phones.
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const screen = window.innerHeight;
      const nearEnd = y + screen * 2 > document.documentElement.scrollHeight;
      setShow(y > screen * 2 || (y > screen / 2 && nearEnd));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({ top: 0 });
    // Keyboard users carry on from the top of the page, not from the bottom.
    document.querySelector('header a')?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={show ? 'to-top is-on' : 'to-top'} onClick={goTop} aria-label="Go to top" title="Go to top">
      <UiIcon name="arrowUp" size={22} strokeWidth={2.2} />
    </button>
  );
}
