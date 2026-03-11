function Lesson1Components() {
  return (
    <div className="lesson">
      <h2>🧩 Lesson 1: Components & JSX</h2>
      <p className="lesson-intro">
        Components are the building blocks of React applications. They let you split the UI into independent, reusable pieces.
      </p>

      <div className="concept">
        <h3>What is a Component?</h3>
        <p>
          A React component is a JavaScript function that returns JSX (HTML-like syntax). 
          Components let you organize your UI into small, manageable pieces.
        </p>
        
        <div className="code-block">
          <code>{`// A simple React component
function Greeting() {
  return <h1>Hello, World!</h1>;
}

// Using the component
<Greeting />`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Component names must start with a capital letter</strong>
            <span>React treats lowercase names as HTML elements and uppercase as components.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>What is JSX?</h3>
        <p>
          JSX is a syntax extension that lets you write HTML-like code in JavaScript. 
          It makes React components easier to read and write.
        </p>
        
        <div className="code-block">
          <code>{`// JSX looks like HTML but it's actually JavaScript
function Card() {
  return (
    <div className="card">
      <h2>Title</h2>
      <p>Some content here</p>
    </div>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Use className instead of class</strong>
            <span>Since "class" is a reserved word in JavaScript, JSX uses "className" for CSS classes.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>JavaScript in JSX</h3>
        <p>
          You can embed any JavaScript expression in JSX by wrapping it in curly braces {`{}`}.
        </p>
        
        <div className="code-block">
          <code>{`function Welcome() {
  const name = "React Learner";
  const currentYear = new Date().getFullYear();
  
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Welcome to React in {currentYear}</p>
      <p>2 + 2 = {2 + 2}</p>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Live Demo</h4>
          <WelcomeDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Component Composition</h3>
        <p>
          Components can use other components. This is called composition and it's how you build complex UIs from simple pieces.
        </p>
        
        <div className="code-block">
          <code>{`function Header() {
  return <header>Welcome to My App</header>;
}

function Content() {
  return <main>This is the main content</main>;
}

function Footer() {
  return <footer>© 2024 My App</footer>;
}

// Composing components together
function App() {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Component Composition Demo</h4>
          <MiniApp />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Components are reusable building blocks for your UI</li>
          <li>Component names must start with a capital letter</li>
          <li>JSX lets you write HTML-like syntax in JavaScript</li>
          <li>Use curly braces {`{}`} to embed JavaScript expressions in JSX</li>
          <li>Use <code>className</code> instead of <code>class</code> for CSS</li>
          <li>Components can be composed together to build complex UIs</li>
        </ul>
      </div>
    </div>
  );
}

function WelcomeDemo() {
  const name = "React Learner";
  const currentYear = new Date().getFullYear();
  const items = ["Components", "Props", "State"];
  
  return (
    <div className="card">
      <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Hello, {name}!</h3>
      <p style={{ color: 'var(--text-muted)' }}>Welcome to React in {currentYear}</p>
      <p style={{ color: 'var(--text-muted)' }}>Math works too: 2 + 2 = {2 + 2}</p>
      <p style={{ color: 'var(--text-muted)' }}>Array length: {items.length} items</p>
    </div>
  );
}

function MiniHeader() {
  return (
    <div style={{ 
      background: 'var(--primary)', 
      color: 'var(--background)',
      padding: '0.75rem 1rem',
      borderRadius: '8px 8px 0 0',
      fontWeight: 'bold'
    }}>
      🚀 Mini App Header
    </div>
  );
}

function MiniContent() {
  return (
    <div style={{ 
      padding: '1rem',
      background: 'var(--surface-light)'
    }}>
      <p>This is the content area composed from a separate component!</p>
    </div>
  );
}

function MiniFooter() {
  return (
    <div style={{ 
      background: 'var(--code-bg)', 
      padding: '0.5rem 1rem',
      borderRadius: '0 0 8px 8px',
      fontSize: '0.85rem',
      color: 'var(--text-muted)'
    }}>
      © 2024 Mini App - Built with Components
    </div>
  );
}

function MiniApp() {
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
      <MiniHeader />
      <MiniContent />
      <MiniFooter />
    </div>
  );
}

export default Lesson1Components;
