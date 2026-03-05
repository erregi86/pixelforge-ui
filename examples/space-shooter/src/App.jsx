import React, { useState, useEffect } from 'react'
import { Button } from '../../../dist/index.mjs'
import '../../../dist/index.css'
import './App.css'

function App() {
  const [gameState, setGameState] = useState('intro')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [wave, setWave] = useState(1)
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem('pixelforge-highscore') || '0')
  )

  const [playerX, setPlayerX] = useState(375)
  const [playerY, setPlayerY] = useState(500)
  const [enemies, setEnemies] = useState([])
  const [bullets, setBullets] = useState([])
  const [particles, setParticles] = useState([])

  const keysPressed = React.useRef({})

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return

    const gameInterval = setInterval(() => {
      setPlayerX((prev) => {
        let newX = prev
        if (keysPressed.current['ArrowLeft']) newX = Math.max(20, newX - 8)
        if (keysPressed.current['ArrowRight']) newX = Math.min(780, newX + 8)
        return newX
      })

      setBullets((prev) =>
        prev
          .map((b) => ({ ...b, y: b.y - 10 }))
          .filter((b) => b.y > 0)
      )

      setEnemies((prev) => {
        const updated = prev
          .map((e) => ({
            ...e,
            y: e.y + 2 + wave * 0.3,
            x: e.x + Math.sin(e.y / 30) * 0.5,
          }))
          .filter((e) => {
            if (e.y > 600) {
              setLives((l) => {
                const newLives = l - 1
                if (newLives <= 0) {
                  setGameState('gameover')
                  if (score > highScore) {
                    setHighScore(score)
                    localStorage.setItem('pixelforge-highscore', score.toString())
                  }
                }
                return newLives
              })
              return false
            }
            return true
          })

        setBullets((prevBullets) => {
          return prevBullets.filter((bullet) => {
            let hit = false
            updated.forEach((enemy, idx) => {
              if (
                Math.abs(bullet.x - enemy.x) < 25 &&
                Math.abs(bullet.y - enemy.y) < 25
              ) {
                hit = true
                setParticles((p) => [
                  ...p,
                  ...Array.from({ length: 8 }).map((_, i) => ({
                    id: Math.random(),
                    x: enemy.x,
                    y: enemy.y,
                    vx: (Math.random() - 0.5) * 8,
                    vy: (Math.random() - 0.5) * 8 - 2,
                    life: 20,
                  })),
                ])

                setScore((s) => {
                  const newScore = s + 10
                  setWave(Math.floor(newScore / 100) + 1)
                  return newScore
                })

                setEnemies((e) => e.filter((_, i) => i !== idx))
              }
            })
            return !hit
          })
        })

        return updated
      })

      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.3,
            life: p.life - 1,
          }))
          .filter((p) => p.life > 0)
      )

      setEnemies((prev) => {
        return prev.filter((enemy) => {
          if (
            Math.abs(playerX - enemy.x) < 40 &&
            Math.abs(playerY - enemy.y) < 50
          ) {
            setLives((l) => {
              const newLives = l - 1
              if (newLives <= 0) {
                setGameState('gameover')
                if (score > highScore) {
                  setHighScore(score)
                  localStorage.setItem('pixelforge-highscore', score.toString())
                }
              }
              return newLives
            })
            return false
          }
          return true
        })
      })
    }, 30)

    return () => clearInterval(gameInterval)
  }, [gameState, wave, score, highScore, playerX, playerY])

  useEffect(() => {
    if (gameState !== 'playing') return

    const spawnInterval = setInterval(() => {
      setEnemies((prev) => [
        ...prev,
        {
          id: Math.random(),
          x: Math.random() * 750 + 25,
          y: -30,
        },
      ])
    }, Math.max(500 - wave * 40, 200))

    return () => clearInterval(spawnInterval)
  }, [gameState, wave])

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.key] = true

      if (gameState !== 'playing') return

      if (e.code === 'Space') {
        e.preventDefault()
        setBullets((prev) => [...prev, { x: playerX, y: playerY - 20 }])
      }
    }

    const handleKeyUp = (e) => {
      keysPressed.current[e.key] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [gameState, playerX, playerY])

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setLives(3)
    setWave(1)
    setEnemies([])
    setBullets([])
    setParticles([])
    setPlayerX(375)
    setPlayerY(500)
  }

  const restartGame = () => {
    startGame()
  }

  const goToMenu = () => {
    setGameState('intro')
  }

  return (
    <div className="game-container">
      {gameState === 'intro' && (
        <div className="intro-screen">
          <div className="stars-bg">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={`star-${i}`}
                className="intro-star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>

          <div className="intro-content">
            <h1 className="intro-title">PIXEL FORGE</h1>
            <h2 className="intro-subtitle">SPACE SHOOTER</h2>

            <div className="intro-divider" />

            <div className="intro-stats">
              <div className="stat-item">
                <span className="stat-label">HIGH SCORE</span>
                <span className="stat-value">{String(highScore).padStart(6, '0')}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">WAVES</span>
                <span className="stat-value">INFINITE</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">LIVES</span>
                <span className="stat-value">3 START</span>
              </div>
            </div>

            <div className="intro-divider" />

            <div className="intro-instructions">
              <div className="instruction-row">
                <span className="key">←→</span>
                <span className="desc">Move</span>
              </div>
              <div className="instruction-row">
                <span className="key">SPACE</span>
                <span className="desc">Fire</span>
              </div>
            </div>

            <div className="intro-divider" />

            <Button
              variant="primary"
              size="lg"
              onClick={startGame}
              className="intro-button btn-primary"
            >
              START GAME
            </Button>
          </div>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="game-screen">
          <div className="game-hud-top">
            <div className="hud-left">
              <div className="hud-item">
                <span className="hud-label">SCORE</span>
                <span className="hud-value">{String(score).padStart(6, '0')}</span>
              </div>
            </div>

            <div className="hud-center">
              <div className="wave-indicator">
                <span>WAVE {wave}</span>
              </div>
            </div>

            <div className="hud-right">
              <div className="hud-item">
                <span className="hud-label">LIVES</span>
                <span className="hud-value">{lives}</span>
              </div>
            </div>
          </div>

          <div className="game-canvas">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={`star-${i}`}
                className="game-star"
                style={{
                  left: `${(i * 73) % 800}px`,
                  top: `${(i * 97) % 550}px`,
                }}
              />
            ))}

            <div className="player-container" style={{ left: `${playerX}px` }}>
              <div className="player" />
            </div>

            {enemies.map((enemy) => (
              <div
                key={enemy.id}
                className="enemy"
                style={{
                  left: `${enemy.x}px`,
                  top: `${enemy.y}px`,
                }}
              />
            ))}

            {bullets.map((bullet, idx) => (
              <div
                key={idx}
                className="bullet"
                style={{
                  left: `${bullet.x}px`,
                  top: `${bullet.y}px`,
                }}
              />
            ))}

            {particles.map((particle) => (
              <div
                key={particle.id}
                className="particle"
                style={{
                  left: `${particle.x}px`,
                  top: `${particle.y}px`,
                  opacity: particle.life / 20,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {gameState === 'gameover' && (
        <div className="gameover-screen">
          <div className="gameover-content">
            <h1 className="gameover-title">GAME OVER</h1>

            <div className="gameover-score-display">
              <div className="score-box">
                <div className="score-label">FINAL SCORE</div>
                <div className="score-number">{String(score).padStart(6, '0')}</div>
              </div>

              {score > 0 && (
                <div className="score-box">
                  <div className="score-label">WAVE</div>
                  <div className="score-number">{wave}</div>
                </div>
              )}

              <div className="score-box">
                <div className="score-label">HIGH SCORE</div>
                <div className="score-number">{String(highScore).padStart(6, '0')}</div>
              </div>
            </div>

            {score > highScore && (
              <div className="new-record">🏆 NEW HIGH SCORE! 🏆</div>
            )}

            <div className="gameover-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={restartGame}
                className="btn-primary"
              >
                PLAY AGAIN
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={goToMenu}
                className="btn-outline"
              >
                MENU
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
