import { useState } from 'react';

function Lesson4Events() {
  return (
    <div className="lesson">
      <h2>👆 Lesson 4: Event Handling</h2>
      <p className="lesson-intro">
        React lets you add event handlers to respond to user interactions like clicks, typing, hovering, and more.
      </p>

      <div className="concept">
        <h3>Basic Event Handling</h3>
        <p>
          Event handlers in React are passed as props to JSX elements. They're camelCased (e.g., <code>onClick</code>, not <code>onclick</code>).
        </p>
        
        <div className="code-block">
          <code>{`function Button() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}

// Or inline:
<button onClick={() => alert('Clicked!')}>
  Click me
</button>`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Pass the function, don't call it!</strong>
            <span><code>onClick={'{handleClick}'}</code> is correct. <code>onClick={'{handleClick()}'}</code> would call it immediately on render!</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Click Events Demo</h4>
          <ClickDemo />
        </div>
      </div>

      <div className="concept">
        <h3>The Event Object</h3>
        <p>
          Event handlers receive a synthetic event object with useful information about the event.
        </p>
        
        <div className="code-block">
          <code>{`function Input() {
  const handleChange = (event) => {
    console.log('Value:', event.target.value);
    console.log('Input name:', event.target.name);
  };

  return (
    <input 
      name="username"
      onChange={handleChange} 
    />
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Event Object Demo</h4>
          <EventObjectDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Common Events</h3>
        <p>
          React supports all standard DOM events. Here are some commonly used ones:
        </p>
        
        <div className="code-block">
          <code>{`// Mouse events
onClick      // Click
onDoubleClick // Double-click
onMouseEnter // Mouse enters element
onMouseLeave // Mouse leaves element

// Keyboard events  
onKeyDown    // Key pressed
onKeyUp      // Key released

// Form events
onChange     // Input value changes
onSubmit     // Form submitted
onFocus      // Input focused
onBlur       // Input loses focus

// Other
onScroll     // Element scrolled
onLoad       // Resource loaded
onError      // Error occurred`}</code>
        </div>

        <div className="demo-section">
          <h4>Multiple Events Demo</h4>
          <MultipleEventsDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Passing Arguments to Handlers</h3>
        <p>
          To pass custom arguments to event handlers, wrap them in an arrow function.
        </p>
        
        <div className="code-block">
          <code>{`function ItemList() {
  const handleDelete = (itemId) => {
    console.log('Deleting item:', itemId);
  };

  return (
    <div>
      <button onClick={() => handleDelete(1)}>Delete Item 1</button>
      <button onClick={() => handleDelete(2)}>Delete Item 2</button>
      <button onClick={() => handleDelete(3)}>Delete Item 3</button>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Passing Arguments Demo</h4>
          <ArgumentsDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Preventing Default Behavior</h3>
        <p>
          Use <code>event.preventDefault()</code> to stop default browser behavior (like form submission or link navigation).
        </p>
        
        <div className="code-block">
          <code>{`function Form() {
  const handleSubmit = (event) => {
    event.preventDefault();  // Stop page refresh
    console.log('Form submitted!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Enter text" />
      <button type="submit">Submit</button>
    </form>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Prevent Default Demo</h4>
          <PreventDefaultDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Event Propagation</h3>
        <p>
          Events bubble up through the DOM. Use <code>event.stopPropagation()</code> to prevent this.
        </p>
        
        <div className="code-block">
          <code>{`function Card() {
  const handleCardClick = () => console.log('Card clicked');
  const handleButtonClick = (e) => {
    e.stopPropagation();  // Don't trigger card click
    console.log('Button clicked');
  };

  return (
    <div onClick={handleCardClick}>
      <button onClick={handleButtonClick}>
        Click me (won't trigger card click)
      </button>
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Event Propagation Demo</h4>
          <PropagationDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Event handler names are camelCased: <code>onClick</code>, <code>onChange</code>, etc.</li>
          <li>Pass functions to handlers, don't call them: <code>onClick={'{fn}'}</code> not <code>onClick={'{fn()}'}</code></li>
          <li>Event handlers receive a synthetic event object</li>
          <li>Use arrow functions to pass custom arguments</li>
          <li><code>event.preventDefault()</code> stops default browser behavior</li>
          <li><code>event.stopPropagation()</code> stops event bubbling</li>
        </ul>
      </div>
    </div>
  );
}

function ClickDemo() {
  const [clickCount, setClickCount] = useState(0);
  const [lastAction, setLastAction] = useState('None');
  
  const handleClick = () => {
    setClickCount(c => c + 1);
    setLastAction('Single click');
  };
  
  const handleDoubleClick = () => {
    setLastAction('Double click');
  };
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button 
          className="demo-button"
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
        >
          Click or Double-click me
        </button>
      </div>
      <div className="demo-output">
        Click count: {clickCount}<br/>
        Last action: {lastAction}
      </div>
    </div>
  );
}

function EventObjectDemo() {
  const [eventInfo, setEventInfo] = useState({ value: '', type: '', key: '' });
  
  return (
    <div className="card">
      <input 
        className="demo-input"
        placeholder="Type something..."
        onChange={(e) => setEventInfo({ 
          value: e.target.value, 
          type: e.type,
          key: ''
        })}
        onKeyDown={(e) => setEventInfo(prev => ({
          ...prev,
          key: e.key
        }))}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <div className="demo-output">
        <strong>Event Info:</strong><br/>
        event.target.value: "{eventInfo.value}"<br/>
        event.type: "{eventInfo.type}"<br/>
        Last key pressed: "{eventInfo.key}"
      </div>
    </div>
  );
}

function MultipleEventsDemo() {
  const [status, setStatus] = useState('Waiting for interaction...');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <div className="card">
      <div 
        style={{ 
          padding: '1rem',
          background: isHovered ? 'var(--primary)' : 'var(--surface-light)',
          color: isHovered ? 'var(--background)' : 'var(--text)',
          borderRadius: '8px',
          marginBottom: '1rem',
          transition: 'all 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={() => { setIsHovered(true); setStatus('Mouse entered!'); }}
        onMouseLeave={() => { setIsHovered(false); setStatus('Mouse left!'); }}
        onClick={() => setStatus('Clicked!')}
      >
        Hover over me, or click me!
      </div>
      
      <input 
        className="demo-input"
        placeholder="Focus me..."
        onFocus={() => { setIsFocused(true); setStatus('Input focused!'); }}
        onBlur={() => { setIsFocused(false); setStatus('Input blurred!'); }}
        onKeyDown={(e) => setStatus(`Key pressed: ${e.key}`)}
        style={{ 
          width: '100%',
          marginBottom: '1rem',
          borderColor: isFocused ? 'var(--primary)' : undefined
        }}
      />
      
      <div className="demo-output">
        Status: {status}
      </div>
    </div>
  );
}

function ArgumentsDemo() {
  const [selectedItem, setSelectedItem] = useState(null);
  const items = ['Apple', 'Banana', 'Cherry', 'Date'];
  
  const handleSelect = (item, index) => {
    setSelectedItem({ item, index });
  };
  
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {items.map((item, index) => (
          <button 
            key={item}
            className="demo-button secondary"
            onClick={() => handleSelect(item, index)}
            style={{
              background: selectedItem?.item === item ? 'var(--primary)' : undefined,
              color: selectedItem?.item === item ? 'var(--background)' : undefined
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="demo-output">
        {selectedItem 
          ? `Selected: ${selectedItem.item} (index: ${selectedItem.index})`
          : 'Click an item to select it'
        }
      </div>
    </div>
  );
}

function PreventDefaultDemo() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages([...messages, input]);
      setInput('');
    }
  };
  
  return (
    <div className="card">
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          className="demo-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type and press Enter (no page refresh!)"
          style={{ flex: 1 }}
        />
        <button type="submit" className="demo-button">Send</button>
      </form>
      <div className="demo-output">
        <strong>Messages (page didn't refresh!):</strong><br/>
        {messages.length === 0 
          ? 'No messages yet'
          : messages.map((msg, i) => <div key={i}>• {msg}</div>)
        }
      </div>
    </div>
  );
}

function PropagationDemo() {
  const [log, setLog] = useState([]);
  
  const addLog = (message) => {
    setLog(prev => [...prev.slice(-4), message]);
  };
  
  const handleOuterClick = () => addLog('Outer div clicked');
  const handleInnerClick = () => addLog('Inner div clicked');
  const handleButtonClick = (e) => {
    e.stopPropagation();
    addLog('Button clicked (stopPropagation)');
  };
  
  return (
    <div className="card">
      <div 
        onClick={handleOuterClick}
        style={{ 
          padding: '1rem',
          background: 'var(--surface-light)',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        <p style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Outer (click me)</p>
        <div 
          onClick={handleInnerClick}
          style={{ 
            padding: '1rem',
            background: 'var(--code-bg)',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          <p style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Inner (click me)</p>
          <button className="demo-button" onClick={handleButtonClick}>
            Button (stopPropagation)
          </button>
        </div>
      </div>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Event Log:</strong><br/>
        {log.length === 0 ? 'Click elements above...' : log.map((l, i) => <div key={i}>• {l}</div>)}
      </div>
    </div>
  );
}

export default Lesson4Events;
