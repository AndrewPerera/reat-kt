import { useState, useEffect, useRef, useCallback, useSyncExternalStore, useDebugValue } from 'react';

function Lesson15CustomHooks() {
  return (
    <div className="lesson">
      <h2>🎣 Lesson 15: Custom Hooks</h2>
      <p className="lesson-intro">
        Custom hooks let you extract and reuse stateful logic between components. A custom hook is
        simply a JavaScript function whose name starts with <code>use</code> and that calls other hooks.
      </p>

      <div className="concept">
        <h3>Why Custom Hooks?</h3>
        <p>
          When you notice duplicated hook logic across components, extract it into a custom hook.
          This keeps components focused on rendering while the hook encapsulates the behavior.
        </p>

        <div className="code-block">
          <code>{`// Before: duplicated logic in multiple components
function ComponentA() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return <p>Width: {width}</p>;
}

// After: extracted into a custom hook
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}

function ComponentA() {
  const width = useWindowWidth();
  return <p>Width: {width}</p>;
}

function ComponentB() {
  const width = useWindowWidth();  // reuse!
  return <div style={{ width }}>...</div>;
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Custom hooks share logic, not state</strong>
            <span>Each component that calls a custom hook gets its own independent copy of the state. The hook extracts the <em>logic</em>, not the data.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>useLocalStorage — Persistent State</h3>
        <p>
          A common custom hook that syncs state with <code>localStorage</code>, so values persist
          across page refreshes.
        </p>

        <div className="code-block">
          <code>{`function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Usage:
function Settings() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [fontSize, setFontSize] = useLocalStorage('fontSize', 16);
  // Values persist across page reloads!
}`}</code>
        </div>

        <div className="demo-section">
          <h4>useLocalStorage Demo</h4>
          <LocalStorageHookDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useDebounce — Debounced Values</h3>
        <p>
          Delays updating a value until the user stops changing it. Perfect for search inputs
          that trigger API calls.
        </p>

        <div className="code-block">
          <code>{`function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Usage:
function Search() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) fetchResults(debouncedQuery);
  }, [debouncedQuery]);
}`}</code>
        </div>

        <div className="demo-section">
          <h4>useDebounce Demo</h4>
          <DebounceDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useToggle — Boolean State Shortcut</h3>
        <p>
          A simple hook that makes toggling boolean state more ergonomic.
        </p>

        <div className="code-block">
          <code>{`function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);

  return [value, toggle, { setTrue, setFalse }];
}

