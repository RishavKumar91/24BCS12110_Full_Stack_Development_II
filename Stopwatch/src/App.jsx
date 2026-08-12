import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval = null

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    } else {
      clearInterval(interval)
    }

    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = () => {
    const minutes = Math.floor(time / 60000)
    const seconds = Math.floor((time % 60000) / 1000)
    const milliseconds = Math.floor((time % 1000) / 10)

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
  }

  return (
    <div className="stopwatch-wrapper">
      <div className="stopwatch-card">
        <h1>Stopwatch</h1>
        
        <div className="time-display">
          <span>{formatTime()}</span>
        </div>

        <div className="btn-group">
          {!isRunning ? (
            <button className="btn start" onClick={() => setIsRunning(true)}>
              Start
            </button>
          ) : (
            <button className="btn pause" onClick={() => setIsRunning(false)}>
              Pause
            </button>
          )}

          <button className="btn reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App