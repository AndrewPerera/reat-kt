import { useState } from 'react';

function Lesson6Lists() {
  return (
    <div className="lesson">
      <h2>📋 Lesson 6: Lists & Keys</h2>
      <p className="lesson-intro">
        Rendering lists of data is a common task in React. The <code>map()</code> method transforms arrays into lists of elements, and keys help React identify which items have changed.
      </p>

      <div className="concept">
        <h3>Rendering Lists with map()</h3>
        <p>
          Use JavaScript's <code>map()</code> method to transform an array of data into an array of JSX elements.
        </p>
        
        <div className="code-block">
          <code>{`function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry'];
  
  return (
    <ul>
      {fruits.map(fruit => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Simple List Demo</h4>
          <SimpleListDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Why Keys Matter</h3>
        <p>
          Keys help React identify which items have changed, been added, or removed. They should be unique among siblings.
        </p>
        
        <div className="code-block">
          <code>{`// ✅ Good: Unique, stable IDs
{users.map(user => (
  <UserCard key={user.id} user={user} />
))}

// ⚠️ Okay: Unique strings
{items.map(item => (
  <Item key={item.name} data={item} />
))}

// ❌ Avoid: Using index as key (can cause bugs with reordering)
{items.map((item, index) => (
  <Item key={index} data={item} />
))}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Key Rules</strong>
            <span>Keys must be unique among siblings, stable (don't change), and not generated during render (like Math.random()).</span>
          </div>
        </div>
      </div>

      <div className="concept">
        <h3>Lists of Objects</h3>
        <p>
          Usually you'll work with arrays of objects. Use a unique property (like <code>id</code>) as the key.
        </p>
        
        <div className="code-block">
          <code>{`function ProductList() {
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Phone', price: 699 },
    { id: 3, name: 'Tablet', price: 499 }
  ];
  
  return (
    <div className="products">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Object List Demo</h4>
          <ProductListDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Filtering Lists</h3>
        <p>
          Combine <code>filter()</code> with <code>map()</code> to show only certain items.
        </p>
        
        <div className="code-block">
          <code>{`function TaskList({ tasks, showCompleted }) {
  const visibleTasks = showCompleted 
    ? tasks 
    : tasks.filter(task => !task.completed);
  
  return (
    <ul>
      {visibleTasks.map(task => (
        <li key={task.id}>
          {task.completed ? '✅' : '⬜'} {task.title}
        </li>
      ))}
    </ul>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Filtering Demo</h4>
          <FilteringDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Adding and Removing Items</h3>
        <p>
          When modifying lists, always create new arrays (don't mutate the original).
        </p>
        
        <div className="code-block">
          <code>{`function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [nextId, setNextId] = useState(1);
  
  // Add item
  const addTodo = (text) => {
    setTodos([...todos, { id: nextId, text }]);
    setNextId(nextId + 1);
  };
  
  // Remove item
  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  // Toggle item
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, completed: !todo.completed }
        : todo
    ));
  };
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Interactive List Demo</h4>
          <InteractiveListDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Nested Lists</h3>
        <p>
          You can nest maps for multi-level data structures.
        </p>
        
        <div className="code-block">
          <code>{`function CategoryList({ categories }) {
  return (
    <div>
      {categories.map(category => (
        <div key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.items.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Nested List Demo</h4>
          <NestedListDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Empty Lists</h3>
        <p>
          Always handle the empty state gracefully.
        </p>
        
        <div className="code-block">
          <code>{`function ItemList({ items }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }
  
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`}</code>
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Use <code>map()</code> to transform arrays into JSX elements</li>
          <li>Always provide a unique <code>key</code> prop for list items</li>
          <li>Use stable IDs as keys, avoid array indices when possible</li>
          <li>Combine <code>filter()</code> and <code>map()</code> for filtered lists</li>
          <li>Create new arrays when adding/removing items (don't mutate)</li>
          <li>Handle empty lists with a fallback UI</li>
        </ul>
      </div>
    </div>
  );
}

function SimpleListDemo() {
  const fruits = ['🍎 Apple', '🍌 Banana', '🍒 Cherry', '🍇 Grape', '🍊 Orange'];
  
  return (
    <div className="card">
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {fruits.map(fruit => (
          <li 
            key={fruit}
            style={{ 
              padding: '0.5rem',
              background: 'var(--surface-light)',
              marginBottom: '0.25rem',
              borderRadius: '4px'
            }}
          >
            {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductListDemo() {
  const products = [
    { id: 1, name: 'Laptop', price: 999, emoji: '💻' },
    { id: 2, name: 'Phone', price: 699, emoji: '📱' },
    { id: 3, name: 'Tablet', price: 499, emoji: '📱' },
    { id: 4, name: 'Headphones', price: 199, emoji: '🎧' },
    { id: 5, name: 'Watch', price: 299, emoji: '⌚' },
  ];
  
  return (
    <div className="card">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem' }}>
        {products.map(product => (
          <div 
            key={product.id}
            style={{ 
              padding: '1rem',
              background: 'var(--surface-light)',
              borderRadius: '8px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{product.emoji}</div>
            <div style={{ fontWeight: 'bold' }}>{product.name}</div>
            <div style={{ color: 'var(--primary)' }}>${product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilteringDemo() {
  const [filter, setFilter] = useState('all');
  
  const tasks = [
    { id: 1, title: 'Learn React basics', completed: true },
    { id: 2, title: 'Build a todo app', completed: true },
    { id: 3, title: 'Master state management', completed: false },
    { id: 4, title: 'Learn testing', completed: false },
    { id: 5, title: 'Deploy an app', completed: false },
  ];
  
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'active') return !task.completed;
    return true;
  });
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {['all', 'active', 'completed'].map(f => (
          <button 
            key={f}
            className={`demo-button ${filter === f ? '' : 'secondary'}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTasks.map(task => (
          <li 
            key={task.id}
            style={{ 
              padding: '0.5rem',
              background: 'var(--surface-light)',
              marginBottom: '0.25rem',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: task.completed ? 0.6 : 1
            }}
          >
            <span>{task.completed ? '✅' : '⬜'}</span>
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </span>
          </li>
        ))}
      </ul>
      
      <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>
    </div>
  );
}

function InteractiveListDemo() {
  const [items, setItems] = useState([
    { id: 1, text: 'First item', completed: false },
    { id: 2, text: 'Second item', completed: true },
  ]);
  const [newItem, setNewItem] = useState('');
  const [nextId, setNextId] = useState(3);
  
  const addItem = () => {
    if (newItem.trim()) {
      setItems([...items, { id: nextId, text: newItem.trim(), completed: false }]);
      setNextId(nextId + 1);
      setNewItem('');
    }
  };
  
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          className="demo-input"
          value={newItem}
          onChange={e => setNewItem(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addItem()}
          placeholder="Add new item..."
          style={{ flex: 1 }}
        />
        <button className="demo-button" onClick={addItem}>Add</button>
      </div>
      
      {items.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
          No items yet. Add some!
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map(item => (
            <li 
              key={item.id}
              style={{ 
                padding: '0.5rem',
                background: 'var(--surface-light)',
                marginBottom: '0.25rem',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <input 
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleItem(item.id)}
              />
              <span style={{ 
                flex: 1,
                textDecoration: item.completed ? 'line-through' : 'none',
                opacity: item.completed ? 0.6 : 1
              }}>
                {item.text}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                id: {item.id}
              </span>
              <button 
                onClick={() => removeItem(item.id)}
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
      )}
    </div>
  );
}

function NestedListDemo() {
  const categories = [
    {
      id: 1,
      name: '🍎 Fruits',
      items: [
        { id: 'f1', name: 'Apple' },
        { id: 'f2', name: 'Banana' },
        { id: 'f3', name: 'Cherry' },
      ]
    },
    {
      id: 2,
      name: '🥕 Vegetables',
      items: [
        { id: 'v1', name: 'Carrot' },
        { id: 'v2', name: 'Broccoli' },
        { id: 'v3', name: 'Spinach' },
      ]
    },
    {
      id: 3,
      name: '🥛 Dairy',
      items: [
        { id: 'd1', name: 'Milk' },
        { id: 'd2', name: 'Cheese' },
        { id: 'd3', name: 'Yogurt' },
      ]
    },
  ];
  
  return (
    <div className="card">
      {categories.map(category => (
        <div key={category.id} style={{ marginBottom: '1rem' }}>
          <h4 style={{ marginBottom: '0.5rem' }}>{category.name}</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {category.items.map(item => (
              <span 
                key={item.id}
                style={{ 
                  padding: '0.25rem 0.75rem',
                  background: 'var(--surface-light)',
                  borderRadius: '16px',
                  fontSize: '0.9rem'
                }}
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Lesson6Lists;
