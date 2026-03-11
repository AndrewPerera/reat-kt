import { useState } from 'react'
import './App.css'

// Import all lessons
import Lesson1Components from './lessons/Lesson1Components'
import Lesson2Props from './lessons/Lesson2Props'
import Lesson3State from './lessons/Lesson3State'
import Lesson4Events from './lessons/Lesson4Events'
import Lesson5Conditional from './lessons/Lesson5Conditional'
import Lesson6Lists from './lessons/Lesson6Lists'
import Lesson7UseEffect from './lessons/Lesson7UseEffect'
import Lesson8Forms from './lessons/Lesson8Forms'
import Lesson9UseReducer from './lessons/Lesson9UseReducer'
import Lesson10UseContext from './lessons/Lesson10UseContext'
import Lesson11UseRef from './lessons/Lesson11UseRef'
import Lesson12Performance from './lessons/Lesson12Performance'
import Lesson13Concurrent from './lessons/Lesson13Concurrent'
import Lesson14OtherHooks from './lessons/Lesson14OtherHooks'
import Lesson15CustomHooks from './lessons/Lesson15CustomHooks'

const lessons = [
  { id: 1, title: 'Components & JSX', component: Lesson1Components, icon: '🧩' },
  { id: 2, title: 'Props', component: Lesson2Props, icon: '📦' },
  { id: 3, title: 'State (useState)', component: Lesson3State, icon: '🔄' },
  { id: 4, title: 'Event Handling', component: Lesson4Events, icon: '👆' },
  { id: 5, title: 'Conditional Rendering', component: Lesson5Conditional, icon: '❓' },
  { id: 6, title: 'Lists & Keys', component: Lesson6Lists, icon: '📋' },
  { id: 7, title: 'useEffect Hook', component: Lesson7UseEffect, icon: '⚡' },
  { id: 8, title: 'Forms', component: Lesson8Forms, icon: '📝' },
  { id: 9, title: 'useReducer', component: Lesson9UseReducer, icon: '🔀' },
  { id: 10, title: 'useContext', component: Lesson10UseContext, icon: '🌐' },
  { id: 11, title: 'useRef & useImperativeHandle', component: Lesson11UseRef, icon: '📌' },
  { id: 12, title: 'useMemo & useCallback', component: Lesson12Performance, icon: '🚀' },
  { id: 13, title: 'useTransition & useDeferredValue', component: Lesson13Concurrent, icon: '⏳' },
  { id: 14, title: 'Other Built-in Hooks', component: Lesson14OtherHooks, icon: '🧰' },
  { id: 15, title: 'Custom Hooks', component: Lesson15CustomHooks, icon: '🎣' },
]

function App() {
  const [currentLesson, setCurrentLesson] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const CurrentLessonComponent = lessons[currentLesson].component

  const goToNext = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
    }
  }

  const goToPrev = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <button 
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <h1>⚛️ React Fundamentals</h1>
        <span className="subtitle">Interactive Learning Guide</span>
      </header>

      <div className="app-container">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <nav>
            <h2>Lessons</h2>
            <ul>
              {lessons.map((lesson, index) => (
                <li key={lesson.id}>
                  <button
                    className={`lesson-btn ${currentLesson === index ? 'active' : ''}`}
                    onClick={() => setCurrentLesson(index)}
                  >
                    <span className="lesson-icon">{lesson.icon}</span>
                    <span className="lesson-title">{lesson.title}</span>
                    {currentLesson > index && <span className="completed">✓</span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentLesson + 1) / lessons.length) * 100}%` }}
              />
            </div>
            <span>{currentLesson + 1} of {lessons.length} lessons</span>
          </div>
        </aside>

        <main className="lesson-content">
          <CurrentLessonComponent />
          
          <div className="lesson-navigation">
            <button 
              onClick={goToPrev} 
              disabled={currentLesson === 0}
              className="nav-btn prev"
            >
              ← Previous
            </button>
            <span className="lesson-indicator">
              {lessons[currentLesson].icon} {lessons[currentLesson].title}
            </span>
            <button 
              onClick={goToNext} 
              disabled={currentLesson === lessons.length - 1}
              className="nav-btn next"
            >
              Next →
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
