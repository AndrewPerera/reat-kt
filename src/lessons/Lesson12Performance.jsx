import { useState, useMemo, useCallback, memo } from 'react';

function Lesson12Performance() {
  return (
    <div className="lesson">
      <h2>🚀 Lesson 12: useMemo &amp; useCallback</h2>
      <p className="lesson-intro">
        <code>useMemo</code> and <code>useCallback</code> are performance hooks that help you skip
        unnecessary work during re-renders. <code>useMemo</code> caches the <em>result</em> of a
        computation; <code>useCallback</code> caches a <em>function definition</em>.
      </p>

      <div className="concept">
        <h3>useMemo — Cache Expensive Calculations</h3>
        <p>
          <code>useMemo</code> runs a function and remembers its return value. It only recalculates
          when one of its dependencies changes.
        </p>

        <div className="code-block">
          <code>{`import { useMemo } from 'react';

function FilteredList({ items, filter }) {
  // Only recalculates when items or filter change
  const filtered = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  return (
    <ul>
      {filtered.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Don't memoize everything</strong>
            <span>Only use <code>useMemo</code> when you have a measurably expensive computation. Most calculations are fast enough that memoization adds unnecessary complexity.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Expensive Calculation Demo</h4>
          <ExpensiveCalcDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useCallback — Cache Function Definitions</h3>
        <p>
          <code>useCallback</code> returns a memoized version of a callback function. It's useful
          when passing callbacks to child components wrapped in <code>React.memo</code>.
        </p>

        <div className="code-block">
          <code>{`import { useCallback, memo } from 'react';

const ExpensiveChild = memo(function ExpensiveChild({ onClick }) {
  console.log('Child rendered');
  return <button onClick={onClick}>Click me</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Without useCallback, a new function is created every render,
  // causing ExpensiveChild to re-render even when count changes.
  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []);  // dependencies: none → same function every time

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Count: {count}</p>
      <ExpensiveChild onClick={handleClick} />
    </div>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>useCallback alone doesn't prevent re-renders</strong>
            <span>It only helps when paired with <code>React.memo</code> on the child component. Without memo, the child re-renders regardless.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>useCallback + memo Demo</h4>
          <CallbackDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useMemo for Derived State</h3>
        <p>
          Another common pattern is using <code>useMemo</code> to compute derived values — like
          filtering, sorting, or aggregating data — without storing redundant state.
        </p>

        <div className="code-block">
          <code>{`function ShoppingCart({ items }) {
  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [items]);

  const itemCount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.qty, 0);
  }, [items]);

  return (
    <div>
      <p>{itemCount} items — Total: \${total.toFixed(2)}</p>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Shopping Cart Demo</h4>
          <ShoppingCartDemo />
        </div>
      </div>

      <div className="concept">
        <h3>When to Use Each</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem',
        }}>
          <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>useMemo</h4>
            <ul className="styled-list">
              <li>Heavy computations (sort, filter, reduce)</li>
              <li>Creating new objects/arrays used in dependencies</li>
              <li>Derived data from props or state</li>
            </ul>
          </div>
          <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>useCallback</h4>
            <ul className="styled-list">
              <li>Event handlers passed to <code>memo</code> children</li>
              <li>Functions used as effect dependencies</li>
              <li>Stable references for context values</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useMemo(() =&gt; value, [deps])</code> caches a computed value</li>
          <li><code>useCallback(fn, [deps])</code> caches a function — it's shorthand for <code>useMemo(() =&gt; fn, [deps])</code></li>
          <li>Both skip recalculation when dependencies haven't changed</li>
          <li><code>useCallback</code> is only useful when paired with <code>React.memo</code> on the child</li>
          <li>Profile before optimizing — premature memoization adds complexity</li>
          <li>Memoization has its own cost; use it for genuinely expensive operations</li>
        </ul>
      </div>
    </div>
  );
}

function slowFibonacci(n) {
  if (n <= 1) return n;
  return slowFibonacci(n - 1) + slowFibonacci(n - 2);
}

function ExpensiveCalcDemo() {
  const [num, setNum] = useState(35);
  const [dark, setDark] = useState(false);

  const result = useMemo(() => {
    const clamped = Math.min(Math.max(num, 0), 42);
    return slowFibonacci(clamped);
  }, [num]);

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <label>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Fibonacci of: </span>
          <input
            className="demo-input"
            type="number"
            value={num}
            onChange={e => setNum(Number(e.target.value))}
            min={0}
            max={42}
            style={{ width: '80px' }}
          />
        </label>
        <button
          className="demo-button secondary"
          onClick={() => setDark(d => !d)}
        >
          Toggle theme (no recalc)
        </button>
      </div>
      <div style={{
        padding: '1rem',
        background: dark ? '#1a1a2e' : 'var(--surface-light)',
        color: dark ? '#eee' : 'var(--text)',
        borderRadius: '8px',
        textAlign: 'center',
        transition: 'all 0.3s',
      }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          fibonacci({num})
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          {result.toLocaleString()}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          Toggling theme doesn't recalculate — useMemo skips it!
        </p>
      </div>
    </div>
  );
}

let childRenderCount = { withMemo: 0, withoutMemo: 0 };

const MemoizedChild = memo(function MemoizedChild({ onClick, label }) {
  childRenderCount.withMemo += 1;
  return (
    <div style={{
      padding: '0.75rem',
      background: 'var(--surface-light)',
      borderRadius: '6px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span>Memoized Child — renders: <strong>{childRenderCount.withMemo}</strong></span>
      <button className="demo-button" onClick={onClick} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}>
        {label}
      </button>
    </div>
  );
});

function RegularChild({ onClick, label }) {
  childRenderCount.withoutMemo += 1;
  return (
    <div style={{
      padding: '0.75rem',
      background: 'var(--surface-light)',
      borderRadius: '6px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span>Regular Child — renders: <strong>{childRenderCount.withoutMemo}</strong></span>
      <button className="demo-button secondary" onClick={onClick} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}>
        {label}
      </button>
    </div>
  );
}

function CallbackDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const stableOnClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  const unstableOnClick = () => {
    setCount(c => c + 1);
  };

  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        <input
          className="demo-input"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type here to re-render parent..."
          style={{ width: '100%' }}
        />
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem' }}>
          Parent renders: typing causes re-render. Count: {count}
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <MemoizedChild onClick={stableOnClick} label="Click (stable ref)" />
        <RegularChild onClick={unstableOnClick} label="Click (new ref each render)" />
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
        The memoized child only re-renders when its props actually change.
        The regular child re-renders on every parent render.
      </p>
    </div>
  );
}

function ShoppingCartDemo() {
  const [items, setItems] = useState([
    { id: 1, name: 'React Book', price: 29.99, qty: 1 },
    { id: 2, name: 'Keyboard', price: 89.99, qty: 1 },
    { id: 3, name: 'Coffee ☕', price: 4.99, qty: 2 },
  ]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
    ).filter(item => item.qty > 0));
  };

  const addItem = () => {
    const newItems = [
      { name: 'Sticker Pack', price: 5.99 },
      { name: 'Mouse Pad', price: 12.99 },
      { name: 'USB Cable', price: 7.49 },
      { name: 'Notebook', price: 9.99 },
    ];
    const random = newItems[Math.floor(Math.random() * newItems.length)];
    setItems(prev => [...prev, { id: Date.now(), ...random, qty: 1 }]);
  };

  return (
    <div className="card">
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.5rem',
            background: 'var(--surface-light)',
            marginBottom: '0.5rem',
            borderRadius: '4px',
          }}>
            <span>{item.name} — ${item.price.toFixed(2)}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => updateQty(item.id, -1)}
                style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text)', cursor: 'pointer', width: '28px', height: '28px' }}
              >−</button>
              <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 'bold' }}>{item.qty}</span>
              <button
                onClick={() => updateQty(item.id, 1)}
                style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text)', cursor: 'pointer', width: '28px', height: '28px' }}
              >+</button>
            </div>
          </li>
        ))}
      </ul>
      <button className="demo-button secondary" onClick={addItem} style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>
        + Add random item
      </button>
      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        fontWeight: 'bold',
      }}>
        <span>{itemCount} items</span>
        <span style={{ color: 'var(--primary)' }}>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default Lesson12Performance;
