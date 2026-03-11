function Lesson2Props() {
  return (
    <div className="lesson">
      <h2>📦 Lesson 2: Props</h2>
      <p className="lesson-intro">
        Props (short for "properties") are how you pass data from a parent component to a child component. They make components reusable and dynamic.
      </p>

      <div className="concept">
        <h3>Passing Props</h3>
        <p>
          Props are passed to components like HTML attributes. The child component receives them as a function parameter.
        </p>
        
        <div className="code-block">
          <code>{`// Defining a component that accepts props
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Using the component with props
<Greeting name="Alice" />
<Greeting name="Bob" />`}</code>
        </div>

        <div className="demo-section">
          <h4>Live Demo</h4>
          <div className="card-grid">
            <GreetingCard name="Alice" role="Developer" />
            <GreetingCard name="Bob" role="Designer" />
            <GreetingCard name="Charlie" role="Manager" />
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Destructuring Props</h3>
        <p>
          Instead of using <code>props.name</code>, you can destructure props directly in the function parameter for cleaner code.
        </p>
        
        <div className="code-block">
          <code>{`// Using destructuring (cleaner!)
function Greeting({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old</p>
    </div>
  );
}

<Greeting name="Alice" age={25} />`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>String vs JavaScript values</strong>
            <span>Strings use quotes: <code>name="Alice"</code>. Numbers, booleans, and expressions use curly braces: <code>age={'{25}'}</code></span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Default Props</h3>
        <p>
          You can provide default values for props using JavaScript default parameters.
        </p>
        
        <div className="code-block">
          <code>{`function Button({ text = "Click me", color = "blue" }) {
  return (
    <button style={{ backgroundColor: color }}>
      {text}
    </button>
  );
}

<Button />                    // Uses defaults
<Button text="Submit" />      // Custom text
<Button color="green" />      // Custom color`}</code>
        </div>

        <div className="demo-section">
          <h4>Default Props Demo</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <ColorButton />
            <ColorButton text="Submit" />
            <ColorButton text="Cancel" color="#f85149" />
            <ColorButton text="Success" color="#3fb950" />
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Passing Different Types</h3>
        <p>
          Props can be any JavaScript value: strings, numbers, arrays, objects, functions, and even other components!
        </p>
        
        <div className="code-block">
          <code>{`function UserProfile({ 
  name,           // string
  age,            // number
  isAdmin,        // boolean
  hobbies,        // array
  address,        // object
  onEdit          // function
}) {
  return (
    <div>
      <h2>{name}, {age}</h2>
      {isAdmin && <span>👑 Admin</span>}
      <p>Hobbies: {hobbies.join(", ")}</p>
      <p>City: {address.city}</p>
      <button onClick={onEdit}>Edit Profile</button>
    </div>
  );
}

<UserProfile 
  name="Alice"
  age={25}
  isAdmin={true}
  hobbies={["coding", "gaming"]}
  address={{ city: "Sydney", country: "Australia" }}
  onEdit={() => alert("Editing!")}
/>`}</code>
        </div>

        <div className="demo-section">
          <h4>Different Prop Types Demo</h4>
          <UserProfileDemo 
            name="Alice"
            age={25}
            isAdmin={true}
            hobbies={["Coding", "Gaming", "Reading"]}
            address={{ city: "Sydney", country: "Australia" }}
          />
        </div>
      </div>

      <div className="concept">
        <h3>The Children Prop</h3>
        <p>
          The special <code>children</code> prop contains whatever you put between a component's opening and closing tags.
        </p>
        
        <div className="code-block">
          <code>{`function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

// Using children
<Card title="Welcome">
  <p>This paragraph is passed as children!</p>
  <button>So is this button!</button>
</Card>`}</code>
        </div>

        <div className="demo-section">
          <h4>Children Prop Demo</h4>
          <CardWithChildren title="My Custom Card">
            <p>This content is passed as children!</p>
            <button className="demo-button" style={{ marginTop: '0.5rem' }}>I'm a child too!</button>
          </CardWithChildren>
        </div>
      </div>

      <div className="concept">
        <h3>Props are Read-Only</h3>
        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Never modify props directly!</strong>
            <span>Props are immutable. If you need to change data, use state (covered in the next lesson).</span>
          </div>
        </div>

        <div className="code-block">
          <code>{`// ❌ WRONG - Never do this!
function BadComponent(props) {
  props.name = "Modified";  // This will cause errors!
  return <h1>{props.name}</h1>;
}

// ✅ CORRECT - Props are read-only
function GoodComponent({ name }) {
  return <h1>{name}</h1>;  // Just use the prop
}`}</code>
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Props are how data flows from parent to child components</li>
          <li>Destructuring makes prop access cleaner</li>
          <li>Use default parameters for default prop values</li>
          <li>Props can be any JavaScript type (strings, numbers, arrays, objects, functions)</li>
          <li>The <code>children</code> prop contains nested content</li>
          <li>Props are read-only - never modify them directly</li>
        </ul>
      </div>
    </div>
  );
}

function GreetingCard({ name, role }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ 
        width: '50px', 
        height: '50px', 
        background: 'var(--primary)', 
        borderRadius: '50%',
        margin: '0 auto 0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem'
      }}>
        {name[0]}
      </div>
      <h4 style={{ marginBottom: '0.25rem' }}>{name}</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{role}</p>
    </div>
  );
}

function ColorButton({ text = "Click me", color = "#61dafb" }) {
  return (
    <button 
      className="demo-button"
      style={{ backgroundColor: color }}
    >
      {text}
    </button>
  );
}

function UserProfileDemo({ name, age, isAdmin, hobbies, address }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <h4 style={{ margin: 0 }}>{name}, {age}</h4>
        {isAdmin && <span style={{ 
          background: 'var(--warning)', 
          color: 'var(--background)',
          padding: '0.2rem 0.5rem',
          borderRadius: '4px',
          fontSize: '0.75rem'
        }}>👑 Admin</span>}
      </div>
      <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
        <strong>Hobbies:</strong> {hobbies.join(", ")}
      </p>
      <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
        <strong>Location:</strong> {address.city}, {address.country}
      </p>
    </div>
  );
}

function CardWithChildren({ title, children }) {
  return (
    <div style={{ 
      border: '2px solid var(--primary)',
      borderRadius: '8px',
      overflow: 'hidden'
    }}>
      <div style={{ 
        background: 'var(--primary)',
        color: 'var(--background)',
        padding: '0.75rem 1rem',
        fontWeight: 'bold'
      }}>
        {title}
      </div>
      <div style={{ padding: '1rem' }}>
        {children}
      </div>
    </div>
  );
}

export default Lesson2Props;
