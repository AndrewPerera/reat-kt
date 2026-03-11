import { useState } from 'react';

function Lesson5Conditional() {
  return (
    <div className="lesson">
      <h2>❓ Lesson 5: Conditional Rendering</h2>
      <p className="lesson-intro">
        In React, you can render different content based on conditions. This lets you show, hide, or change components dynamically.
      </p>

      <div className="concept">
        <h3>Using if Statements</h3>
        <p>
          The most straightforward way to conditionally render is using regular JavaScript <code>if</code> statements.
        </p>
        
        <div className="code-block">
          <code>{`function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  }
  return <h1>Please sign in</h1>;
}

// Or with early return:
function Greeting({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <h1>Please sign in</h1>;
  }
  // Rest of the component for logged-in users
  return <h1>Welcome back!</h1>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>If Statement Demo</h4>
          <IfStatementDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Ternary Operator</h3>
        <p>
          For inline conditional rendering, the ternary operator <code>condition ? true : false</code> is very common.
        </p>
        
        <div className="code-block">
          <code>{`function StatusBadge({ isOnline }) {
  return (
    <span className={isOnline ? 'online' : 'offline'}>
      {isOnline ? '🟢 Online' : '🔴 Offline'}
    </span>
  );
}

// Nested ternaries (use sparingly!)
function Grade({ score }) {
  return (
    <p>
      Grade: {score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'F'}
    </p>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Ternary Operator Demo</h4>
          <TernaryDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Logical AND (&&)</h3>
        <p>
          Use <code>&&</code> when you want to render something or nothing. If the left side is truthy, the right side renders.
        </p>
        
        <div className="code-block">
          <code>{`function Notifications({ count }) {
  return (
    <div>
      <h1>Messages</h1>
      {count > 0 && (
        <span className="badge">{count} new</span>
      )}
    </div>
  );
}

// Multiple conditions
function Dashboard({ user }) {
  return (
    <div>
      {user.isAdmin && <AdminPanel />}
      {user.notifications.length > 0 && <NotificationList />}
      {user.isPremium && <PremiumFeatures />}
    </div>
  );
}`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">⚠️</span>
          <div className="key-point-text">
            <strong>Watch out for falsy values!</strong>
            <span><code>{'{count && <Badge />}'}</code> will render "0" if count is 0. Use <code>{'{count > 0 && <Badge />}'}</code> instead.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Logical AND Demo</h4>
          <LogicalAndDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Conditional Styling</h3>
        <p>
          You can also conditionally apply CSS classes or inline styles.
        </p>
        
        <div className="code-block">
          <code>{`function Button({ isPrimary, isDisabled }) {
  // Conditional class names
  const className = \`btn \${isPrimary ? 'btn-primary' : 'btn-secondary'}\`;
  
  // Conditional inline styles
  const style = {
    opacity: isDisabled ? 0.5 : 1,
    cursor: isDisabled ? 'not-allowed' : 'pointer'
  };

  return (
    <button className={className} style={style}>
      Click me
    </button>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Conditional Styling Demo</h4>
          <ConditionalStylingDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Rendering null</h3>
        <p>
          Returning <code>null</code> from a component renders nothing. This is useful for conditional visibility.
        </p>
        
        <div className="code-block">
          <code>{`function WarningBanner({ show, message }) {
  if (!show) {
    return null;  // Renders nothing
  }
  
  return (
    <div className="warning">
      ⚠️ {message}
    </div>
  );
}

// Usage:
<WarningBanner show={hasError} message="Something went wrong!" />`}</code>
        </div>

        <div className="demo-section">
          <h4>Rendering null Demo</h4>
          <NullDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Switch-like Patterns</h3>
        <p>
          For multiple conditions, you can use object lookups or separate the logic into variables.
        </p>
        
        <div className="code-block">
          <code>{`// Object lookup pattern
function StatusIcon({ status }) {
  const icons = {
    pending: '⏳',
    success: '✅',
    error: '❌',
    loading: '🔄'
  };
  
  return <span>{icons[status] || '❓'}</span>;
}

// Or extract to a variable
function Content({ page }) {
  let content;
  
  if (page === 'home') {
    content = <HomePage />;
  } else if (page === 'about') {
    content = <AboutPage />;
  } else {
    content = <NotFoundPage />;
  }
  
  return <main>{content}</main>;
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Status Display Demo</h4>
          <StatusDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Use <code>if</code> statements for complex conditions or early returns</li>
          <li>Use ternary <code>? :</code> for inline true/false rendering</li>
          <li>Use <code>&&</code> for rendering something or nothing</li>
          <li>Beware of falsy values (0, '') with <code>&&</code></li>
          <li>Return <code>null</code> to render nothing</li>
          <li>Use object lookups for switch-like scenarios</li>
        </ul>
      </div>
    </div>
  );
}

function IfStatementDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  return (
    <div className="card">
      <div style={{ 
        padding: '1rem',
        background: isLoggedIn ? 'var(--success)' : 'var(--surface-light)',
        color: isLoggedIn ? 'white' : 'var(--text)',
        borderRadius: '8px',
        marginBottom: '1rem',
        textAlign: 'center'
      }}>
        {isLoggedIn ? (
          <div>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>👋 Welcome back, User!</p>
            <p style={{ opacity: 0.8 }}>You have 3 new notifications</p>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>🔒 Please sign in</p>
            <p style={{ opacity: 0.8 }}>Sign in to access your account</p>
          </div>
        )}
      </div>
      <button 
        className="demo-button"
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? 'Sign Out' : 'Sign In'}
      </button>
    </div>
  );
}

function TernaryDemo() {
  const [isOnline, setIsOnline] = useState(true);
  const [score, setScore] = useState(85);
  
  const getGrade = (s) => s >= 90 ? 'A' : s >= 80 ? 'B' : s >= 70 ? 'C' : s >= 60 ? 'D' : 'F';
  
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <span style={{ 
          padding: '0.5rem 1rem',
          borderRadius: '20px',
          background: isOnline ? 'var(--success)' : 'var(--error)',
          color: 'white'
        }}>
          {isOnline ? '🟢 Online' : '🔴 Offline'}
        </span>
        <button 
          className="demo-button secondary"
          onClick={() => setIsOnline(!isOnline)}
        >
          Toggle Status
        </button>
      </div>
      
      <div style={{ marginTop: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          Score: {score}
        </label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={score}
          onChange={e => setScore(Number(e.target.value))}
          style={{ width: '100%' }}
        />
        <div style={{ 
          marginTop: '0.5rem',
          fontSize: '2rem',
          textAlign: 'center'
        }}>
          Grade: <span style={{ 
            color: score >= 70 ? 'var(--success)' : 'var(--error)'
          }}>{getGrade(score)}</span>
        </div>
      </div>
    </div>
  );
}

function LogicalAndDemo() {
  const [notifications, setNotifications] = useState(3);
  const [showBanner, setShowBanner] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <button 
          className="demo-button secondary"
          onClick={() => setNotifications(n => Math.max(0, n - 1))}
        >
          Clear Notification
        </button>
        <button 
          className="demo-button secondary"
          onClick={() => setNotifications(n => n + 1)}
        >
          Add Notification
        </button>
        <button 
          className="demo-button secondary"
          onClick={() => setShowBanner(!showBanner)}
        >
          Toggle Banner
        </button>
        <button 
          className="demo-button secondary"
          onClick={() => setIsPremium(!isPremium)}
        >
          Toggle Premium
        </button>
      </div>
      
      <div style={{ background: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
        {showBanner && (
          <div style={{ 
            background: 'var(--primary)', 
            color: 'var(--background)',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            marginBottom: '0.5rem'
          }}>
            📢 Welcome Banner (shows when showBanner is true)
          </div>
        )}
        
        {notifications > 0 && (
          <div style={{ 
            background: 'var(--error)', 
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            marginBottom: '0.5rem'
          }}>
            🔔 {notifications} new notification{notifications !== 1 ? 's' : ''}
          </div>
        )}
        
        {isPremium && (
          <div style={{ 
            background: 'var(--warning)', 
            color: 'var(--background)',
            padding: '0.5rem 1rem',
            borderRadius: '4px'
          }}>
            ⭐ Premium Features Unlocked!
          </div>
        )}
        
        {!showBanner && notifications === 0 && !isPremium && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
            Nothing to show (all conditions are false)
          </p>
        )}
      </div>
    </div>
  );
}

function ConditionalStylingDemo() {
  const [isPrimary, setIsPrimary] = useState(true);
  const [isLarge, setIsLarge] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" checked={isPrimary} onChange={e => setIsPrimary(e.target.checked)} />
          Primary
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} />
          Large
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" checked={isDisabled} onChange={e => setIsDisabled(e.target.checked)} />
          Disabled
        </label>
      </div>
      
      <button
        disabled={isDisabled}
        style={{
          padding: isLarge ? '1rem 2rem' : '0.5rem 1rem',
          fontSize: isLarge ? '1.2rem' : '1rem',
          background: isPrimary ? 'var(--primary)' : 'var(--surface-light)',
          color: isPrimary ? 'var(--background)' : 'var(--text)',
          border: isPrimary ? 'none' : '1px solid var(--border)',
          borderRadius: '8px',
          opacity: isDisabled ? 0.5 : 1,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s'
        }}
      >
        Styled Button
      </button>
    </div>
  );
}

function NullDemo() {
  const [showWarning, setShowWarning] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <button className="demo-button secondary" onClick={() => setShowWarning(!showWarning)}>
          Toggle Warning
        </button>
        <button className="demo-button secondary" onClick={() => setShowError(!showError)}>
          Toggle Error
        </button>
        <button className="demo-button secondary" onClick={() => setShowSuccess(!showSuccess)}>
          Toggle Success
        </button>
      </div>
      
      <div style={{ minHeight: '100px' }}>
        <Banner type="warning" show={showWarning} message="This is a warning message!" />
        <Banner type="error" show={showError} message="This is an error message!" />
        <Banner type="success" show={showSuccess} message="This is a success message!" />
        
        {!showWarning && !showError && !showSuccess && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
            No banners showing (all return null)
          </p>
        )}
      </div>
    </div>
  );
}

function Banner({ type, show, message }) {
  if (!show) return null;
  
  const colors = {
    warning: 'var(--warning)',
    error: 'var(--error)',
    success: 'var(--success)'
  };
  
  const icons = {
    warning: '⚠️',
    error: '❌',
    success: '✅'
  };
  
  return (
    <div style={{
      background: colors[type],
      color: type === 'warning' ? 'var(--background)' : 'white',
      padding: '0.75rem 1rem',
      borderRadius: '8px',
      marginBottom: '0.5rem'
    }}>
      {icons[type]} {message}
    </div>
  );
}

function StatusDemo() {
  const [status, setStatus] = useState('idle');
  
  const statusConfig = {
    idle: { icon: '⏸️', text: 'Idle', color: 'var(--text-muted)' },
    pending: { icon: '⏳', text: 'Pending...', color: 'var(--warning)' },
    loading: { icon: '🔄', text: 'Loading...', color: 'var(--primary)' },
    success: { icon: '✅', text: 'Success!', color: 'var(--success)' },
    error: { icon: '❌', text: 'Error!', color: 'var(--error)' }
  };
  
  const current = statusConfig[status];
  
  return (
    <div className="card">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {Object.keys(statusConfig).map(s => (
          <button 
            key={s}
            className={`demo-button ${status === s ? '' : 'secondary'}`}
            onClick={() => setStatus(s)}
          >
            {s}
          </button>
        ))}
      </div>
      
      <div style={{ 
        padding: '2rem',
        textAlign: 'center',
        background: 'var(--surface-light)',
        borderRadius: '8px'
      }}>
        <span style={{ fontSize: '3rem' }}>{current.icon}</span>
        <p style={{ 
          marginTop: '0.5rem',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: current.color
        }}>
          {current.text}
        </p>
      </div>
    </div>
  );
}

export default Lesson5Conditional;
