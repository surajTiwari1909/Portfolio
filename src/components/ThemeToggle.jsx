import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FiMoon, FiSun } from 'react-icons/fi';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const [changing, setChanging] = useState(false);
  const inProgress = useRef(false);

  async function toggleTheme(event) {
    if (inProgress.current) return;
    inProgress.current = true;
    const next = theme === 'dark' ? 'light' : 'dark';
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const apply = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f7f6f0' : '#121413');
      try { localStorage.setItem('portfolio-theme', next); } catch { /* Themes also work when storage is unavailable. */ }
      setTheme(next);
    };

    setChanging(true);
    let transition;
    try {
      if (!reduceMotion && typeof document.startViewTransition === 'function') {
        transition = document.startViewTransition(() => flushSync(apply));
        await transition.ready;
        await document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
        ).finished;
        await transition.finished;
      } else {
        apply();
        if (!reduceMotion && document.documentElement.animate) {
          await document.documentElement.animate([{ opacity: .75 }, { opacity: 1 }], { duration: 250 }).finished;
        }
      }
    } catch {
      transition?.skipTransition();
      // Keep the chosen theme even if the browser interrupts the animation.
      apply();
    } finally {
      inProgress.current = false;
      setChanging(false);
    }
  }

  return (
    <button className="theme-toggle" type="button" data-theme={theme} onClick={toggleTheme} disabled={changing}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
      <FiSun className="theme-sun" aria-hidden="true" />
      <FiMoon className="theme-moon" aria-hidden="true" />
    </button>
  );
}
