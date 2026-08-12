import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter-wrapper">
      <div className="counter-card">
        <h1>Counter App</h1>
        <div className="display-box">
          <span className="count-number">{count}</span>
        </div>
        
        <div className="btn-group">
          <button 
            className="btn decrease" 
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </button>
          
          <button 
            className="btn reset" 
            onClick={() => setCount(0)}
          >
            Reset
          </button>
          
          <button 
            className="btn increase" 
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  )
}

export default App