// Usage:
const [isOpen, toggleOpen] = useToggle(false);
const [isDark, toggleDark, { setTrue: enableDark }] = useToggle(true);`}</code>
        </div>

        <div className="demo-section">
          <h4>useToggle Demo</h4>
          <ToggleHookDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useFetch — Data Fetching</h3>
        <p>
          Encapsulates the loading/error/data pattern that appears in almost every component
          that fetches data.
        </p>

        <div className="code-block">
          <code>{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (!cancelled) {
          setData(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}`}</code>
        </div>

        <div className="demo-section">
          <h4>useFetch Demo</h4>
          <FetchHookDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useMediaQuery — Responsive Hooks</h3>
        <p>
          Subscribe to CSS media query matches to implement responsive behavior in JavaScript.
        </p>

        <div className="code-block">
          <code>{`function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches
  );
}

// Usage:
function Layout() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  // ...
}`}</code>
        </div>

        <div className="demo-section">
          <h4>useMediaQuery Demo</h4>
          <MediaQueryDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Rules for Custom Hooks</h3>
        <ul className="styled-list">
          <li>Name must start with <code>use</code> — this tells React to enforce the Rules of Hooks</li>
          <li>Can call other hooks (useState, useEffect, other custom hooks, etc.)</li>
          <li>Each call site gets its own independent state</li>
          <li>Return whatever is useful: a value, an array <code>[value, setter]</code>, or an object</li>
          <li>Keep hooks focused on a single concern — compose multiple small hooks over one giant one</li>
        </ul>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Custom hooks extract reusable stateful logic from components</li>
          <li>They're just functions that call other hooks — nothing magical</li>
          <li>Each component using a custom hook gets its own state</li>
          <li>Common patterns: <code>useLocalStorage</code>, <code>useDebounce</code>, <code>useFetch</code>, <code>useMediaQuery</code></li>
          <li>Follow naming convention: <code>use</code> + descriptive name</li>
          <li>Think of them as React's answer to mixins and higher-order components</li>
        </ul>
      </div>
    </div>
  );
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function LocalStorageHookDemo() {
  const [name, setName] = useLocalStorage('demo-custom-name', '');
  const [color, setColor] = useLocalStorage('demo-custom-color', '#6c5ce7');
  const [count, setCount] = useLocalStorage('demo-custom-count', 0);

  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Name (persisted):
          </label>
          <input
            className="demo-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type your name..."
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Favorite color (persisted):
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              value={color}
              onChange={e => setColor(e.target.value)}
              style={{ width: '40px', height: '36px', cursor: 'pointer', border: 'none' }}
            />
            <code>{color}</code>
          </div>
        </div>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Counter (persisted):
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button className="demo-button" onClick={() => setCount(c => c - 1)}>−</button>
            <span style={{ fontWeight: 'bold', minWidth: '40px', textAlign: 'center' }}>{count}</span>
            <button className="demo-button" onClick={() => setCount(c => c + 1)}>+</button>
          </div>
        </div>
      </div>
      <div style={{
        padding: '1rem',
        background: color,
        borderRadius: '8px',
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold',
        textShadow: '0 1px 3px rgba(0,0,0,0.4)',
      }}>
        {name || 'Your Name'} — Count: {count}
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
        Refresh the page — all values persist via <code>useLocalStorage</code>!
      </p>
    </div>
  );
}

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  useDebugValue(`"${debouncedValue}" (delay: ${delay}ms)`);
  return debouncedValue;
}

function DebounceDemo() {
  const [text, setText] = useState('');
  const debouncedText = useDebounce(text, 500);
  const [searches, setSearches] = useState([]);

  useEffect(() => {
    if (debouncedText) {
      setSearches(prev => [...prev.slice(-4), `Searched: "${debouncedText}"`]);
    }
  }, [debouncedText]);

  return (
    <div className="card">
      <input
        className="demo-input"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type quickly — search fires after 500ms pause..."
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1rem',
      }}>
        <div style={{ padding: '0.75rem', background: 'var(--surface-light)', borderRadius: '6px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Current</div>
          <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>"{text}"</div>
        </div>
        <div style={{ padding: '0.75rem', background: 'var(--surface-light)', borderRadius: '6px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Debounced (500ms)</div>
          <div style={{ fontWeight: 'bold', color: 'var(--success)' }}>"{debouncedText}"</div>
        </div>
      </div>
      {searches.length > 0 && (
        <div className="demo-output">
          <strong>API Calls (only on debounced value):</strong>
          {searches.map((s, i) => <div key={i}>• {s}</div>)}
        </div>
      )}
    </div>
  );
}

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  return [value, toggle, { setTrue, setFalse, setValue }];
}

function ToggleHookDemo() {
  const [darkMode, toggleDark] = useToggle(true);
  const [showPanel, togglePanel, { setFalse: hidePanel }] = useToggle(false);
  const [muted, toggleMuted] = useToggle(false);

  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Dark Mode</span>
          <button
            className="demo-button"
            onClick={toggleDark}
            style={{
              background: darkMode ? 'var(--primary)' : 'var(--surface-light)',
              minWidth: '60px',
            }}
          >
            {darkMode ? '🌙 On' : '☀️ Off'}
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Sound</span>
          <button
            className="demo-button"
            onClick={toggleMuted}
            style={{
              background: muted ? 'var(--error)' : 'var(--success)',
              minWidth: '60px',
            }}
          >
            {muted ? '🔇 Off' : '🔊 On'}
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Info Panel</span>
          <button className="demo-button secondary" onClick={togglePanel} style={{ minWidth: '60px' }}>
            {showPanel ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>
      {showPanel && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'var(--surface-light)',
          borderRadius: '8px',
          position: 'relative',
        }}>
          <button
            onClick={hidePanel}
            style={{
              position: 'absolute', top: '0.5rem', right: '0.5rem',
              background: 'none', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', fontSize: '1.2rem',
            }}
          >
            ✕
          </button>
          <p>This panel uses <code>useToggle</code> with the <code>setFalse</code> helper for the close button.</p>
        </div>
      )}
    </div>
  );
}

