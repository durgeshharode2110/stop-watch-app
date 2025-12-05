import {Component} from 'react'

import './index.css'

class Stopwatch extends Component {
  state = {
    minutes: 0,
    seconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.IntervalId)
  }

  getCurrentTime = () => {
    const {minutes, seconds} = this.state
    const minutesText = minutes < 10 ? `0${minutes}` : minutes
    const secondsText = seconds < 10 ? `0${seconds}` : seconds
    return `${minutesText}:${secondsText}`
  }

  onIncrementTime = () => {
    const {minutes, seconds} = this.state
    let updatedMinutes
    let updatedSeconds
    if (seconds >= 0 && seconds < 59) {
      updatedSeconds = seconds + 1
      updatedMinutes = minutes
    } else {
      updatedSeconds = 0
      updatedMinutes = minutes + 1
    }
    this.setState({minutes: updatedMinutes, seconds: updatedSeconds})
  }

  startTimer = () => {
    this.IntervalId = setInterval(this.onIncrementTime, 1000)
  }

  stopTimer = () => {
    clearInterval(this.IntervalId)
  }

  resetTimer = () => {
    this.setState({minutes: 0, seconds: 0})
    clearInterval(this.IntervalId)
  }

  render() {
    const stopWatchTime = this.getCurrentTime()
    return (
      <div className="stopwatch-bg">
        <h1 className="stop-watch-heading">Stopwatch</h1>
        <div className="stop-watch-bg">
          <div className="timer-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="stop-watch-logo"
            />
            <h1 className="timer-heading">Timer</h1>
          </div>
          <h1 className="stop-watch-time">{stopWatchTime}</h1>
          <div className="btn-container">
            <button
              type="button"
              className="btn start-btn"
              onClick={this.startTimer}
            >
              Start
            </button>
            <button
              type="button"
              className="btn stop-btn"
              onClick={this.stopTimer}
            >
              Stop
            </button>
            <button
              type="button"
              className="btn reset-btn"
              onClick={this.resetTimer}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
