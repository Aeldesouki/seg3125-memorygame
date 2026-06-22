import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const features = [
  { icon: "GRID", title: "3 Difficulty Levels", text: "Choose Easy, Medium, or Hard. Each level increases the number of pairs and grid size, testing your memory further." },
  { icon: "SET", title: "Pick Your Theme", text: "Play with animals, shapes, or fruits. Switch it up any time you start a new game." },
  { icon: "TMR", title: "Track Your Progress", text: "See your move count and time as you play, then review your results when you win." },
]

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero-wrap">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-tag anim d1">
                <span className="hero-tag-dot"></span>
                A Memory Matching Game
              </div>
              <h1 className="hero-title anim d2">
                Find the<br />
                <span className="accent">Pairs.</span>
              </h1>
              <p className="hero-sub anim d3">
                Pairwise is a simple card matching game built to exercise your short-term memory.
                Flip cards, find matches, and beat your best time.
              </p>
              <div className="d-flex gap-3 flex-wrap anim d4">
                <Link className="btn-primary-custom" to="/play">Play Now</Link>
              </div>
            </div>

            <div className="col-lg-5 offset-lg-1 anim d3">
              <div className="demo-grid-preview">
                {["🐶","?","🐱","?","?","🦊","?","?","?","?","🐰","?","?","🐻","?","?"].map((s, i) => (
                  <div key={i} className={"preview-tile" + (s !== "?" ? " flipped" : "")}>
                    {s !== "?" ? s : ""}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-heading">Built to Train Your Memory</h2>
          <div className="section-underline"></div>
          <div className="row g-4">
            {features.map((f) => (
              <div key={f.title} className="col-md-4">
                <div className="card h-100 p-0">
                  <div className="card-body p-4">
                    <p className="mono-font mb-3" style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>
                      {f.icon}
                    </p>
                    <h5 className="display-font fw-bold mb-2" style={{ fontSize: '1.02rem' }}>{f.title}</h5>
                    <p className="body-text mb-0">{f.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad surface-section">
        <div className="container text-center">
          <p className="section-eyebrow">Ready?</p>
          <h2 className="section-heading mb-3">Test Your Memory Now</h2>
          <p className="body-text mb-4" style={{ maxWidth: '420px', margin: '0 auto 2rem' }}>
            Choose a theme and difficulty level, then see how quickly you can find every pair.
          </p>
          <Link className="btn-primary-custom" to="/play">Start Playing</Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
