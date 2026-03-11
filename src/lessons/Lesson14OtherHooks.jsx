import { useState, useId, useLayoutEffect, useEffect, useRef, useDebugValue, useSyncExternalStore, useActionState } from 'react';

function Lesson14OtherHooks() {
  return (
    <div className="lesson">
      <h2>🧰 Lesson 14: Other Built-in Hooks</h2>
      <p className="lesson-intro">
        React provides several additional hooks for specialized use cases: generating unique IDs,
        measuring layout, subscribing to external stores, managing action state, and debugging
        custom hooks.
      </p>

      <div className="concept">
        <h3>useId — Generate Unique IDs</h3>
        <p>
          <code>useId</code> generates a unique string ID that is stable across server and client renders.
          It's designed for accessibility attributes like <code>htmlFor</code> and <code>aria-describedby</code>.
        </p>

        <div className="code-block">
          <code>{`import { useId } from 'react';

function FormField({ label }) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}

// Each instance gets a unique ID:
// <FormField label="Name" />   → id = ":r1:"
// <FormField label="Email" />  → id = ":r2:"`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Don't use useId for list keys</strong>
            <span>Keys should come from your data. <code>useId</code> is for linking labels, descriptions, and ARIA attributes.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>useId Demo</h4>
          <UseIdDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useLayoutEffect — Synchronous Layout Measurement</h3>
        <p>
          <code>useLayoutEffect</code> fires synchronously <em>after</em> DOM mutations but <em>before</em> the
          browser paints. Use it when you need to measure or mutate the DOM before the user sees the result.
        </p>

        <div className="code-block">
          <code>{`import { useLayoutEffect, useRef, useState } from 'react';

function Tooltip({ children, text }) {
  const ref = useRef(null);
  const [rect, setRect] = useState(null);

  useLayoutEffect(() => {
    // Measure BEFORE the browser paints
    const r = ref.current.getBoundingClientRect();
    setRect(r);
  }, []);

  return (
    <span ref={ref}>
      {children}
      {rect && (
        <div style={{ top: rect.bottom, left: rect.left }}>
          {text}
        </div>
      )}
    </span>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>useLayoutEffect vs useEffect</strong>
            <span><code>useEffect</code> fires after paint (non-blocking). <code>useLayoutEffect</code> fires before paint (blocking). Only use <code>useLayoutEffect</code> when you need to prevent visual flicker from DOM measurements.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Layout Measurement Demo</h4>
          <LayoutEffectDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useSyncExternalStore — Subscribe to External Data</h3>
        <p>
          <code>useSyncExternalStore</code> lets you subscribe to an external store (anything
          outside React's state management). It's primarily used by library authors but useful
          for subscribing to browser APIs.
        </p>

        <div className="code-block">
          <code>{`import { useSyncExternalStore } from 'react';

function useOnlineStatus() {
  return useSyncExternalStore(
    // subscribe: called with a callback that React calls on change
    (callback) => {
      window.addEventListener('online', callback);
      window.addEventListener('offline', callback);
      return () => {
        window.removeEventListener('online', callback);
        window.removeEventListener('offline', callback);
      };
    },
    // getSnapshot: returns the current value
    () => navigator.onLine
  );
}

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <p>{isOnline ? '✅ Online' : '❌ Offline'}</p>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>External Store Demo</h4>
          <SyncExternalStoreDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useActionState — Manage Action State</h3>
        <p>
          <code>useActionState</code> lets you manage state based on the result of a form action.
          It tracks the pending state, the result of the last action, and provides an action function
          to pass to your form.
        </p>

        <div className="code-block">
          <code>{`import { useActionState } from 'react';

async function submitForm(previousState, formData) {
  const name = formData.get('name');
  if (!name) {
    return { error: 'Name is required' };
  }
  // Simulate server call
  await new Promise(r => setTimeout(r, 1000));
  return { success: true, message: \`Hello, \${name}!\` };
}

function MyForm() {
  const [state, formAction, isPending] = useActionState(submitForm, null);

  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>
      {state?.error && <p>{state.error}</p>}
      {state?.success && <p>{state.message}</p>}
    </form>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>useActionState Demo</h4>
          <ActionStateDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useDebugValue — Label Custom Hooks in DevTools</h3>
        <p>
          <code>useDebugValue</code> adds a label to your custom hook in React DevTools. It's
          purely a development aid — it has no effect on behavior or rendering.
        </p>

        <div className="code-block">
          <code>{`import { useDebugValue, useState } from 'react';

function useFormattedDate(date) {
  const formatted = new Intl.DateTimeFormat('en-US').format(date);

  // Shows "FormattedDate: 3/11/2026" in DevTools
  useDebugValue(formatted, v => \`FormattedDate: \${v}\`);

  return formatted;
}

function useAuth() {
  const [user, setUser] = useState(null);

  // Shows "Auth: Logged in as Alice" or "Auth: Not logged in"
  useDebugValue(user ? \`Logged in as \${user.name}\` : 'Not logged in');

  return { user, setUser };
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Only use in custom hooks</strong>
            <span><code>useDebugValue</code> is meant for custom hooks you share with other developers. For simple hooks, the value shown by DevTools is usually sufficient.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>useDebugValue Demo</h4>
          <DebugValueDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useInsertionEffect (Library Authors Only)</h3>
        <p>
          <code>useInsertionEffect</code> fires before any DOM mutations. It's designed exclusively
          for CSS-in-JS libraries to inject <code>&lt;style&gt;</code> tags at the right time.
        </p>

        <div className="code-block">
          <code>{`import { useInsertionEffect } from 'react';

// CSS-in-JS library internals:
function useCSS(rule) {
  useInsertionEffect(() => {
    const style = document.createElement('style');
    style.textContent = rule;
    document.head.appendChild(style);
    return () => style.remove();
  });
}

// You almost certainly don't need this hook!
// Use useEffect or useLayoutEffect instead.`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Don't use useInsertionEffect in application code</strong>
            <span>It's an escape hatch for CSS-in-JS libraries like styled-components or Emotion. If you're not writing a styling library, you don't need it.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useId</code> — unique IDs for accessibility attributes, stable across SSR</li>
          <li><code>useLayoutEffect</code> — fires before paint for DOM measurement; use sparingly</li>
          <li><code>useSyncExternalStore</code> — subscribes to non-React data sources (browser APIs, stores)</li>
          <li><code>useActionState</code> — manages form action state with pending tracking</li>
          <li><code>useDebugValue</code> — labels custom hooks in React DevTools</li>
          <li><code>useInsertionEffect</code> — for CSS-in-JS libraries only</li>
          <li>Most apps will rarely need these — they solve specific problems</li>
        </ul>
      </div>
    </div>
  );
}

function FormField({ label, type = 'text' }) {
  const id = useId();
  const helpId = id + '-help';

  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <label
        htmlFor={id}
        style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="demo-input"
        aria-describedby={helpId}
        style={{ width: '100%' }}
      />
      <small id={helpId} style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
        ID: <code>{id}</code>
      </small>
    </div>
  );
}

function UseIdDemo() {
  return (
    <div className="card">
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
        Each FormField generates its own unique ID via <code>useId</code>:
      </p>
      <FormField label="Full Name" />
      <FormField label="Email Address" type="email" />
      <FormField label="Password" type="password" />
      <div className="demo-output" style={{ marginTop: '0.5rem' }}>
        Each <code>&lt;label htmlFor&gt;</code> correctly points to its <code>&lt;input id&gt;</code>.
        Click a label to see it focus the right input!
      </div>
    </div>
  );
}

function LayoutEffectDemo() {
  const [show, setShow] = useState(false);
  const [dimensions, setDimensions] = useState(null);
  const boxRef = useRef(null);

  useLayoutEffect(() => {
    if (show && boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      setDimensions({
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        left: Math.round(rect.left),
      });
    }
  }, [show]);

  return (
    <div className="card">
      <button className="demo-button" onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'} Box
      </button>
      {show && (
        <div
          ref={boxRef}
          style={{
            marginTop: '1rem',
            padding: '2rem',
            background: 'linear-gradient(135deg, var(--primary), #e94560)',
            borderRadius: '12px',
            color: 'white',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Measured with useLayoutEffect!
        </div>
      )}
      {dimensions && show && (
        <div style={{
          marginTop: '1rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '0.5rem',
        }}>
          {Object.entries(dimensions).map(([key, val]) => (
            <div key={key} style={{
              padding: '0.5rem',
              background: 'var(--surface-light)',
              borderRadius: '6px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{key}</div>
              <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{val}px</div>
            </div>
          ))}
        </div>
      )}
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
        Dimensions are measured <em>before</em> the browser paints — no visual flicker!
      </p>
    </div>
  );
}

let storeListeners = [];
let storeValue = { count: 0 };

const externalStore = {
  getSnapshot: () => storeValue,
  subscribe: (listener) => {
    storeListeners.push(listener);
    return () => {
      storeListeners = storeListeners.filter(l => l !== listener);
    };
  },
  increment: () => {
    storeValue = { count: storeValue.count + 1 };
    storeListeners.forEach(l => l());
  },
  decrement: () => {
    storeValue = { count: storeValue.count - 1 };
    storeListeners.forEach(l => l());
  },
  reset: () => {
    storeValue = { count: 0 };
    storeListeners.forEach(l => l());
  },
};

function SyncExternalStoreDemo() {
  const snapshot = useSyncExternalStore(
    externalStore.subscribe,
    externalStore.getSnapshot
  );

  const isOnline = useSyncExternalStore(
    (cb) => {
      window.addEventListener('online', cb);
      window.addEventListener('offline', cb);
      return () => {
        window.removeEventListener('online', cb);
        window.removeEventListener('offline', cb);
      };
    },
    () => navigator.onLine
  );

  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem',
          background: 'var(--surface-light)',
          borderRadius: '6px',
          marginBottom: '0.5rem',
        }}>
          <span style={{ color: isOnline ? 'var(--success)' : 'var(--error)' }}>
            {isOnline ? '🟢' : '🔴'}
          </span>
          <span>Network: {isOnline ? 'Online' : 'Offline'}</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Uses <code>useSyncExternalStore</code> to subscribe to <code>navigator.onLine</code>
        </p>
      </div>

      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '1rem',
      }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>External Store Count</div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          {snapshot.count}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button className="demo-button" onClick={externalStore.decrement}>−</button>
        <button className="demo-button" onClick={externalStore.increment}>+</button>
        <button className="demo-button secondary" onClick={externalStore.reset}>Reset</button>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem', textAlign: 'center' }}>
        This store lives completely outside React — <code>useSyncExternalStore</code> keeps the component in sync.
      </p>
    </div>
  );
}

async function fakeSubmit(previousState, formData) {
  const name = formData.get('name');
  const email = formData.get('email');

  await new Promise(r => setTimeout(r, 1500));

  if (!name || !email) {
    return { success: false, error: 'Both name and email are required.' };
  }
  if (!email.includes('@')) {
    return { success: false, error: 'Please enter a valid email address.' };
  }
  return { success: true, message: `Welcome, ${name}! We'll contact you at ${email}.` };
}

function ActionStateDemo() {
  const [state, formAction, isPending] = useActionState(fakeSubmit, null);

  return (
    <div className="card">
      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Name
          </label>
          <input name="name" className="demo-input" style={{ width: '100%' }} placeholder="Your name" />
        </div>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Email
          </label>
          <input name="email" className="demo-input" style={{ width: '100%' }} placeholder="your@email.com" />
        </div>
        <button className="demo-button" disabled={isPending} type="submit">
          {isPending ? '⏳ Submitting...' : 'Submit'}
        </button>
      </form>

      {state?.error && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          background: 'rgba(233, 69, 96, 0.15)',
          border: '1px solid var(--error)',
          borderRadius: '8px',
          color: 'var(--error)',
        }}>
          ❌ {state.error}
        </div>
      )}
      {state?.success && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          background: 'rgba(46, 213, 115, 0.15)',
          border: '1px solid var(--success)',
          borderRadius: '8px',
          color: 'var(--success)',
        }}>
          ✅ {state.message}
        </div>
      )}
    </div>
  );
}

function useFormattedDate(date) {
  const formatted = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'full',
    timeStyle: 'medium',
  }).format(date);

  useDebugValue(formatted);
  return formatted;
}

function DebugValueDemo() {
  const [now, setNow] = useState(new Date());
  const formatted = useFormattedDate(now);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card">
      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        textAlign: 'center',
        fontFamily: '"Fira Code", monospace',
        fontSize: '1.1rem',
      }}>
        {formatted}
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
        The <code>useFormattedDate</code> custom hook uses <code>useDebugValue</code> so the
        formatted string shows up in React DevTools next to the hook name.
      </p>
      <div className="demo-output" style={{ marginTop: '0.5rem' }}>
        Open React DevTools → select this component → look for <strong>FormattedDate</strong> next to the hook.
      </div>
    </div>
  );
}

export default Lesson14OtherHooks;
