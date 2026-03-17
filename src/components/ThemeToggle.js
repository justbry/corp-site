import { useEffect, useState } from 'react';

function SunIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

// Mirror docs fd-accent / fd-muted-foreground exactly:
// light: accent=#F2F5F7 (rh-neutral-200), accent-fg=#161A1D (rh-neutral-900), muted=#2B333B (rh-neutral-800)
// dark:  accent=#2B333B (rh-neutral-800), accent-fg=#FCFCFD (rh-neutral-100), muted=#A3B4C3 (rh-neutral-400)
const STYLES = {
  light: {
    active:   { backgroundColor: '#F2F5F7', color: '#161A1D' },
    inactive: { color: '#2B333B' },
    border:   { borderColor: '#CFD9E3' },
  },
  dark: {
    active:   { backgroundColor: '#2B333B', color: '#FCFCFD' },
    inactive: { color: '#A3B4C3' },
    border:   { borderColor: '#576775' },
  },
};

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  const t = isDark ? STYLES.dark : STYLES.light;

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="ml-4 inline-flex items-center rounded-full border p-1 transition-colors"
      style={t.border}
    >
      <span
        className="inline-flex items-center justify-center w-[26px] h-[26px] rounded-full p-1.5 transition-colors"
        style={!isDark ? t.active : t.inactive}
      >
        <SunIcon />
      </span>
      <span
        className="inline-flex items-center justify-center w-[26px] h-[26px] rounded-full p-1.5 transition-colors"
        style={isDark ? t.active : t.inactive}
      >
        <MoonIcon />
      </span>
    </button>
  );
}
