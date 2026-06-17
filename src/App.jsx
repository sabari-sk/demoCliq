import './App.css'

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">S</span>
          <div>
            <p className="eyebrow">Superly</p>
            <p className="brand-copy">React JS starter</p>
          </div>
        </div>

        <a className="topbar-link" href="#features">
          Explore starter
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="pill">Vite + React + JavaScript</p>
          <h1>Build Superly with a clean, fast React foundation.</h1>
          <p className="lede">
            This starter gives you a polished baseline for product pages, app shells,
            and future Superly features without the boilerplate.
          </p>

          <div className="actions">
            <a className="button button-primary" href="#features">
              View features
            </a>
            <a className="button button-secondary" href="mailto:hello@superly.app">
              Contact team
            </a>
          </div>

          <dl className="stats" aria-label="Starter highlights">
            <div>
              <dt>Fast setup</dt>
              <dd>Instant Vite dev workflow</dd>
            </div>
            <div>
              <dt>Modern UI</dt>
              <dd>Polished layout and gradients</dd>
            </div>
            <div>
              <dt>Ready to extend</dt>
              <dd>Clear structure for new screens</dd>
            </div>
          </dl>
        </div>

        <aside className="hero-panel" aria-label="Project summary">
          <div className="panel-card panel-card-accent">
            <p>Project</p>
            <strong>Superly React</strong>
          </div>
          <div className="panel-grid">
            <div className="panel-card">
              <p>Framework</p>
              <strong>React 19</strong>
            </div>
            <div className="panel-card">
              <p>Bundler</p>
              <strong>Vite</strong>
            </div>
            <div className="panel-card">
              <p>Language</p>
              <strong>JavaScript</strong>
            </div>
            <div className="panel-card">
              <p>Ready for</p>
              <strong>Superly UI</strong>
            </div>
          </div>
        </aside>
      </section>

      <section className="features" id="features">
        <article>
          <span className="feature-number">01</span>
          <h2>Simple structure</h2>
          <p>
            A lightweight React app with a clean entry point, predictable component
            layout, and no extra framework overhead.
          </p>
        </article>
        <article>
          <span className="feature-number">02</span>
          <h2>Designed to ship</h2>
          <p>
            The starter includes a focused visual system so future Superly pages can
            feel intentional from day one.
          </p>
        </article>
        <article>
          <span className="feature-number">03</span>
          <h2>Easy to extend</h2>
          <p>
            Add routes, API integrations, authentication, or dashboards without
            replacing the base scaffold.
          </p>
        </article>
      </section>
    </main>
  )
}

export default App
