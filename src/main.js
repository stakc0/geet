import './style.css'

const CA = 'CyTiPRoogW2nqZ6HuBEG1wTwej96hE2kPFBSy1D4pump'
const X_URL = 'https://x.com/geet_sol'
const worldOrder = '<span>GEET WORLD ORDER&nbsp; • &nbsp;</span>'.repeat(18)

const app = document.querySelector('#app')
app.innerHTML = `
<div class="app-frame">
  <main class="snap-scroller">
    <section class="section home" id="home">
      <header class="site-nav">
        <a class="nav-brand" href="#home">$GEET</a>
        <nav><a class="active" href="#home">HOME</a><a href="#about">ABOUT</a><a href="#hub">HUB</a><a href="#void">VOID</a></nav>
        <a class="nav-social" href="${X_URL}" target="_blank" rel="noreferrer">X ↗</a>
      </header>
      <div class="market-strip"><div><small>MARKET CAP</small><strong>LOADING...</strong></div><i></i><div><small>1H CHANGE</small><strong>--%</strong></div></div>
      <div class="home-content"><div class="logo-wrap"><img src="/geet-logo.svg" alt="GEET globe logo" /></div><div class="home-copy"><h1>$GEET</h1><p class="tagline">NOT IN EMPLOYMENT,<br />EDUCATION, OR TRAINING</p><button class="buy-button" data-copy="${CA}">COPY CA</button><a class="social-square" href="${X_URL}" target="_blank" rel="noreferrer" aria-label="Follow GEET on X">𝕏</a></div></div>
      <div class="home-marquee">${worldOrder}${worldOrder}</div><div class="scroll-cue">⌄<span>SCROLL</span></div>
    </section>

    <section class="section about" id="about">
      <div class="section-marquee">${worldOrder}</div>
      <div class="section-inner"><div class="section-kicker">01 / ABOUT GEET</div><div class="about-grid"><div><h2>WHAT IS<br /><span>GEET?</span></h2><p class="lead">Gen Z Economically Exploited Traders.</p></div><div class="body-copy"><p>GEET is the new NEET-level narrative for a generation that was promised financial freedom, then turned into exit liquidity.</p><p>Pump.fun, Dexscreener, Hyperliquid, Axiom, and the rails around them have built a multibillion-dollar attention economy on Gen Z traders. We supplied the clicks, the liquidity, and the culture.</p><p class="blue-copy">We have seen billions extracted. We have not seen a billion-dollar runner built for this demographic. GEET is the next signal.</p></div></div><div class="about-line"><span>NO APPLICATION REQUIRED</span><span>GEET WORLD ORDER</span><span>MADE ON SOLANA</span></div></div>
    </section>

    <section class="section hub" id="hub">
      <div class="section-inner hub-inner"><div class="section-kicker">02 / THE HUB</div><div class="hub-heading"><h2>THE<br /><span>GEET</span><br />HUB.</h2><div class="hub-copy"><p>A home for the permanently online.</p><p>One coin. One culture. One place to find the people who already know.</p><a class="x-cta" href="${X_URL}" target="_blank" rel="noreferrer">ENTER THE X FEED ↗</a></div></div><div class="hub-cards"><div class="hub-card"><b>01</b><span>THE ONLY SOCIAL</span><strong>@GEET_SOL</strong></div><div class="hub-card blue-card"><b>02</b><span>THE CONTRACT</span><button data-copy="${CA}">${CA.slice(0,8)}...${CA.slice(-6)} <em>COPY</em></button></div><div class="hub-card"><b>03</b><span>SOCIAL + MERCH</span><strong>COMING NEXT</strong></div></div></div>
    </section>

    <section class="section void" id="void"><div class="void-marquee">${worldOrder}${worldOrder}</div><div class="void-center"><img src="/geet-logo.svg" alt="GEET globe logo" /><p>WELCOME TO THE<br /><strong>GEET WORLD ORDER</strong></p><a href="${X_URL}" target="_blank" rel="noreferrer">FOLLOW THE SIGNAL ↗</a></div><div class="void-footer"><span>$GEET</span><span>SOCIAL + MERCH INCOMING.</span><span>CA: ${CA}</span></div></section>
  </main>
</div><div class="video-modal" id="video-modal" role="dialog" aria-modal="true" aria-label="GEET video"><div class="video-backdrop" data-close-video></div><div class="video-card"><button class="video-close" data-close-video aria-label="Close video">×</button><video src="/geet-popup.mp4" autoplay muted loop playsinline controls></video><div class="video-label"><span>GEET WORLD ORDER</span><span>PLAYING NOW</span></div></div></div><div class="toast">CONTRACT COPIED</div>`

document.querySelectorAll('[data-copy]').forEach((button) => button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(button.dataset.copy) } catch { return }
  const toast = document.querySelector('.toast'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1500)
}))

const videoModal = document.querySelector('#video-modal')
const closeVideo = () => { videoModal.classList.remove('open'); sessionStorage.setItem('geet-video-seen', '1') }
if (!sessionStorage.getItem('geet-video-seen')) videoModal.classList.add('open')
videoModal.querySelectorAll('[data-close-video]').forEach((element) => element.addEventListener('click', closeVideo))
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && videoModal.classList.contains('open')) closeVideo() })