function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    const mockData = {
      '/api/users': [
        { id: 1, name: 'Alice', role: 'Developer' },
        { id: 2, name: 'Bob', role: 'Designer' },
        { id: 3, name: 'Carol', role: 'Manager' },
      ],
      '/api/posts': [
        { id: 1, title: 'Getting Started with React', likes: 42 },
        { id: 2, title: 'Custom Hooks Deep Dive', likes: 38 },
        { id: 3, title: 'Performance Tips', likes: 25 },
      ],
      '/api/products': [
        { id: 1, name: 'Widget', price: 9.99 },
        { id: 2, name: 'Gadget', price: 24.99 },
        { id: 3, name: 'Doohickey', price: 14.99 },
      ],
    };

    setTimeout(() => {
      if (!cancelled) {
        const data = mockData[url];
        if (data) {
          setState({ data, loading: false, error: null });
        } else {
          setState({ data: null, loading: false, error: `Not found: ${url}` });
        }
      }
    }, 800);

    return () => { cancelled = true; };
  }, [url]);

  return state;
}

function FetchHookDemo() {
  const [endpoint, setEndpoint] = useState('/api/users');
  const { data, loading, error } = useFetch(endpoint);

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {['/api/users', '/api/posts', '/api/products'].map(ep => (
          <button
            key={ep}
            className={`demo-button ${endpoint === ep ? '' : 'secondary'}`}
            onClick={() => setEndpoint(ep)}
          >
            {ep.split('/').pop()}
          </button>
        ))}
      </div>
      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        minHeight: '100px',
      }}>
        {loading && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            🔄 Loading {endpoint}...
          </div>
        )}
        {error && <div style={{ color: 'var(--error)' }}>❌ {error}</div>}
        {data && (
          <div>
            <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--primary)' }}>
              {endpoint} ({data.length} items)
            </div>
            {data.map(item => (
              <div key={item.id} style={{
                padding: '0.35rem 0.5rem',
                borderBottom: '1px solid var(--border)',
                fontSize: '0.85rem',
              }}>
                {Object.entries(item)
                  .filter(([k]) => k !== 'id')
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' | ')}
              </div>
            ))}
          </div>
        )}
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
        Same <code>useFetch</code> hook — switch endpoints to see it refetch.
      </p>
    </div>
  );
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches
  );
}

function MediaQueryDemo() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const queries = [
    { label: 'Mobile (≤768px)', match: isMobile },
    { label: 'Tablet (769–1024px)', match: isTablet },
    { label: 'Desktop (≥1025px)', match: isDesktop },
    { label: 'Prefers Dark Mode', match: prefersDark },
    { label: 'Prefers Reduced Motion', match: prefersReducedMotion },
  ];

  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {queries.map(q => (
          <div key={q.label} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.5rem 0.75rem',
            background: 'var(--surface-light)',
            borderRadius: '6px',
            borderLeft: `3px solid ${q.match ? 'var(--success)' : 'var(--error)'}`,
          }}>
            <span style={{ fontSize: '0.9rem' }}>{q.label}</span>
            <span style={{
              color: q.match ? 'var(--success)' : 'var(--error)',
              fontWeight: 'bold',
              fontSize: '0.85rem',
            }}>
              {q.match ? '✓ true' : '✗ false'}
            </span>
          </div>
        ))}
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.75rem' }}>
        Try resizing your browser window — values update in real-time via <code>useMediaQuery</code>!
      </p>
    </div>
  );
}

export default Lesson15CustomHooks;
