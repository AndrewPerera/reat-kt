import { useReducer, useState } from 'react';

function Lesson9UseReducer() {
  return (
    <div className="lesson">
      <h2>🔀 Lesson 9: useReducer</h2>
      <p className="lesson-intro">
        <code>useReducer</code> is an alternative to <code>useState</code> for managing complex state logic. 
        It's especially useful when the next state depends on the previous one, or when you have multiple related state values.
      </p>

      <div className="concept">
        <h3>Why useReducer?</h3>
        <p>
          While <code>useState</code> is great for simple state, it can become messy when state updates
          are complex or involve multiple sub-values. <code>useReducer</code> centralizes update logic
          in a single "reducer" function, inspired by the Redux pattern.
        </p>
        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Think of useReducer as useState's more structured sibling</strong>
            <span>Instead of calling <code>setState(newValue)</code>, you dispatch an action describing <em>what happened</em>, and the reducer decides <em>how</em> the state changes.</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Basic Syntax</h3>
        <p>
          <code>useReducer</code> takes a reducer function and an initial state, and returns the current state plus a dispatch function.
        </p>

        <div className="code-block">
          <code>{`import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>−</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Counter with useReducer</h4>
          <CounterDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Actions with Payloads</h3>
        <p>
          Actions can carry extra data via a <code>payload</code> property. The reducer uses it
          to compute the new state.
        </p>

        <div className="code-block">
          <code>{`function reducer(state, action) {
  switch (action.type) {
    case 'add_todo':
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          done: false,
        }],
      };
    case 'toggle_todo':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, done: !todo.done }
            : todo
        ),
      };
    case 'delete_todo':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload),
      };
    default:
      return state;
  }
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Todo List with useReducer</h4>
          <TodoReducerDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Complex State with Multiple Fields</h3>
        <p>
          <code>useReducer</code> really shines when you have several pieces of related state that
          need to be updated together or in response to different actions.
        </p>

        <div className="code-block">
          <code>{`const initialState = {
  status: 'idle',   // 'idle' | 'loading' | 'success' | 'error'
  data: null,
  error: null,
};

function fetchReducer(state, action) {
  switch (action.type) {
    case 'fetch_start':
      return { ...state, status: 'loading', error: null };
    case 'fetch_success':
      return { status: 'success', data: action.payload, error: null };
    case 'fetch_error':
      return { status: 'error', data: null, error: action.payload };
    default:
      return state;
  }
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Fetch State Machine Demo</h4>
          <FetchReducerDemo />
        </div>
      </div>

      <div className="concept">
        <h3>useState vs useReducer</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{
            padding: '1rem',
            background: 'var(--surface-light)',
            borderRadius: '8px'
          }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>useState</h4>
            <ul className="styled-list">
              <li>Simple values (string, number, boolean)</li>
              <li>Independent state updates</li>
              <li>Few state transitions</li>
              <li>Quick prototyping</li>
            </ul>
          </div>
          <div style={{
            padding: '1rem',
            background: 'var(--surface-light)',
            borderRadius: '8px'
          }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>useReducer</h4>
            <ul className="styled-list">
              <li>Objects or arrays with complex updates</li>
              <li>Related state that changes together</li>
              <li>Many possible state transitions</li>
              <li>State logic you want to test separately</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li><code>useReducer(reducer, initialState)</code> returns <code>[state, dispatch]</code></li>
          <li>The reducer is a pure function: <code>(state, action) =&gt; newState</code></li>
          <li>Dispatch an action object describing what happened, not how state should change</li>
          <li>Great for complex state, state machines, or when next state depends on previous</li>
          <li>Reducer functions are easy to test in isolation</li>
        </ul>
      </div>
    </div>
  );
}

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    case 'set':
      return { count: action.payload };
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function CounterDemo() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  const [step, setStep] = useState(1);

  return (
    <div className="card">
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          {state.count}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="demo-button" onClick={() => dispatch({ type: 'decrement' })}>
          − 1
        </button>
        <button className="demo-button" onClick={() => dispatch({ type: 'increment' })}>
          + 1
        </button>
        <button className="demo-button secondary" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
        <button className="demo-button secondary" onClick={() => dispatch({ type: 'set', payload: step })}>
          Set to {step}
        </button>
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'center' }}>
        <label style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Set value:{' '}
          <input
            className="demo-input"
            type="number"
            value={step}
            onChange={e => setStep(Number(e.target.value))}
            style={{ width: '80px' }}
          />
        </label>
      </div>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Dispatched actions:</strong> increment, decrement, reset, set
      </div>
    </div>
  );
}

function todoReducer(state, action) {
  switch (action.type) {
    case 'add':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.payload, done: false }],
      };
    case 'toggle':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        ),
      };
    case 'delete':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload),
      };
    case 'clear_completed':
      return {
        ...state,
        todos: state.todos.filter(t => !t.done),
      };
    default:
      return state;
  }
}

function TodoReducerDemo() {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: [
      { id: 1, text: 'Learn useReducer', done: false },
      { id: 2, text: 'Build a demo', done: true },
    ],
  });
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: 'add', payload: text.trim() });
      setText('');
    }
  };

  const remaining = state.todos.filter(t => !t.done).length;

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          className="demo-input"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a todo..."
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          style={{ flex: 1 }}
        />
        <button className="demo-button" onClick={handleAdd}>Add</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {state.todos.map(todo => (
          <li key={todo.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.5rem',
            background: 'var(--surface-light)',
            marginBottom: '0.5rem',
            borderRadius: '4px',
          }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              textDecoration: todo.done ? 'line-through' : 'none',
              opacity: todo.done ? 0.6 : 1,
            }}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => dispatch({ type: 'toggle', payload: todo.id })}
              />
              {todo.text}
            </label>
            <button
              onClick={() => dispatch({ type: 'delete', payload: todo.id })}
              style={{
                background: 'var(--error)',
                color: 'white',
                border: 'none',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '0.5rem',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
      }}>
        <span>{remaining} remaining</span>
        <button
          className="demo-button secondary"
          onClick={() => dispatch({ type: 'clear_completed' })}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}
        >
          Clear completed
        </button>
      </div>
    </div>
  );
}

function fetchReducer(state, action) {
  switch (action.type) {
    case 'fetch_start':
      return { ...state, status: 'loading', error: null };
    case 'fetch_success':
      return { status: 'success', data: action.payload, error: null };
    case 'fetch_error':
      return { status: 'error', data: null, error: action.payload };
    case 'reset':
      return { status: 'idle', data: null, error: null };
    default:
      return state;
  }
}

function FetchReducerDemo() {
  const [state, dispatch] = useReducer(fetchReducer, {
    status: 'idle',
    data: null,
    error: null,
  });

  const simulateFetch = (shouldFail) => {
    dispatch({ type: 'fetch_start' });
    setTimeout(() => {
      if (shouldFail) {
        dispatch({ type: 'fetch_error', payload: 'Network request failed (404)' });
      } else {
        dispatch({
          type: 'fetch_success',
          payload: { user: 'Alice', role: 'Developer', team: 'Frontend' },
        });
      }
    }, 1200);
  };

  const statusColors = {
    idle: 'var(--text-muted)',
    loading: 'var(--warning)',
    success: 'var(--success)',
    error: 'var(--error)',
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button className="demo-button" onClick={() => simulateFetch(false)}>
          Fetch (success)
        </button>
        <button className="demo-button secondary" onClick={() => simulateFetch(true)}>
          Fetch (error)
        </button>
        <button className="demo-button secondary" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </div>
      <div style={{
        padding: '1rem',
        background: 'var(--surface-light)',
        borderRadius: '8px',
        minHeight: '80px',
      }}>
        <div style={{ marginBottom: '0.5rem' }}>
          Status: <strong style={{ color: statusColors[state.status] }}>{state.status}</strong>
        </div>
        {state.status === 'loading' && <div>🔄 Loading...</div>}
        {state.status === 'success' && (
          <div>
            <div>👤 {state.data.user}</div>
            <div>💼 {state.data.role}</div>
            <div>👥 {state.data.team}</div>
          </div>
        )}
        {state.status === 'error' && (
          <div style={{ color: 'var(--error)' }}>❌ {state.error}</div>
        )}
      </div>
    </div>
  );
}

export default Lesson9UseReducer;
