import { useState } from 'react';

function Lesson8Forms() {
  return (
    <div className="lesson">
      <h2>📝 Lesson 8: Forms</h2>
      <p className="lesson-intro">
        Forms in React work differently than traditional HTML forms. React uses "controlled components" where form data is handled by React state.
      </p>

      <div className="concept">
        <h3>Controlled Components</h3>
        <p>
          A controlled component is a form element whose value is controlled by React state. 
          The state becomes the "single source of truth" for the input.
        </p>
        
        <div className="code-block">
          <code>{`function ControlledInput() {
  const [value, setValue] = useState('');
  
  return (
    <input 
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

// The input value is always determined by state
// onChange updates the state
// React re-renders with new value`}</code>
        </div>

        <div className="key-point">
          <span className="key-point-icon">💡</span>
          <div className="key-point-text">
            <strong>Why controlled components?</strong>
            <span>They give you full control over the input: validation, formatting, conditional disabling, and easy access to the value.</span>
          </div>
        </div>

        <div className="demo-section">
          <h4>Controlled Input Demo</h4>
          <ControlledInputDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Different Input Types</h3>
        <p>
          Different form elements are controlled slightly differently.
        </p>
        
        <div className="code-block">
          <code>{`// Text input
<input 
  type="text" 
  value={text} 
  onChange={e => setText(e.target.value)} 
/>

// Number input
<input 
  type="number" 
  value={age} 
  onChange={e => setAge(Number(e.target.value))} 
/>

// Checkbox
<input 
  type="checkbox" 
  checked={isChecked} 
  onChange={e => setIsChecked(e.target.checked)} 
/>

// Radio buttons
<input 
  type="radio" 
  value="option1"
  checked={selected === 'option1'} 
  onChange={e => setSelected(e.target.value)} 
/>

// Select dropdown
<select value={choice} onChange={e => setChoice(e.target.value)}>
  <option value="a">Option A</option>
  <option value="b">Option B</option>
</select>

// Textarea
<textarea 
  value={message} 
  onChange={e => setMessage(e.target.value)} 
/>`}</code>
        </div>

        <div className="demo-section">
          <h4>Different Input Types Demo</h4>
          <InputTypesDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Handling Form Submission</h3>
        <p>
          Use <code>onSubmit</code> on the form element and <code>preventDefault()</code> to handle submission in React.
        </p>
        
        <div className="code-block">
          <code>{`function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page refresh
    
    // Handle form data
    console.log('Submitting:', { email, password });
    
    // Send to API, validate, etc.
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input 
        type="password" 
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Form Submission Demo</h4>
          <FormSubmissionDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Form Validation</h3>
        <p>
          With controlled components, you can validate input in real-time.
        </p>
        
        <div className="code-block">
          <code>{`function ValidatedForm() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  
  const validateEmail = (value) => {
    if (!value) return 'Email is required';
    if (!value.includes('@')) return 'Invalid email format';
    return '';
  };
  
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setErrors({ ...errors, email: validateEmail(value) });
  };
  
  return (
    <div>
      <input 
        value={email}
        onChange={handleEmailChange}
        className={errors.email ? 'error' : ''}
      />
      {errors.email && <span className="error">{errors.email}</span>}
    </div>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Validation Demo</h4>
          <ValidationDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Multiple Inputs with Single Handler</h3>
        <p>
          Use the input's <code>name</code> attribute to handle multiple inputs with one handler.
        </p>
        
        <div className="code-block">
          <code>{`function Form() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <form>
      <input name="firstName" value={formData.firstName} onChange={handleChange} />
      <input name="lastName" value={formData.lastName} onChange={handleChange} />
      <input name="email" value={formData.email} onChange={handleChange} />
    </form>
  );
}`}</code>
        </div>

        <div className="demo-section">
          <h4>Multi-Input Handler Demo</h4>
          <MultiInputDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Complete Form Example</h3>
        <div className="demo-section">
          <h4>Registration Form Demo</h4>
          <CompleteFormDemo />
        </div>
      </div>

      <div className="concept">
        <h3>Key Takeaways</h3>
        <ul className="styled-list">
          <li>Use <code>value</code> and <code>onChange</code> for controlled inputs</li>
          <li>Checkboxes use <code>checked</code> instead of <code>value</code></li>
          <li>Always use <code>e.preventDefault()</code> in form submit handlers</li>
          <li>Validate inputs in real-time using state</li>
          <li>Use <code>name</code> attribute to handle multiple inputs with one handler</li>
          <li>Form state can be an object for complex forms</li>
        </ul>
      </div>
    </div>
  );
}

function ControlledInputDemo() {
  const [text, setText] = useState('');
  
  return (
    <div className="card">
      <input 
        className="demo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <div className="demo-output">
        <strong>State value:</strong> "{text}"<br/>
        <strong>Character count:</strong> {text.length}<br/>
        <strong>Uppercase:</strong> "{text.toUpperCase()}"
      </div>
    </div>
  );
}

function InputTypesDemo() {
  const [text, setText] = useState('Hello');
  const [number, setNumber] = useState(25);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState('option1');
  const [dropdown, setDropdown] = useState('react');
  const [message, setMessage] = useState('');
  
  return (
    <div className="card">
      <div style={{ display: 'grid', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Text Input:
          </label>
          <input 
            className="demo-input"
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Number Input:
          </label>
          <input 
            className="demo-input"
            type="number"
            value={number}
            onChange={e => setNumber(Number(e.target.value))}
            style={{ width: '100px' }}
          />
        </div>
        
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input 
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
            />
            Checkbox (checked: {checked.toString()})
          </label>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Radio Buttons:
          </label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {['option1', 'option2', 'option3'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                <input 
                  type="radio"
                  value={opt}
                  checked={selected === opt}
                  onChange={e => setSelected(e.target.value)}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Select Dropdown:
          </label>
          <select 
            className="demo-input"
            value={dropdown}
            onChange={e => setDropdown(e.target.value)}
          >
            <option value="react">React</option>
            <option value="vue">Vue</option>
            <option value="angular">Angular</option>
            <option value="svelte">Svelte</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Textarea:
          </label>
          <textarea 
            className="demo-input"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Enter a message..."
            style={{ width: '100%', minHeight: '60px', resize: 'vertical' }}
          />
        </div>
      </div>
      
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Current Values:</strong><br/>
        text: "{text}" | number: {number} | checked: {checked.toString()}<br/>
        selected: "{selected}" | dropdown: "{dropdown}"<br/>
        message: "{message.substring(0, 30)}{message.length > 30 ? '...' : ''}"
      </div>
    </div>
  );
}

function FormSubmissionDemo() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ email, password: '•'.repeat(password.length), time: new Date().toLocaleTimeString() });
  };
  
  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Email:
          </label>
          <input 
            className="demo-input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{ width: '100%' }}
          />
        </div>
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Password:
          </label>
          <input 
            className="demo-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%' }}
          />
        </div>
        <button type="submit" className="demo-button">
          Submit Form
        </button>
      </form>
      
      {submitted && (
        <div className="demo-output" style={{ marginTop: '1rem' }}>
          <strong>Form Submitted at {submitted.time}:</strong><br/>
          Email: {submitted.email}<br/>
          Password: {submitted.password}
        </div>
      )}
    </div>
  );
}

