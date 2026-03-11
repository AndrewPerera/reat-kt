import { useState } from 'react';

function Lesson3State() {
  return (
    <div className="lesson">
      <h2>🔄 Lesson 3: State (useState)</h2>
      <p className="lesson-intro">
        State is data that changes over time and causes your component to re-render. The <code>useState</code> hook lets you add state to your components.
      </p>

      <div className="concept">
        <h3>What is State?</h3>
        <p>
          Unlike props (which come from parent components), state is data that a component manages internally. 
          When state changes, React automatically re-renders the component to reflect those changes.
        </p>
        
        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Props vs State</strong>
            <span>Props are passed in from outside (read-only). State is managed inside the component (can be changed).</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Using useState</h3>
        <p>
          The <code>useState</code> hook returns an array with two elements: the current state value and a function to update it.
        </p>
        
        <div className="code-block">
          <code>{`import { useState } from 'react';

function Counter() {
  // Declare a state variable called "count"
  // useState(0) sets the initial value to 0
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Simple Counter Demo</h4>
          <SimpleCounter />
        </div>
      </div>

      <div className="concept">
        <h3>State Updates Trigger Re-renders</h3>
        <p>
          When you call the setter function (like <code>setCount</code>), React re-renders the component with the new value.
        </p>
        
        <div className="code-block">
          <code>{`function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button onClick={() => setIsOn(!isOn)}>
      {isOn ? '🌞 ON' : '🌙 OFF'}
    </button>
  );
}
// Each click: isOn changes → component re-renders → new text shows`}</code>
        </div>

        <div className="demo-section">
          <h4>Toggle Demo</h4>
          <Toggle />
        </div>
      </div>

      <div className="concept">
        <h3>Multiple State Variables</h3>
        <p>
          You can use <code>useState</code> multiple times in a component to manage different pieces of state.
        </p>
        
        <div className="code-block">
          <code>{`function UserForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(0);
  const [isStudent, setIsStudent] = useState(false);

  return (
    <div>
      <input 
        value={name} 
        onChange={e => setName(e.target.value)} 
      />
      <input 
        type="number" 
        value={age} 
        onChange={e => setAge(Number(e.target.value))} 
      />
      <label>
        <input 
          type="checkbox" 
          checked={isStudent}
          onChange={e => setIsStudent(e.target.checked)}
        />
        Student
      </label>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Multiple State Variables Demo</h4>
          <MultiStateDemo />
        </div>
      </div>

      <div className="concept">
        <h3>State with Objects</h3>
        <p>
          State can hold any JavaScript value, including objects. But remember: when updating objects, 
          you must create a new object (don't mutate the existing one).
        </p>
        
        <div className="code-block">
          <code>{`function Profile() {
  const [user, setUser] = useState({
    name: 'Alice',
    email: 'alice@example.com'
  });

  const updateName = (newName) => {
    // ✅ Create a new object with spread operator
    setUser({ ...user, name: newName });
  };

  // ❌ WRONG: Don't mutate directly!
  // user.name = 'Bob';  
  // setUser(user);
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Always create new objects/arrays when updating state</strong>
            <span>Use spread operator <code>{'{...obj}'}</code> for objects and <code>[...arr]</code> for arrays.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Object State Demo</h4>
          <ObjectStateDemo />
        </div>
      </div>

      <div className="concept">
        <h3>State with Arrays</h3>
        <p>
          Same rule applies to arrays - always create a new array instead of mutating.
        </p>
        
        <div className="code-block">
          <code>{`function TodoList() {
  const [todos, setTodos] = useState(['Learn React']);

  const addTodo = (text) => {
    setTodos([...todos, text]);  // Add to end
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));  // Remove by index
  };

  const updateTodo = (index, newText) => {
    setTodos(todos.map((todo, i) => 
      i === index ? newText : todo
    ));  // Update specific item
  };
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Array State Demo - Todo List</h4>
          <TodoListDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useState</code> returns <code>[currentValue, setterFunction]</code></li>
          <li>Calling the setter function triggers a re-render</li>
          <li>State is local to each component instance</li>
          <li>You can have multiple state variables in one component</li>
          <li>Never mutate state directly - always create new values</li>
          <li>Use spread operator for updating objects and arrays</li>
        </ul>
      </div>
    </div>
  );
}

function SimpleCounter() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <span style={{ fontSize: '2rem', fontWeight: 'bold', minWidth: '60px', textAlign: 'center' }}>
        {count}
      </span>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="demo-button" onClick={() => setCount(count - 1)}>−</button>
        <button className="demo-button" onClick={() => setCount(count + 1)}>+</button>
        <button className="demo-button secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

function Toggle() {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <div className="card">
      <button 
        className="demo-button"
        onClick={() => setIsOn(!isOn)}
        style={{ 
          background: isOn ? 'var(--success)' : 'var(--surface-light)',
          color: isOn ? 'white' : 'var(--text)',
          border: '1px solid var(--border)',
          minWidth: '120px'
        }}
      >
        {isOn ? '🌞 ON' : '🌙 OFF'}
      </button>
      <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Current state: <code>{isOn.toString()}</code>
      </p>
    </div>
  );
}

function MultiStateDemo() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(25);
  const [isStudent, setIsStudent] = useState(false);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Name:</label>
          <input 
            className="demo-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Age:</label>
          <input 
            className="demo-input"
            type="number"
            value={age}
            onChange={e => setAge(Number(e.target.value))}
            style={{ width: '100px' }}
          />
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input 
            type="checkbox"
            checked={isStudent}
            onChange={e => setIsStudent(e.target.checked)}
          />
          <span>I'm a student</span>
        </label>
      </div>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Current State:</strong><br/>
        name: "{name}"<br/>
        age: {age}<br/>
        isStudent: {isStudent.toString()}
      </div>
    </div>
  );
}

function ObjectStateDemo() {
  const [user, setUser] = useState({
    name: 'Alice',
    email: 'alice@example.com',
    theme: 'dark'
  });
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Name:</label>
          <input 
            className="demo-input"
            value={user.name}
            onChange={e => setUser({ ...user, name: e.target.value })}
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Email:</label>
          <input 
            className="demo-input"
            value={user.email}
            onChange={e => setUser({ ...user, email: e.target.value })}
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Theme:</label>
          <select 
            className="demo-input"
            value={user.theme}
            onChange={e => setUser({ ...user, theme: e.target.value })}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="system">System</option>
          </select>
        </div>
      </div>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>User Object:</strong><br/>
        {JSON.stringify(user, null, 2)}
      </div>
    </div>
  );
}

function TodoListDemo() {
  const [todos, setTodos] = useState(['Learn React', 'Build something cool']);
  const [newTodo, setNewTodo] = useState('');
  
  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, newTodo.trim()]);
      setNewTodo('');
    }
  };
  
  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          className="demo-input"
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          placeholder="Add a new todo"
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          style={{ flex: 1 }}
        />
        <button className="demo-button" onClick={addTodo}>Add</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, index) => (
          <li 
            key={index}
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.5rem',
              background: 'var(--surface-light)',
              marginBottom: '0.5rem',
              borderRadius: '4px'
            }}
          >
            <span>{todo}</span>
            <button 
              onClick={() => removeTodo(index)}
              style={{ 
                background: 'var(--error)',
                color: 'white',
                border: 'none',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No todos yet!</p>
      )}
    </div>
  );
}

export default Lesson3State;
