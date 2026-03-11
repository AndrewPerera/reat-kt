import { useState, useContext, createContext } from 'react';

const ThemeContext = createContext('dark');
const UserContext = createContext(null);

function Lesson10UseContext() {
  return (
    <div className="lesson">
      <h2>🌐 Lesson 10: useContext</h2>
      <p className="lesson-intro">
        <code>useContext</code> lets you read and subscribe to a context from your component.
        Context provides a way to pass data through the component tree without having to pass props
        manually at every level — solving the "prop drilling" problem.
      </p>

      <div className="concept">
        <h3>The Prop Drilling Problem</h3>
        <p>
          Without context, passing data to deeply nested components requires threading props through
          every intermediate component, even if those components don't need the data themselves.
        </p>

        <div className="code-block">
          <code>{`// Without context: prop drilling 😫
function App() {
  const [theme, setTheme] = useState('dark');
  return <Layout theme={theme} />;
}
function Layout({ theme }) {
  return <Sidebar theme={theme} />;
}
function Sidebar({ theme }) {
  return <Button theme={theme} />;     // 3 levels deep!
}
function Button({ theme }) {
  return <button className={theme}>Click</button>;
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Context teleports data to any depth</strong>
            <span>Any component inside a Provider can read context directly, no matter how deeply nested.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Creating and Using Context</h3>
        <p>
          Three steps: <strong>create</strong> a context, <strong>provide</strong> it from a parent, and <strong>consume</strong> it in children with <code>useContext</code>.
        </p>

        <div className="code-block">
          <code>{`import { createContext, useContext, useState } from 'react';

// 1. Create a context with a default value
const ThemeContext = createContext('light');

// 2. Provide the context value from a parent
function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={theme}>
      <Page />
    </ThemeContext.Provider>
  );
}

// 3. Consume it anywhere below the Provider
function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Themed Button</button>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Theme Context Demo</h4>
          <ThemeContextDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Passing Objects via Context</h3>
        <p>
          You can pass any value through context — including objects, arrays, and functions.
          This is useful for sharing both state and the ability to change it.
        </p>

        <div className="code-block">
          <code>{`const AuthContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);

  const authValue = {
    user,
    login: (name) => setUser({ name }),
    logout: () => setUser(null),
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Dashboard />
    </AuthContext.Provider>
  );
}

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  return user
    ? <button onClick={logout}>Log out {user.name}</button>
    : <p>Not logged in</p>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Auth Context Demo</h4>
          <AuthContextDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Multiple Contexts</h3>
        <p>
          You can nest multiple Providers and consume multiple contexts in a single component.
          Each context should represent a distinct piece of shared state.
        </p>

        <div className="code-block">
          <code>{`<ThemeContext.Provider value={theme}>
  <UserContext.Provider value={user}>
    <LanguageContext.Provider value={language}>
      <App />
    </LanguageContext.Provider>
  </UserContext.Provider>
</ThemeContext.Provider>

function StatusBar() {
  const theme = useContext(ThemeContext);
  const user = useContext(UserContext);
  const lang = useContext(LanguageContext);
  // ...
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Multiple Contexts Demo</h4>
          <MultiContextDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>createContext(defaultValue)</code> creates a context object</li>
          <li>Wrap a subtree in <code>&lt;Context.Provider value=&#123;...&#125;&gt;</code> to provide the value</li>
          <li><code>useContext(Context)</code> reads the nearest Provider's value above the component</li>
          <li>When the context value changes, all consumers re-render automatically</li>
          <li>Context is great for themes, auth, locale, and other "global" data</li>
          <li>Avoid using context for everything — props are still better for local data flow</li>
        </ul>
      </div>
    </div>
  );
}

function ThemeContextDemo() {
  const [theme, setTheme] = useState('dark');

  return (
    <ThemeContext.Provider value={theme}>
      <div className="card">
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          {['dark', 'light', 'blue'].map(t => (
            <button
              key={t}
              className={`demo-button ${theme === t ? '' : 'secondary'}`}
              onClick={() => setTheme(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div style={{
          padding: '1rem',
          background: 'var(--surface-light)',
          borderRadius: '8px',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
            These nested components read theme from context:
          </p>
          <ThemedPanel />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

function ThemedPanel() {
  const theme = useContext(ThemeContext);
  const styles = {
    dark: { bg: '#1a1a2e', color: '#eee', accent: '#e94560' },
    light: { bg: '#f5f5f5', color: '#333', accent: '#3a86ff' },
    blue: { bg: '#0a1628', color: '#dbe9ff', accent: '#4cc9f0' },
  };
  const s = styles[theme] || styles.dark;

  return (
    <div style={{
      padding: '1rem',
      background: s.bg,
      color: s.color,
      borderRadius: '8px',
      border: `2px solid ${s.accent}`,
    }}>
      <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Theme: <span style={{ color: s.accent }}>{theme}</span>
      </div>
      <ThemedButton />
    </div>
  );
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  const accents = { dark: '#e94560', light: '#3a86ff', blue: '#4cc9f0' };
  return (
    <button style={{
      background: accents[theme] || accents.dark,
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold',
    }}>
      I read "{theme}" from context!
    </button>
  );
}

function AuthContextDemo() {
  const [user, setUser] = useState(null);
  const authValue = {
    user,
    login: (name) => setUser({ name, role: 'admin' }),
    logout: () => setUser(null),
  };

  return (
    <UserContext.Provider value={authValue}>
      <div className="card">
        <AuthHeader />
        <AuthContent />
      </div>
    </UserContext.Provider>
  );
}

function AuthHeader() {
  const auth = useContext(UserContext);
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem',
      background: 'var(--surface-light)',
      borderRadius: '8px',
      marginBottom: '1rem',
    }}>
      <span style={{ fontWeight: 'bold' }}>
        {auth?.user ? `👤 ${auth.user.name} (${auth.user.role})` : '👤 Guest'}
      </span>
      {auth?.user ? (
        <button className="demo-button secondary" onClick={auth.logout}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}>
          Log Out
        </button>
      ) : null}
    </div>
  );
}

function AuthContent() {
  const auth = useContext(UserContext);

  if (!auth?.user) {
    return (
      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          You are not logged in. Pick a user:
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          {['Alice', 'Bob', 'Carol'].map(name => (
            <button key={name} className="demo-button" onClick={() => auth.login(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem', background: 'var(--surface-light)', borderRadius: '8px' }}>
      <h4>Welcome, {auth.user.name}!</h4>
      <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
        This content is only visible to logged-in users.
        The auth state was read from context — no props were passed!
      </p>
    </div>
  );
}

const LangContext = createContext('en');

function MultiContextDemo() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState('Alice');

  const greetings = {
    en: 'Hello',
    es: 'Hola',
    fr: 'Bonjour',
    ja: 'こんにちは',
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Theme:
          </label>
          <select className="demo-input" value={theme} onChange={e => setTheme(e.target.value)}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            Language:
          </label>
          <select className="demo-input" value={lang} onChange={e => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="ja">日本語</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
            User:
          </label>
          <select className="demo-input" value={user} onChange={e => setUser(e.target.value)}>
            <option value="Alice">Alice</option>
            <option value="Bob">Bob</option>
          </select>
        </div>
      </div>

      <ThemeContext.Provider value={theme}>
        <LangContext.Provider value={lang}>
          <UserContext.Provider value={{ user: { name: user } }}>
            <MultiContextConsumer greetings={greetings} />
          </UserContext.Provider>
        </LangContext.Provider>
      </ThemeContext.Provider>
    </div>
  );
}

function MultiContextConsumer({ greetings }) {
  const theme = useContext(ThemeContext);
  const lang = useContext(LangContext);
  const auth = useContext(UserContext);

  return (
    <div style={{
      padding: '1rem',
      background: theme === 'light' ? '#f5f5f5' : 'var(--surface-light)',
      color: theme === 'light' ? '#333' : 'var(--text)',
      borderRadius: '8px',
    }}>
      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        {greetings[lang]}, {auth?.user?.name}!
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <div>🎨 Theme: {theme}</div>
        <div>🌍 Language: {lang}</div>
        <div>👤 User: {auth?.user?.name}</div>
      </div>
      <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.8 }}>
        This component reads from three different contexts simultaneously.
      </p>
    </div>
  );
}

export default Lesson10UseContext;
