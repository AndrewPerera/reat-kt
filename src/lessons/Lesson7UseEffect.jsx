import { useState, useEffect } from 'react';

function Lesson7UseEffect() {
  return (
    <div className="lesson">
      <h2>⚡ Lesson 7: useEffect Hook</h2>
      <p className="lesson-intro">
        The <code>useEffect</code> hook lets you perform side effects in your components, like fetching data, setting up subscriptions, or manually changing the DOM.
      </p>

      <div className="concept">
        <h3>What are Side Effects?</h3>
        <p>
          Side effects are operations that reach outside of your component, like:
        </p>
        <ul className="styled-list">
          <li>Fetching data from an API</li>
          <li>Setting up timers or intervals</li>
          <li>Subscribing to events</li>
          <li>Manually manipulating the DOM</li>
          <li>Logging to the console</li>
        </ul>
      </div>

      <div className="concept">
        <h3>Basic useEffect</h3>
        <p>
          <code>useEffect</code> runs after every render by default.
        </p>
        
        <div className="code-block">
          <code>{`import { useEffect } from 'react';

function Example() {
  useEffect(() => {
    console.log('Component rendered!');
    document.title = 'New Title';
  });
  
  return <h1>Hello</h1>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Basic Effect Demo</h4>
          <BasicEffectDemo />
        </div>
      </div>

      <div className="concept">
        <h3>The Dependency Array</h3>
        <p>
          The second argument to <code>useEffect</code> is a dependency array that controls when the effect runs.
        </p>
        
        <div className="code-block">
          <code>{`// Runs after EVERY render
useEffect(() => {
  console.log('Runs every time');
});

// Runs ONLY on mount (empty array)
useEffect(() => {
  console.log('Runs once on mount');
}, []);

// Runs when 'count' changes
useEffect(() => {
  console.log('Count changed to:', count);
}, [count]);

// Runs when 'a' OR 'b' changes
useEffect(() => {
  console.log('a or b changed');
}, [a, b]);`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Think of dependencies as "when should this effect re-run?"</strong>
            <span>Only include values that, when changed, should trigger the effect again.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Dependency Array Demo</h4>
          <DependencyDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Cleanup Functions</h3>
        <p>
          Return a function from <code>useEffect</code> to clean up resources (like timers or subscriptions) when the component unmounts or before the effect runs again.
        </p>
        
        <div className="code-block">
          <code>{`useEffect(() => {
  // Setup
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);
  
  // Cleanup - runs before next effect or on unmount
  return () => {
    clearInterval(timer);
  };
}, []);`}</code>
        </div>

        <div className="demo-section">
          <h4>Cleanup Demo - Timer</h4>
          <CleanupDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Fetching Data</h3>
        <p>
          A common use case is fetching data when a component mounts.
        </p>
        
        <div className="code-block">
          <code>{`function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]);  // Re-fetch when userId changes
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <div>{user.name}</div>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Data Fetching Demo</h4>
          <FetchDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Event Listeners</h3>
        <p>
          Add and remove event listeners properly using cleanup.
        </p>
        
        <div className="code-block">
          <code>{`function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup: remove listener on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return <p>Window: {size.width} x {size.height}</p>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Window Size Demo</h4>
          <WindowSizeDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Common Patterns</h3>
        
        <div className="code-block">
          <code>{`// Debounced search
useEffect(() => {
  const timer = setTimeout(() => {
    searchAPI(query);
  }, 500);
  
  return () => clearTimeout(timer);
}, [query]);

// Local storage sync
useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);

// Document title
useEffect(() => {
  document.title = \`(\${count}) My App\`;
}, [count]);`}</code>
        </div>

        <div className="demo-section">
          <h4>Local Storage Demo</h4>
          <LocalStorageDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useEffect</code> handles side effects in React components</li>
          <li>Empty dependency array <code>[]</code> means "run once on mount"</li>
          <li>Include all values from component scope that the effect uses</li>
          <li>Return a cleanup function to prevent memory leaks</li>
          <li>Effects run after render, not during</li>
          <li>Each render has its own effects with its own values</li>
        </ul>
      </div>
    </div>
  );
}

function BasicEffectDemo() {
  const [count, setCount] = useState(0);
  const [effectLog, setEffectLog] = useState([]);
  
  useEffect(() => {
    const message = `Effect ran! Count is ${count}`;
    setEffectLog(prev => [...prev.slice(-4), message]);
  });
  
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{count}</span>
        <button className="demo-button" onClick={() => setCount(c => c + 1)}>
          Increment
        </button>
      </div>
      <div className="demo-output">
        <strong>Effect Log (runs after every render):</strong>
        {effectLog.map((log, i) => (
          <div key={i}>• {log}</div>
        ))}
      </div>
    </div>
  );
}

function DependencyDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [logs, setLogs] = useState([]);
  
  useEffect(() => {
    setLogs(prev => [...prev.slice(-5), `Count effect: ${count}`]);
  }, [count]);
  
  useEffect(() => {
    if (name) {
      setLogs(prev => [...prev.slice(-5), `Name effect: "${name}"`]);
    }
  }, [name]);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div>
          <button className="demo-button" onClick={() => setCount(c => c + 1)}>
            Count: {count}
          </button>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Effect depends on [count]
          </p>
        </div>
        <div>
          <input 
            className="demo-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type your name"
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Effect depends on [name]
          </p>
        </div>
      </div>
      <div className="demo-output">
        <strong>Effect Log:</strong>
        {logs.map((log, i) => (
          <div key={i}>• {log}</div>
        ))}
      </div>
    </div>
  );
}

function CleanupDemo() {
  const [showTimer, setShowTimer] = useState(false);
  
  return (
    <div className="card">
      <button 
        className="demo-button"
        onClick={() => setShowTimer(!showTimer)}
      >
        {showTimer ? 'Stop Timer' : 'Start Timer'}
      </button>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>
        Toggle to mount/unmount the timer component
      </p>
      {showTimer && <Timer />}
    </div>
  );
}

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [logs, setLogs] = useState(['Timer mounted!']);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    
    return () => {
      clearInterval(interval);
      console.log('Timer cleanup: interval cleared');
    };
  }, []);
  
  return (
    <div style={{ 
      marginTop: '1rem',
      padding: '1rem',
      background: 'var(--surface-light)',
      borderRadius: '8px'
    }}>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center' }}>
        ⏱️ {seconds}s
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        Cleanup function will clear interval when unmounted
      </p>
    </div>
  );
}

function FetchDemo() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    setLoading(true);
    
    const mockUsers = {
      1: { name: 'Alice Johnson', email: 'alice@example.com', role: 'Developer' },
      2: { name: 'Bob Smith', email: 'bob@example.com', role: 'Designer' },
      3: { name: 'Carol White', email: 'carol@example.com', role: 'Manager' },
    };
    
    const timer = setTimeout(() => {
      setUser(mockUsers[userId]);
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [userId]);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {[1, 2, 3].map(id => (
          <button 
            key={id}
            className={`demo-button ${userId === id ? '' : 'secondary'}`}
            onClick={() => setUserId(id)}
          >
            User {id}
          </button>
        ))}
      </div>
      
      <div style={{ 
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        minHeight: '80px'
      }}>
        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            🔄 Loading user {userId}...
          </div>
        ) : (
          <div>
            <h4 style={{ marginBottom: '0.5rem' }}>{user?.name}</h4>
            <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0' }}>📧 {user?.email}</p>
            <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0' }}>💼 {user?.role}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function WindowSizeDemo() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return (
    <div className="card">
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        textAlign: 'center'
      }}>
        <div style={{ 
          padding: '1rem',
          background: 'var(--surface-light)',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Width</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            {size.width}px
          </div>
        </div>
        <div style={{ 
          padding: '1rem',
          background: 'var(--surface-light)',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Height</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            {size.height}px
          </div>
        </div>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.85rem' }}>
        Try resizing your browser window!
      </p>
    </div>
  );
}

function LocalStorageDemo() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('demo-theme') || 'dark';
    }
    return 'dark';
  });
  
  const [fontSize, setFontSize] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('demo-fontSize') || 'medium';
    }
    return 'medium';
  });
  
  useEffect(() => {
    localStorage.setItem('demo-theme', theme);
  }, [theme]);
  
  useEffect(() => {
    localStorage.setItem('demo-fontSize', fontSize);
  }, [fontSize]);
  
  const fontSizes = { small: '0.85rem', medium: '1rem', large: '1.2rem' };
  
  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          Theme (persisted to localStorage):
        </label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['dark', 'light', 'system'].map(t => (
            <button 
              key={t}
              className={`demo-button ${theme === t ? '' : 'secondary'}`}
              onClick={() => setTheme(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          Font Size (persisted to localStorage):
        </label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['small', 'medium', 'large'].map(s => (
            <button 
              key={s}
              className={`demo-button ${fontSize === s ? '' : 'secondary'}`}
              onClick={() => setFontSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      
      <div 
        style={{ 
          padding: '1rem',
          background: theme === 'light' ? '#f0f0f0' : 'var(--surface-light)',
          color: theme === 'light' ? '#333' : 'var(--text)',
          borderRadius: '8px',
          fontSize: fontSizes[fontSize]
        }}
      >
        <p>Preview: Theme is "{theme}" and font size is "{fontSize}"</p>
        <p style={{ fontSize: '0.8em', opacity: 0.7, marginTop: '0.5rem' }}>
          Refresh the page - your settings will persist!
        </p>
      </div>
    </div>
  );
}

export default Lesson7UseEffect;
