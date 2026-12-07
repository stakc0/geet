import './style.css'

const CA = 'J49ng4YBJZFScibYDexK8AFD93ybuy3ZoWggi11Bpump'
const X_URL = 'https://x.com/geet_sol'

const mark = `<div class="geet-mark" aria-label="GEET logo"><span>G</span><span>E</span><span>E</span><span>T</span></div>`
const ticker = `<div class="ticker" aria-hidden="true"><span>${'GEET WORLD ORDER • '.repeat(14)}</span><span>${'GEET WORLD ORDER • '.repeat(14)}</span></div>`

const app = document.querySelector('#app')
app.innerHTML = `
  <main class="site-shell">
    <section class="hero" id="home">
      <header class="topbar">
        <a class="wordmark" href="#home" aria-label="GEET home">$GEET</a>
        <div class="topbar-right"><span class="status-dot"></span><span>BUILT ON SOLANA</span><a class="x-link" href="${X_URL}" target="_blank" rel="noreferrer">FOLLOW ON X ↗</a></div>
      </header>
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">THE NEW OUTSIDER STANDARD</p>
          <h1>GEET<br /><em>WORLD</em><br />ORDER</h1>
          <p class="hero-sub">For the ones who stayed outside the system and still made it look easy.</p>
          <div class="hero-actions">
            <button class="primary-btn" data-copy="${CA}">COPY CONTRACT <span>↗</span></button>
            <a class="secondary-btn" href="${X_URL}" target="_blank" rel="noreferrer">ENTER THE FEED <span>↗</span></a>
          </div>
          <div class="contract-line"><span>CA</span><code>${CA}</code><button class="copy-small" data-copy="${CA}" aria-label="Copy contract address">COPY</button></div>
        </div>
        <div class="hero-art">
          <div class="art-ring ring-one"></div><div class="art-ring ring-two"></div>
          <div class="art-panel"><div class="art-number">01</div>${mark}<div class="art-caption">NOT LATE.<br /><strong>JUST EARLY.</strong></div></div>
          <div class="sticker sticker-top">$GEET</div><div class="sticker sticker-bottom">NO PERMISSION<br />REQUIRED</div>
        </div>
      </div>
      <div class="hero-footer"><span>SCROLL TO ENTER</span><span class="down-arrow">↓</span><span>EST. 2026 / SOLANA</span></div>
    </section>

    <section class="about" id="about">
      ${ticker}
      <div class="about-inner">
        <div class="section-label">02 / THE THESIS</div>
        <div class="about-content">
          <h2>NOT <span>WAITING.</span><br />JUST <span>GEETING.</span></h2>
          <div class="about-copy"><p><strong>We found the shortcut.</strong></p><p>GEET is a meme coin for anyone who understood the assignment, ignored the timetable, and built their own lane. No gatekeepers. No dress code. No permission slip.</p><p class="blue-note">The world is changing. GEET is already there.</p></div>
        </div>
        <div class="manifesto"><span>GEET</span><span>GEET</span><span>GEET</span><span>GEET</span></div>
      </div>
    </section>

    <section class="signal" id="signal">
      <div class="section-label light">03 / THE SIGNAL</div>
      <div class="signal-grid"><div class="signal-title"><p>THE ONLY<br /><span>SOCIAL</span><br />YOU NEED.</p></div><div class="signal-card"><div class="signal-card-top"><span>LIVE FROM THE OUTSIDE</span><span>↗</span></div><p>One handle. One home. One world order.</p><a href="${X_URL}" target="_blank" rel="noreferrer" class="signal-link">@GEET_SOL <span>↗</span></a></div></div>
      <div class="signal-footer"><span>NO MERCH</span><span>NO DISCORD</span><span>NO DETOURS</span></div>
    </section>

    <footer class="footer" id="footer"><div>${mark}</div><div class="footer-center"><p>$GEET</p><p>GEET WORLD ORDER</p></div><div class="footer-right"><a href="${X_URL}" target="_blank" rel="noreferrer">X ↗</a><button data-copy="${CA}">COPY CA</button></div><p class="disclaimer">$GEET is a memecoin with no intrinsic value or expectation of financial return.</p></footer>
  </main>
  <div class="toast" role="status" aria-live="polite">CONTRACT COPIED</div>
`

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(button.dataset.copy)
    const toast = document.querySelector('.toast')
    toast.classList.add('show')
    setTimeout(() => toast.classList.remove('show'), 1600)
  })
})
