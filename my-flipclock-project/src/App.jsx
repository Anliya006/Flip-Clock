import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState({
    hours: '00',
    minutes: '00',
    seconds: '00'
  })
  
  const [date, setDate] = useState('')

  const prevTimeRef = useRef({
    hours: '00',
    minutes: '00',
    seconds: '00'
  })

  // Function to get current date in formatted string
  const getFormattedDate = () => {
    const now = new Date()
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return now.toLocaleDateString('en-US', options)
  }

  // Function to update time and check for date change
  const updateTime = () => {
    const now = new Date()
    const newTime = {
      hours: String(now.getHours()).padStart(2, '0'),
      minutes: String(now.getMinutes()).padStart(2, '0'),
      seconds: String(now.getSeconds()).padStart(2, '0')
    }

    // Update date if it's a new day (when hours, minutes, seconds are all 00)
    if (newTime.hours === '00' && newTime.minutes === '00' && newTime.seconds === '00') {
      setDate(getFormattedDate())
    }

    // Check if minutes changed to trigger minute flip
    if (newTime.minutes !== prevTimeRef.current.minutes) {
      document.querySelectorAll('.minute-digit').forEach(el => {
        el.classList.remove('flipping')
        void el.offsetWidth // Trigger reflow
        el.classList.add('flipping')
      })
    }

    // Check if hours changed to trigger hour flip
    if (newTime.hours !== prevTimeRef.current.hours) {
      document.querySelectorAll('.hour-digit').forEach(el => {
        el.classList.remove('flipping')
        void el.offsetWidth // Trigger reflow
        el.classList.add('flipping')
      })
    }

    // Always flip seconds
    document.querySelectorAll('.second-digit').forEach(el => {
      el.classList.remove('flipping')
      void el.offsetWidth // Trigger reflow
      el.classList.add('flipping')
    })

    prevTimeRef.current = { ...newTime }
    setTime(newTime)
  }

  // Initialize date and set up interval
  useEffect(() => {
    // Set initial date
    setDate(getFormattedDate())
    
    // Set initial time
    updateTime()
    
    // Update time every second
    const timer = setInterval(updateTime, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="app">
      <h1 className="title">Flip Clock</h1>
      <div className="date">{date}</div>
      
      <div className="clock-container">
        <div className="time-section">
          {/* Hour digits */}
          <div className="flip-card hour-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.hours[0]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.hours[0]}</div>
              </div>
            </div>
          </div>
          
          <div className="flip-card hour-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.hours[1]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.hours[1]}</div>
              </div>
            </div>
          </div>
          
          <div className="separator">:</div>
          
          {/* Minute digits */}
          <div className="flip-card minute-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.minutes[0]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.minutes[0]}</div>
              </div>
            </div>
          </div>
          
          <div className="flip-card minute-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.minutes[1]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.minutes[1]}</div>
              </div>
            </div>
          </div>
          
          <div className="separator">:</div>
          
          {/* Second digits */}
          <div className="flip-card second-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.seconds[0]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.seconds[0]}</div>
              </div>
            </div>
          </div>
          
          <div className="flip-card second-digit">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="digit">{time.seconds[1]}</div>
              </div>
              <div className="flip-card-back">
                <div className="digit">{time.seconds[1]}</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="labels">
          <span>Hours</span>
          <span>Minutes</span>
          <span>Seconds</span>
        </div>
      </div>
    </div>
  )
}

export default App