import { useState, useTransition, useDeferredValue, useMemo } from 'react';

function Lesson13Concurrent() {
  return (
    <div className="lesson">
      <h2>⏳ Lesson 13: useTransition &amp; useDeferredValue</h2>
      <p className="lesson-intro">
        These hooks let you keep the UI responsive by marking certain state updates as
        non-urgent. React can interrupt low-priority renders to handle urgent updates (like typing)
        first — a key feature of React's concurrent rendering.
      </p>

      <div className="concept">
        <h3>useTransition</h3>
        <p>
          <code>useTransition</code> returns a <code>isPending</code> flag and a <code>startTransition</code> function.
          Wrap a state update in <code>startTransition</code> to tell React it's non-urgent — React will
          keep the UI responsive and show a pending state while the update processes.
        </p>

        <div className="code-block">
          <code>{`import { useState, useTransition } from 'react';

function TabContainer() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();

  function selectTab(nextTab) {
    startTransition(() => {
      setTab(nextTab);  // non-urgent update
    });
  }

  return (
    <div>
      <button onClick={() => selectTab('home')}>Home</button>
      <button onClick={() => selectTab('posts')}>Posts (slow)</button>
      {isPending && <span>Loading...</span>}
      <TabContent tab={tab} />
    </div>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>startTransition doesn't delay the update</strong>
            <span>It marks it as interruptible. If a more urgent update (like typing) comes in, React handles that first and resumes the transition afterward.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Tab Switching with useTransition</h4>
          <TransitionTabDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useDeferredValue</h3>
        <p>
          <code>useDeferredValue</code> accepts a value and returns a deferred copy. The deferred
          value lags behind the original during urgent updates, allowing React to prioritize
          keeping the input responsive.
        </p>

        <div className="code-block">
          <code>{`import { useState, useDeferredValue } from 'react';

function SearchResults() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // query updates immediately (input stays responsive)
  // deferredQuery updates when React has time

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {/* The expensive list uses the deferred value */}
      <SlowList text={deferredQuery} />
    </div>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>useTransition vs useDeferredValue</strong>
            <span>Use <code>useTransition</code> when you control the state update (wrap the setter). Use <code>useDeferredValue</code> when you receive a value as a prop and can't control how it's set.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Deferred Search Demo</h4>
          <DeferredSearchDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Visual Feedback for Pending State</h3>
        <p>
          Both hooks let you show visual feedback while non-urgent updates are processing.
          This is better than blocking the UI or showing a loading spinner that replaces content.
        </p>

        <div className="code-block">
          <code>{`const [isPending, startTransition] = useTransition();

// Show stale content with reduced opacity
<div style={{ opacity: isPending ? 0.6 : 1 }}>
  <TabContent tab={tab} />
</div>

// Or show a subtle loading indicator
{isPending && <Spinner />}`}</code>
        </div>

        <div className="demo-section">
          <h4>Transition with Visual Feedback</h4>
          <TransitionFeedbackDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useTransition</code> returns <code>[isPending, startTransition]</code> — wraps non-urgent state updates</li>
          <li><code>useDeferredValue(value)</code> returns a deferred copy that lags behind during urgent updates</li>
          <li>Both keep the UI responsive by letting React interrupt low-priority renders</li>
          <li>Use <code>useTransition</code> when you own the state setter; use <code>useDeferredValue</code> when you receive a value</li>
          <li>Show visual feedback (opacity, spinners) using <code>isPending</code> or by comparing deferred vs current value</li>
          <li>These hooks are most useful with expensive renders — simple UIs rarely need them</li>
        </ul>
      </div>
    </div>
  );
}

function SlowItem({ text }) {
  const startTime = performance.now();
  while (performance.now() - startTime < 1) {
    // artificial slowdown ~1ms per item
  }
  return <div style={{
    padding: '0.25rem 0.5rem',
    background: 'var(--surface-light)',
    borderRadius: '4px',
    fontSize: '0.85rem',
  }}>{text}</div>;
}

function TransitionTabDemo() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();

  const selectTab = (nextTab) => {
    startTransition(() => {
      setTab(nextTab);
    });
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {['home', 'posts', 'contact'].map(t => (
          <button
            key={t}
            className={`demo-button ${tab === t ? '' : 'secondary'}`}
            onClick={() => selectTab(t)}
          >
            {t === 'posts' ? 'Posts (slow)' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
        {isPending && (
          <span style={{ color: 'var(--warning)', fontSize: '0.85rem', alignSelf: 'center' }}>
            ⏳ Loading...
          </span>
        )}
      </div>
      <div style={{
        opacity: isPending ? 0.6 : 1,
        transition: 'opacity 0.2s',
      }}>
        <TabContent tab={tab} />
      </div>
    </div>
  );
}

function TabContent({ tab }) {
  if (tab === 'home') {
    return (
      <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
        <h4>🏠 Home</h4>
        <p style={{ color: 'var(--text-muted)' }}>Welcome! This tab renders instantly.</p>
      </div>
    );
  }

  if (tab === 'posts') {
    const items = Array.from({ length: 200 }, (_, i) => `Post #${i + 1}`);
    return (
      <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
        <h4>📝 Posts ({items.length} items — slow render)</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', maxHeight: '200px', overflow: 'auto' }}>
          {items.map((item, i) => <SlowItem key={i} text={item} />)}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
      <h4>📧 Contact</h4>
      <p style={{ color: 'var(--text-muted)' }}>Get in touch! This tab also renders instantly.</p>
    </div>
  );
}

function DeferredSearchDemo() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  const results = useMemo(() => {
    if (!deferredQuery) return [];
    return Array.from({ length: 100 }, (_, i) => {
      const startTime = performance.now();
      while (performance.now() - startTime < 0.5) {}
      return `${deferredQuery} — result ${i + 1}`;
    });
  }, [deferredQuery]);

  return (
    <div className="card">
      <input
        className="demo-input"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Type to search (input stays responsive)..."
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        alignItems: 'center',
        marginBottom: '0.5rem',
      }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Query: "{query}" | Deferred: "{deferredQuery}"
        </span>
        {isStale && (
          <span style={{ color: 'var(--warning)', fontSize: '0.8rem' }}>⏳ Updating...</span>
        )}
      </div>
      <div style={{
        opacity: isStale ? 0.6 : 1,
        transition: 'opacity 0.2s',
        maxHeight: '200px',
        overflow: 'auto',
      }}>
        {results.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {results.slice(0, 20).map((r, i) => (
              <div key={i} style={{
                padding: '0.25rem 0.5rem',
                background: 'var(--surface-light)',
                borderRadius: '4px',
                fontSize: '0.85rem',
              }}>
                {r}
              </div>
            ))}
            {results.length > 20 && (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.25rem' }}>
                ...and {results.length - 20} more
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', padding: '1rem', textAlign: 'center' }}>
            Start typing to see results
          </div>
        )}
      </div>
    </div>
  );
}

function TransitionFeedbackDemo() {
  const [count, setCount] = useState(1);
  const [isPending, startTransition] = useTransition();

  const multipliedItems = useMemo(() => {
    return Array.from({ length: count * 100 }, (_, i) => {
      const startTime = performance.now();
      while (performance.now() - startTime < 0.3) {}
      return i + 1;
    });
  }, [count]);

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {[1, 5, 10, 20].map(n => (
          <button
            key={n}
            className={`demo-button ${count === n ? '' : 'secondary'}`}
            onClick={() => {
              startTransition(() => setCount(n));
            }}
          >
            {n * 100} items
          </button>
        ))}
        {isPending && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--warning)',
            fontSize: '0.85rem',
          }}>
            <span style={{
              display: 'inline-block',
              width: '12px',
              height: '12px',
              border: '2px solid var(--warning)',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }} />
            Rendering...
          </span>
        )}
      </div>
      <div style={{
        opacity: isPending ? 0.5 : 1,
        transition: 'opacity 0.2s',
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        maxHeight: '150px',
        overflow: 'auto',
      }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          Rendering {multipliedItems.length} items:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
          {multipliedItems.slice(0, 50).map(n => (
            <span key={n} style={{
              display: 'inline-block',
              width: '32px',
              height: '32px',
              lineHeight: '32px',
              textAlign: 'center',
              background: `hsl(${(n * 3) % 360}, 60%, 40%)`,
              color: 'white',
              borderRadius: '4px',
              fontSize: '0.7rem',
            }}>
              {n}
            </span>
          ))}
          {multipliedItems.length > 50 && (
            <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              +{multipliedItems.length - 50} more
            </span>
          )}
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Lesson13Concurrent;
