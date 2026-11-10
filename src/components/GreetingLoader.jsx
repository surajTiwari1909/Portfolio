import { useEffect, useState } from 'react';
import './GreetingLoader.css';

const greetings = [
  { text: 'Hello', lang: 'en', duration: 500 },
  { text: 'Bonjour', lang: 'fr', duration: 230 },
  { text: 'Hola', lang: 'es', duration: 230 },
  { text: 'Ciao', lang: 'it', duration: 230 },
  { text: 'नमस्ते', lang: 'hi', duration: 500 },
  { text: 'Welcome', lang: 'en', duration: 400 },
];

export default function GreetingLoader({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) { onComplete(); return; }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const timers = [];
    if (leaving) {
      timers.push(window.setTimeout(onComplete, 650));
    } else {
      let elapsed = 0;
      greetings.forEach((greeting, position) => {
        if (position) timers.push(window.setTimeout(() => setIndex(position), elapsed));
        elapsed += greeting.duration;
      });
      timers.push(window.setTimeout(() => setLeaving(true), elapsed));
    }

    const onKeyDown = event => { if (event.key === 'Escape') setLeaving(true); };
    const onPreferenceChange = () => { if (preference.matches) onComplete(); };
    window.addEventListener('keydown', onKeyDown);
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      timers.forEach(window.clearTimeout);
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      preference.removeEventListener('change', onPreferenceChange);
    };
  }, [leaving, onComplete]);

  return (
    <div className={`greeting-loader${leaving ? ' is-leaving' : ''}`}>
      <span className="sr-only" role="status">Welcome. Opening Suraj’s portfolio.</span>
      <div className="greeting-loader-word" aria-hidden="true">
        <span className="greeting-loader-dot" />
        <span key={index} lang={greetings[index].lang}>{greetings[index].text}</span>
      </div>
      <button className="greeting-loader-skip" type="button" onClick={() => setLeaving(true)} disabled={leaving}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>
  );
}