function ValidationDemo() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const validate = (field, value) => {
    if (field === 'email') {
      if (!value) return 'Email is required';
      if (!value.includes('@')) return 'Must be a valid email';
      return '';
    }
    if (field === 'password') {
      if (!value) return 'Password is required';
      if (value.length < 6) return 'Must be at least 6 characters';
      if (!/\d/.test(value)) return 'Must contain a number';
      return '';
    }
    return '';
  };
  
  const handleChange = (field, value) => {
    if (field === 'email') setEmail(value);
    if (field === 'password') setPassword(value);
    
    if (touched[field]) {
      setErrors(prev => ({ ...prev, [field]: validate(field, value) }));
    }
  };
  
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const value = field === 'email' ? email : password;
    setErrors(prev => ({ ...prev, [field]: validate(field, value) }));
  };
  
  const isValid = !errors.email && !errors.password && email && password;
  
  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
          Email:
        </label>
        <input 
          className="demo-input"
          type="email"
          value={email}
          onChange={e => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          style={{ 
            width: '100%',
            borderColor: touched.email && errors.email ? 'var(--error)' : undefined
          }}
        />
        {touched.email && errors.email && (
          <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            ❌ {errors.email}
          </p>
        )}
        {touched.email && !errors.email && email && (
          <p style={{ color: 'var(--success)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            ✅ Valid email
          </p>
        )}
      </div>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
          Password:
        </label>
        <input 
          className="demo-input"
          type="password"
          value={password}
          onChange={e => handleChange('password', e.target.value)}
          onBlur={() => handleBlur('password')}
          style={{ 
            width: '100%',
            borderColor: touched.password && errors.password ? 'var(--error)' : undefined
          }}
        />
        {touched.password && errors.password && (
          <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            ❌ {errors.password}
          </p>
        )}
        {touched.password && !errors.password && password && (
          <p style={{ color: 'var(--success)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            ✅ Valid password
          </p>
        )}
      </div>
      
      <button 
        className="demo-button"
        disabled={!isValid}
        style={{ opacity: isValid ? 1 : 0.5 }}
      >
        {isValid ? '✓ Ready to Submit' : 'Fill in valid data'}
      </button>
    </div>
  );
}

function MultiInputDemo() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <div className="card">
      <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
        All inputs use a single <code>handleChange</code> function!
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {Object.keys(formData).map(field => (
          <div key={field}>
            <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
              {field.replace(/([A-Z])/g, ' $1')}:
            </label>
            <input 
              className="demo-input"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              style={{ width: '100%' }}
            />
          </div>
        ))}
      </div>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Form State:</strong><br/>
        {JSON.stringify(formData, null, 2)}
      </div>
    </div>
  );
}

function CompleteFormDemo() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    country: '',
    newsletter: false,
    terms: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Min 3 characters';
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Min 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.terms) newErrors.terms = 'You must accept the terms';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitResult({
      success: true,
      message: `Welcome, ${formData.username}!`,
      data: { ...formData, password: '******', confirmPassword: '******' }
    });
    setIsSubmitting(false);
  };
  
  if (submitResult?.success) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎉</div>
        <h3 style={{ color: 'var(--success)' }}>{submitResult.message}</h3>
        <p style={{ color: 'var(--text-muted)' }}>Registration successful!</p>
        <button 
          className="demo-button"
          onClick={() => {
            setSubmitResult(null);
            setFormData({
              username: '',
              email: '',
              password: '',
              confirmPassword: '',
              age: '',
              country: '',
              newsletter: false,
              terms: false
            });
          }}
          style={{ marginTop: '1rem' }}
        >
          Register Another
        </button>
      </div>
    );
  }
  
  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
              Username *
            </label>
            <input 
              className="demo-input"
              name="username"
              value={formData.username}
              onChange={handleChange}
              style={{ width: '100%', borderColor: errors.username ? 'var(--error)' : undefined }}
            />
            {errors.username && <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{errors.username}</p>}
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
              Email *
            </label>
            <input 
              className="demo-input"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', borderColor: errors.email ? 'var(--error)' : undefined }}
            />
            {errors.email && <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{errors.email}</p>}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                Password *
              </label>
              <input 
                className="demo-input"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                style={{ width: '100%', borderColor: errors.password ? 'var(--error)' : undefined }}
              />
              {errors.password && <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{errors.password}</p>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                Confirm Password *
              </label>
              <input 
                className="demo-input"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={{ width: '100%', borderColor: errors.confirmPassword ? 'var(--error)' : undefined }}
              />
              {errors.confirmPassword && <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{errors.confirmPassword}</p>}
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                Age
              </label>
              <input 
                className="demo-input"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                Country
              </label>
              <select 
                className="demo-input"
                name="country"
                value={formData.country}
                onChange={handleChange}
                style={{ width: '100%' }}
              >
                <option value="">Select...</option>
                <option value="us">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="au">Australia</option>
                <option value="ca">Canada</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
              />
              Subscribe to newsletter
            </label>
          </div>
          
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
              />
              I accept the terms and conditions *
            </label>
            {errors.terms && <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>{errors.terms}</p>}
          </div>
        </div>
        
        <button 
          type="submit" 
          className="demo-button"
          disabled={isSubmitting}
          style={{ marginTop: '1rem', width: '100%' }}
        >
          {isSubmitting ? '⏳ Registering...' : '🚀 Register'}
        </button>
      </form>
    </div>
  );
}

export default Lesson8Forms;
