import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';

function Lesson11UseRef() {
  return (
    <div className="lesson">
      <h2>📌 Lesson 11: useRef &amp; useImperativeHandle</h2>
      <p className="lesson-intro">
        <code>useRef</code> lets you hold a mutable value that persists across renders without causing
        re-renders. It's most commonly used to access DOM elements directly. <code>useImperativeHandle</code> lets
        you customize what a parent sees when it refs your component.
      </p>

      <div className="concept">
        <h3>useRef Basics</h3>
        <p>
          <code>useRef</code> returns an object with a single <code>.current</code> property.
          Unlike state, changing <code>.current</code> does <strong>not</strong> trigger a re-render.
        </p>

        <div className="code-block">
          <code>{`import { useRef } from 'react';

function MyComponent() {
  const myRef = useRef(initialValue);

  // Read or write:
  console.log(myRef.current);
  myRef.current = newValue;   // no re-render!

  return <div>...</div>;
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Refs are like instance variables</strong>
            <span>They persist for the lifetime of the component but don't participate in the render cycle.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Accessing DOM Elements</h3>
        <p>
          The most common use case: attach a ref to a JSX element to get direct DOM access.
        </p>

        <div className="code-block">
          <code>{`function TextInput() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus Input</button>
    </>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Focus Input Demo</h4>
          <FocusInputDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Storing Mutable Values</h3>
        <p>
          Use refs for values that change but shouldn't cause re-renders — like timer IDs,
          previous state values, or render counts.
        </p>

        <div className="code-block">
          <code>{`function Stopwatch() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
  };

  return (
    <div>
      <p>{time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Stopwatch Demo</h4>
          <StopwatchDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Tracking Previous Values</h3>
        <p>
          A common pattern is using a ref to remember the previous value of a prop or state variable.
        </p>

        <div className="code-block">
          <code>{`function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <p>
      Now: {count}, Before: {prevCount}
    </p>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Previous Value Demo</h4>
          <PreviousValueDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Render Counter</h3>
        <p>
          Since ref changes don't cause re-renders, they're perfect for counting renders without
          creating an infinite loop (which would happen with state).
        </p>

        <div className="demo-section">
          <h4>Render Counter Demo</h4>
          <RenderCounterDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useImperativeHandle</h3>
        <p>
          <code>useImperativeHandle</code> customizes the ref value exposed to parent components
          when using <code>forwardRef</code>. Instead of exposing the entire DOM node, you can
          expose only specific methods.
        </p>

        <div className="code-block">
          <code>{`import { forwardRef, useImperativeHandle, useRef } from 'react';

const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => { inputRef.current.value = ''; },
    shake: () => {
      inputRef.current.style.animation = 'shake 0.3s';
    },
  }));

  return <input ref={inputRef} {...props} />;
});

// Parent:
function Parent() {
  const ref = useRef();
  return (
    <>
      <FancyInput ref={ref} />
      <button onClick={() => ref.current.focus()}>Focus</button>
      <button onClick={() => ref.current.clear()}>Clear</button>
    </>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>useImperativeHandle is rarely needed</strong>
            <span>Most of the time, you can avoid it by using props and state. Use it only when you need to expose imperative methods (like focus, scroll, animate) to a parent.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>useImperativeHandle Demo</h4>
          <ImperativeHandleDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useRef(initialValue)</code> returns <code>{'{ current: initialValue }'}</code></li>
          <li>Changing <code>.current</code> does not trigger a re-render</li>
          <li>Attach refs to JSX elements via the <code>ref</code> attribute to access DOM nodes</li>
          <li>Great for timer IDs, previous values, render counts, and DOM manipulation</li>
          <li><code>useImperativeHandle</code> with <code>forwardRef</code> lets you expose a custom API to parents</li>
          <li>Don't overuse refs — prefer state and props for data that affects rendering</li>
        </ul>
      </div>
    </div>
  );
}

function FocusInputDemo() {
  const inputRef = useRef(null);
  const [value, setValue] = useState('');

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          ref={inputRef}
          className="demo-input"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Click the button to focus me"
          style={{ flex: 1 }}
        />
        <button className="demo-button" onClick={() => inputRef.current.focus()}>
          Focus
        </button>
        <button className="demo-button secondary" onClick={() => inputRef.current.select()}>
          Select All
        </button>
      </div>
      <div className="demo-output">
        <code>inputRef.current</code> points to the actual <code>&lt;input&gt;</code> DOM element.
      </div>
    </div>
  );
}

function StopwatchDemo() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (!running) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setTime(t => t + 10);
      }, 10);
    }
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTime(0);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        fontFamily: '"Fira Code", monospace',
        color: running ? 'var(--success)' : 'var(--text)',
        marginBottom: '1rem',
      }}>
        {formatTime(time)}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button className="demo-button" onClick={start} disabled={running}>Start</button>
        <button className="demo-button secondary" onClick={stop} disabled={!running}>Stop</button>
        <button className="demo-button secondary" onClick={reset}>Reset</button>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
        The interval ID is stored in a ref — no re-render when it changes.
      </p>
    </div>
  );
}

function PreviousValueDemo() {
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(undefined);
  const prevRef = useRef(undefined);

  useEffect(() => {
    setPrevCount(prevRef.current);
    prevRef.current = count;
  }, [count]);

  return (
    <div className="card">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1rem',
        textAlign: 'center',
      }}>
        <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Previous</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--warning)' }}>
            {prevCount === undefined ? '—' : prevCount}
          </div>
        </div>
        <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Current</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            {count}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button className="demo-button" onClick={() => setCount(c => c - 1)}>−</button>
        <button className="demo-button" onClick={() => setCount(c => c + 1)}>+</button>
        <button className="demo-button secondary" onClick={() => setCount(c => c + 5)}>+5</button>
        <button className="demo-button secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

function RenderCounterDemo() {
  const [value, setValue] = useState('');
  const changeCountRef = useRef(0);
  const [changeCount, setChangeCount] = useState(0);

  const handleChange = (e) => {
    changeCountRef.current += 1;
    setChangeCount(changeCountRef.current);
    setValue(e.target.value);
  };

  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        <input
          className="demo-input"
          value={value}
          onChange={handleChange}
          placeholder="Type to increment the ref counter..."
          style={{ width: '100%' }}
        />
      </div>
      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Change count (stored in ref)</div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          {changeCount}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          The ref tracks changes without triggering extra re-renders — state is only updated to display it.
        </p>
      </div>
    </div>
  );
}

const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => {
      inputRef.current.value = '';
      if (props.onClear) props.onClear();
    },
    highlight: () => {
      inputRef.current.style.outline = '3px solid var(--primary)';
      inputRef.current.style.outlineOffset = '2px';
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.style.outline = '';
          inputRef.current.style.outlineOffset = '';
        }
      }, 1000);
    },
  }));

  return (
    <input
      ref={inputRef}
      className="demo-input"
      {...props}
      style={{ width: '100%', ...props.style }}
    />
  );
});

function ImperativeHandleDemo() {
  const inputRef = useRef(null);
  const [log, setLog] = useState([]);

  const addLog = (msg) => setLog(prev => [...prev.slice(-3), msg]);

  return (
    <div className="card">
      <CustomInput
        ref={inputRef}
        placeholder="This is a CustomInput with imperative methods"
        onClear={() => addLog('clear() called')}
      />
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button className="demo-button" onClick={() => {
          inputRef.current.focus();
          addLog('focus() called');
        }}>
          .focus()
        </button>
        <button className="demo-button secondary" onClick={() => {
          inputRef.current.clear();
        }}>
          .clear()
        </button>
        <button className="demo-button secondary" onClick={() => {
          inputRef.current.highlight();
          addLog('highlight() called');
        }}>
          .highlight()
        </button>
      </div>
      {log.length > 0 && (
        <div className="demo-output" style={{ marginTop: '1rem' }}>
          {log.map((l, i) => <div key={i}>• {l}</div>)}
        </div>
      )}
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
        The parent only sees the methods we chose to expose, not the raw DOM node.
      </p>
    </div>
  );
}

export default Lesson11UseRef;
