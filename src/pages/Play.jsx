import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { themes, levels, buildDeck, getThemeById, getLevelById } from '../data/gameData'

const PREVIEW_SECONDS = 3

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0")
}

export default function Play() {
  const [phase, setPhase]           = useState("setup")
  const [themeId, setThemeId]       = useState("animals")
  const [levelId, setLevelId]       = useState("easy")

  const [deck, setDeck]             = useState([])
  const [flipped, setFlipped]       = useState([])
  const [matchedCount, setMatched]  = useState(0)
  const [moves, setMoves]           = useState(0)
  const [seconds, setSeconds]       = useState(0)
  const [shakeUids, setShakeUids]   = useState([])
  const [countdown, setCountdown]   = useState(PREVIEW_SECONDS)
  const lockRef = useRef(false)

  const level = getLevelById(levelId)
  const theme = getThemeById(themeId)

  // Game timer
  useEffect(() => {
    if (phase !== "playing") return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [phase])

  // Preview countdown — show all cards, then flip them down
  useEffect(() => {
    if (phase !== "preview") return
    if (countdown <= 0) {
      setDeck((prev) => prev.map((c) => ({ ...c, isFlipped: false })))
      setPhase("playing")
      return
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, countdown])

  function startGame() {
    const newDeck = buildDeck(themeId, levelId)
    // Start with all cards face-up for preview
    const previewDeck = newDeck.map((c) => ({ ...c, isFlipped: true }))
    setDeck(previewDeck)
    setFlipped([])
    setMatched(0)
    setMoves(0)
    setSeconds(0)
    setCountdown(PREVIEW_SECONDS)
    lockRef.current = false
    setPhase("preview")
  }

  function handleCardClick(uid) {
    if (lockRef.current) return
    const card = deck.find((c) => c.uid === uid)
    if (!card || card.isFlipped || card.isMatched) return
    if (flipped.length === 2) return

    const newFlipped = [...flipped, uid]
    setDeck((prev) => prev.map((c) => c.uid === uid ? { ...c, isFlipped: true } : c))
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      lockRef.current = true
      setMoves((m) => m + 1)
      const [firstUid, secondUid] = newFlipped
      const firstCard = deck.find((c) => c.uid === firstUid)
      const secondCard = deck.find((c) => c.uid === secondUid)

      if (firstCard.symbol === secondCard.symbol) {
        setTimeout(() => {
          setDeck((prev) => prev.map((c) =>
            (c.uid === firstUid || c.uid === secondUid) ? { ...c, isMatched: true } : c
          ))
          setMatched((m) => {
            const next = m + 1
            if (next === level.pairs) setTimeout(() => setPhase("won"), 500)
            return next
          })
          setFlipped([])
          lockRef.current = false
        }, 500)
      } else {
        setShakeUids([firstUid, secondUid])
        setTimeout(() => {
          setDeck((prev) => prev.map((c) =>
            (c.uid === firstUid || c.uid === secondUid) ? { ...c, isFlipped: false } : c
          ))
          setFlipped([])
          setShakeUids([])
          lockRef.current = false
        }, 800)
      }
    }
  }

  return (
    <>
      <Navbar />

      {phase === "setup" && (
        <section className="section-pad">
          <div className="container" style={{ maxWidth: '680px' }}>
            <p className="section-eyebrow">Game Setup</p>
            <h2 className="section-heading">Choose Your Game</h2>
            <div className="section-underline"></div>

            <h6 className="display-font fw-bold mb-3" style={{ fontSize: '0.95rem' }}>Theme</h6>
            <div className="row g-3 mb-4">
              {themes.map((t) => (
                <div key={t.id} className="col-4">
                  <div
                    className={"setup-option" + (themeId === t.id ? " selected" : "")}
                    onClick={() => setThemeId(t.id)}
                  >
                    <div className="setup-option-icon">{t.symbols[0]}</div>
                    <div className="setup-option-label">{t.name}</div>
                  </div>
                </div>
              ))}
            </div>

            <h6 className="display-font fw-bold mb-3" style={{ fontSize: '0.95rem' }}>Difficulty</h6>
            <div className="row g-3 mb-5">
              {levels.map((l) => (
                <div key={l.id} className="col-4">
                  <div
                    className={"setup-option" + (levelId === l.id ? " selected" : "")}
                    onClick={() => setLevelId(l.id)}
                  >
                    <div className="setup-option-label">{l.name}</div>
                    <div className="setup-option-sub">{l.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary-custom w-100" style={{ fontSize: '1rem', padding: '0.85rem' }} onClick={startGame}>
              Start Game
            </button>
          </div>
        </section>
      )}

      {phase === "preview" && (
        <>
          <div className="game-topbar">
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
              <div className="text-center py-2">
                <div className="game-stat-num" style={{ fontSize: '3rem', color: '#ffffff' }}>{countdown}</div>
                <div className="game-stat-label" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                  MEMORIZE THE CARDS
                </div>
              </div>
            </div>
          </div>
          <section className="section-pad">
            <div className="container">
              <div
                className="game-board"
                style={{ gridTemplateColumns: `repeat(${level.cols}, 1fr)` }}
              >
                {deck.map((card) => (
                  <div key={card.uid} className="memory-card flipped">
                    <div className="memory-card-inner">
                      <div className="memory-card-face memory-card-back"></div>
                      <div className="memory-card-face memory-card-front">{card.symbol}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {(phase === "playing" || phase === "won") && (
        <>
          <div className="game-topbar">
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
              <div className="row text-center">
                <div className="col-3">
                  <div className="game-stat">
                    <div className="game-stat-num">{theme.symbols[0]}</div>
                    <div className="game-stat-label">{theme.name}</div>
                  </div>
                </div>
                <div className="col-3">
                  <div className="game-stat">
                    <div className="game-stat-num">{level.name}</div>
                    <div className="game-stat-label">Level</div>
                  </div>
                </div>
                <div className="col-3">
                  <div className="game-stat">
                    <div className="game-stat-num">{moves}</div>
                    <div className="game-stat-label">Moves</div>
                  </div>
                </div>
                <div className="col-3">
                  <div className="game-stat">
                    <div className="game-stat-num">{formatTime(seconds)}</div>
                    <div className="game-stat-label">Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="section-pad">
            <div className="container">
              <div
                className="game-board"
                style={{ gridTemplateColumns: `repeat(${level.cols}, 1fr)` }}
              >
                {deck.map((card) => (
                  <div
                    key={card.uid}
                    className={
                      "memory-card" +
                      (card.isFlipped || card.isMatched ? " flipped" : "") +
                      (card.isMatched ? " matched" : "") +
                      (shakeUids.includes(card.uid) ? " shake" : "")
                    }
                    onClick={() => handleCardClick(card.uid)}
                  >
                    <div className="memory-card-inner">
                      <div className="memory-card-face memory-card-back"></div>
                      <div className="memory-card-face memory-card-front">{card.symbol}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {phase === "won" && (
        <div className="win-overlay">
          <div className="win-card">
            <div className="win-check">✓</div>
            <h3 className="display-font fw-bold mb-2" style={{ fontSize: '1.6rem' }}>
              You Found Them All!
            </h3>
            <p className="body-text mb-4">Great memory work. Here is how you did.</p>
            <div className="mb-4">
              {[
                { label: "Theme",  val: theme.name },
                { label: "Level",  val: level.name },
                { label: "Moves",  val: moves },
                { label: "Time",   val: formatTime(seconds) },
              ].map((r) => (
                <div key={r.label} className="win-stat-row">
                  <span style={{ color: 'var(--muted)' }}>{r.label}</span>
                  <span style={{ fontWeight: 700 }}>{r.val}</span>
                </div>
              ))}
            </div>
            <div className="d-flex gap-2">
              <button className="btn-outline-custom flex-fill" onClick={() => setPhase("setup")}>New Setup</button>
              <button className="btn-primary-custom flex-fill" onClick={startGame}>Play Again</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
