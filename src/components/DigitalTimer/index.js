// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    isRunning: false,
    timerLimit: 25,
    timeElapsedInSeconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  onDecreaseTimer = () => {
    const {timerLimit, timeElapsedInSeconds} = this.state
    if (timeElapsedInSeconds === 0 && timerLimit > 1) {
      this.setState(prevState => ({timerLimit: prevState.timerLimit - 1}))
    }
  }

  onIncreaseTimer = () => {
    const {timeElapsedInSeconds} = this.state
    if (timeElapsedInSeconds === 0) {
      this.setState(prevState => ({timerLimit: prevState.timerLimit + 1}))
    }
  }

  onResetTimer = () => {
    clearInterval(this.intervalId)
    this.setState({
      isRunning: false,
      timeElapsedInSeconds: 0,
      timerLimit: 25,
    })
  }

  incrementTime = () => {
    const {timeElapsedInSeconds, timerLimit} = this.state
    const totalSeconds = timerLimit * 60

    if (timeElapsedInSeconds === totalSeconds) {
      clearInterval(this.intervalId)
      this.setState({isRunning: false})
    } else {
      this.setState(prevState => ({
        timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
      }))
    }
  }

  onStartPauseTimer = () => {
    const {isRunning, timeElapsedInSeconds, timerLimit} = this.state
    const totalSeconds = timerLimit * 60

    if (timeElapsedInSeconds === totalSeconds) {
      this.setState({timeElapsedInSeconds: 0})
    }

    if (isRunning) {
      clearInterval(this.intervalId)
    } else {
      this.intervalId = setInterval(this.incrementTime, 1000)
    }

    this.setState(prevState => ({isRunning: !prevState.isRunning}))
  }

  getElapsedTime = () => {
    const {timerLimit, timeElapsedInSeconds} = this.state
    const totalRemaining = timerLimit * 60 - timeElapsedInSeconds

    const minutes = Math.floor(totalRemaining / 60)
    const seconds = Math.floor(totalRemaining % 60)

    const stringMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringSeconds = seconds > 9 ? seconds : `0${seconds}`

    return `${stringMinutes}:${stringSeconds}`
  }

  render() {
    const {isRunning, timerLimit, timeElapsedInSeconds} = this.state
    const isButtonsDisabled = timeElapsedInSeconds > 0

    const playPauseIcon = isRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    const playPauseAltText = isRunning ? 'pause icon' : 'play icon'

    const playPauseText = isRunning ? 'Pause' : 'Start'

    const statusText = isRunning ? 'Running' : 'Paused'

    return (
      <div className="digital-timer-bg">
        <h1 className="heading">Digital Timer</h1>

        <div className="timer-container">
          <div className="left-section">
            <div className="timer-circle">
              <h1 className="timer-display">{this.getElapsedTime()}</h1>
              <p className="timer-status">{statusText}</p>
            </div>
          </div>

          <div className="right-section">
            <div className="controls-container">
              <button
                type="button"
                className="timer-controller-btn"
                onClick={this.onStartPauseTimer}
              >
                <img
                  src={playPauseIcon}
                  alt={playPauseAltText}
                  className="icon"
                />
                <p className="btn-text">{playPauseText}</p>
              </button>

              <button
                type="button"
                className="timer-controller-btn"
                onClick={this.onResetTimer}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="icon"
                />
                <p className="btn-text">Reset</p>
              </button>
            </div>

            <p className="set-timer-text">Set Timer Limit</p>

            <div className="timer-setting">
              <button
                type="button"
                className="plus-minus-btn"
                disabled={isButtonsDisabled}
                onClick={this.onDecreaseTimer}
              >
                -
              </button>

              <div className="limit-display">
                <p className="limit-text">{timerLimit}</p>
              </div>

              <button
                type="button"
                className="plus-minus-btn"
                disabled={isButtonsDisabled}
                onClick={this.onIncreaseTimer}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
