import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [features, setFeatures] = useState([
    'Daily automated improvements',
    'Clean code generation',
    'GitHub contribution tracking'
  ])
  const [newFeature, setNewFeature] = useState('')

  const addFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature])
      setNewFeature('')
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>🚀 Iterative Improvement App</h1>
        <p>Building something new every day to keep your GitHub graph green</p>
      </header>

      <main className="main">
        <section className="counter-section">
          <div className="counter-card">
            <h2>Improvements Made</h2>
            <div className="counter">{count}</div>
            <button className="btn" onClick={() => setCount(count + 1)}>
              Increment Counter
            </button>
          </div>
        </section>

        <section className="features-section">
          <h2>Tracked Features</h2>
          <div className="feature-input">
            <input
              type="text"
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              placeholder="Add a new feature..."
              onKeyPress={(e) => e.key === 'Enter' && addFeature()}
            />
            <button className="btn" onClick={addFeature}>Add Feature</button>
          </div>
          <ul className="features-list">
            {features.map((feature, idx) => (
              <li key={idx} className="feature-item">✓ {feature}</li>
            ))}
          </ul>
        </section>

        <section className="info-section">
          <h2>About This App</h2>
          <p>
            This app is automatically improved every day through an automated Claude task.
            Each day, new features are added, components are refactored, or UI improvements are made.
            The changes are committed and pushed to GitHub, keeping your contribution graph active.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  )
}

export default App
