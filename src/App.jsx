import { useState } from 'react'
import './App.css'

const moves = [
  { name: 'Rock', emoji: '✊' },
  { name: 'Paper', emoji: '✋' },
  { name: 'Scissors', emoji: '✌️' },
]

const resultLabel = {
  win: 'You Won',
  lose: 'Computer Won',
  draw: 'Draw',
}

const resultClass = {
  win: 'result-win',
  lose: 'result-lose',
  draw: 'result-draw',
}

const getRoundResult = (playerMove, computerMove) => {
  if (playerMove === computerMove) return 'draw'
  if (
    (playerMove === 'Rock' && computerMove === 'Scissors') ||
    (playerMove === 'Paper' && computerMove === 'Rock') ||
    (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {
    return 'win'
  }
  return 'lose'
}

function App() {
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [drawCount, setDrawCount] = useState(0)
  const [roundCount, setRoundCount] = useState(0)
  const [streak, setStreak] = useState(0)
  const [selectedMove, setSelectedMove] = useState(null)
  const [computerMove, setComputerMove] = useState(null)
  const [currentResult, setCurrentResult] = useState(null)
  const [roundHistory, setRoundHistory] = useState([])
  const [isRevealing, setIsRevealing] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  const handlePlayMove = (move) => {
    if (isRevealing) return

    setSelectedMove(move)
    setComputerMove(null)
    setCurrentResult(null)
    setIsRevealing(true)
    setHasStarted(true)

    const computerChoice = moves[Math.floor(Math.random() * moves.length)]
    const outcome = getRoundResult(move.name, computerChoice.name)

    setTimeout(() => {
      setComputerMove(computerChoice)
      setCurrentResult(outcome)
      setRoundCount((count) => count + 1)

      setRoundHistory((history) => [
        ...history,
        {
          round: history.length + 1,
          playerMove: move,
          computerMove: computerChoice,
          result: outcome,
        },
      ])

      if (outcome === 'win') {
        setPlayerScore((score) => score + 1)
        setStreak((value) => value + 1)
      } else if (outcome === 'lose') {
        setComputerScore((score) => score + 1)
        setStreak(0)
      } else {
        setDrawCount((count) => count + 1)
        setStreak(0)
      }

      setIsRevealing(false)
    }, 700)
  }

  const handleReset = () => {
    setPlayerScore(0)
    setComputerScore(0)
    setDrawCount(0)
    setRoundCount(0)
    setStreak(0)
    setSelectedMove(null)
    setComputerMove(null)
    setCurrentResult(null)
    setRoundHistory([])
    setIsRevealing(false)
    setHasStarted(false)
  }

  const resultMessage = currentResult
    ? resultLabel[currentResult]
    : 'Choose your move to start the game.'

  const resultStyle = currentResult ? resultClass[currentResult] : ''

  return (
    <div className="app-shell">
      <main className="game-stage">
        <section className="hero-panel">
          <div className="hero-header">
            <div className="hero-badge">RPS Lab</div>
            <h1>Rock Paper Scissors</h1>
            <p className="subtitle">Can you beat the computer?</p>
          </div>

          <div className="score-grid">
            <div className="stat-card">
              <span className="stat-label">Your Score</span>
              <strong>{playerScore}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Computer Score</span>
              <strong>{computerScore}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Draws</span>
              <strong>{drawCount}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Round</span>
              <strong>{roundCount}</strong>
            </div>
            <div
              className={`stat-card streak-card ${
                streak >= 3 ? 'streak-fire' : ''
              }`}
            >
              <span className="stat-label">Win Streak</span>
              <strong>
                {streak} {streak >= 3 ? '🔥' : ''}
              </strong>
            </div>
          </div>

          <div className="action-panel">
            <div className="move-selector">
              {moves.map((move) => (
                <button
                  key={move.name}
                  className={`move-button ${
                    selectedMove?.name === move.name ? 'move-selected' : ''
                  }`}
                  onClick={() => handlePlayMove(move)}
                  disabled={isRevealing}
                >
                  <span className="move-emoji">{move.emoji}</span>
                  <span>{move.name}</span>
                </button>
              ))}
            </div>

            <div className="indicator-panel">
              <div className="indicator-card">
                <span className="indicator-title">You</span>
                <div className="move-preview">
                  {selectedMove ? (
                    <span>{selectedMove.emoji}</span>
                  ) : (
                    <span className="empty-state">Waiting...</span>
                  )}
                </div>
              </div>
              <div className="indicator-card">
                <span className="indicator-title">Computer</span>
                <div className="move-preview">
                  {isRevealing ? (
                    <span className="empty-state">Thinking...</span>
                  ) : computerMove ? (
                    <span>{computerMove.emoji}</span>
                  ) : (
                    <span className="empty-state">Ready</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className={`result-panel ${resultStyle}`}>
            <p className="result-title">{resultMessage}</p>
            {currentResult && (
              <p className="result-detail">
                You picked <strong>{selectedMove.name}</strong>, computer picked{' '}
                <strong>{computerMove?.name}</strong>.
              </p>
            )}
          </div>

          <button className="reset-button" onClick={handleReset}>
            Reset Game
          </button>
        </section>

        <aside className="history-panel">
          <div className="history-header">
            <div>
              <h2>Move History</h2>
              <p>Every round stays until you reset the game.</p>
            </div>
            <span className="history-count">{roundHistory.length} rounds</span>
          </div>

          <div className="history-list">
            {roundHistory.length === 0 ? (
              <div className="history-empty">
                <p>Choose your move to start the game.</p>
              </div>
            ) : (
              roundHistory.map((entry) => (
                <div
                  key={entry.round}
                  className={`history-entry ${
                    entry.round === roundHistory.length ? 'history-latest' : ''
                  }`}
                >
                  <span className="history-round">Round {entry.round}</span>
                  <span className="history-text">
                    You = {entry.playerMove.name}, Computer ={' '}
                    {entry.computerMove.name}, Result = {resultLabel[entry.result]}
                  </span>
                </div>
              ))
            )}
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
