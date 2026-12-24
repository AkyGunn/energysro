import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { about, base, gallery, intro, maintenance, overview, serviceIntro, services, servicesIntro } from './content';
import './style.css';

function Bolt() {
  return (
    <svg className="brand-bolt" viewBox="0 0 72 24" aria-hidden="true">
      <path d="M2 14 33 2 28 9h42L39 22l5-8H2Z" fill="currentColor" />
    </svg>
  );
}

function Arrow({ direction = 'right' }) {
  return (
    <svg className={direction === 'down' ? 'arrow-down' : ''} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Brand({ following = false }) {
  return (
    <a className={following ? 'brand brand-following' : 'brand'} href={base} aria-label="On Solar Energy s.r.o., domů">
      <span>on <span className="brand-accent">solar</span></span>
      <Bolt />
    </a>
  );
}

function Navbar({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const hasScrolled = window.scrollY > 72;
      setScrolled(hasScrolled);
      if (hasScrolled) setMenuOpen(false);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Brand following={scrolled} />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Zavřít menu' : 'Otevřít menu'}
          aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Hlavní navigace">
          <div className="nav-group">
            <a className={page === 'home' ? 'nav-active' : ''} href={base} onClick={() => setMenuOpen(false)}>Domů</a>
            <a className={page === 'about' ? 'nav-active' : ''} href="#/o-nas" onClick={() => setMenuOpen(false)}>O nás</a>
          </div>
          <div className="nav-group">
            <a href="#sluzby" onClick={() => setMenuOpen(false)}>Služby</a>
            <a className={page === 'contact' ? 'nav-active' : ''} href="#/kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="domu" aria-labelledby="hero-title">
      <img className="hero-image" src={`${base}hero-solar.jpeg`} alt="Rodinný dům se solárními panely na střeše" />
      <div className="hero-shade" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Energetická řešení</div>
          <h1 id="hero-title">Energie pro<br />budoucnost<span className="hero-dot">.</span></h1>
          <p>Solární energie a moderní řešení pro váš domov i podnikání.</p>
          <a className="hero-cta" href="#/o-nas">
            Poznejte nás <span className="cta-arrow"><Arrow direction="down" /></span>
          </a>
        </div>
      </div>
      <div className="hero-caption" aria-hidden="true"><span /> SOLÁRNÍ ENERGIE</div>
    </section>
  );
}

const iconPaths = {
  solar: <><path d="M5 13h22l3 13H2l3-13Zm-2 6h25M11 13l-2 13m12-13 2 13M16 26v4m-5 0h10" /><circle cx="16" cy="5" r="3" /><path d="M16 0v1m-7 4h2m10 0h2" /></>,
  wind: <><circle cx="16" cy="12" r="2" /><path d="M16 14v16m-5 0h10M15 10 12 2q-1-2 1-2 5 4 5 10m0 3 9 1q3 1 2 3-6 2-12-3m-3-1-8 6q-3 1-3-1 2-5 10-8" /></>,
  panel: <><rect x="5" y="2" width="22" height="28" rx="3" /><path d="M9 7h14M10 13h4v6h-4zm8 0h4v6h-4zM10 24h12" /></>,
  charge: <><rect x="5" y="2" width="17" height="27" rx="3" /><path d="M9 7h9v6H9zm13 10h3q4 0 4 4v3q0 3-3 3h-1m1-13v4m4-4v4M10 29v2m7-2v2" /></>,
  design: <><path d="m4 25 18-18 5 5L9 30H4v-5Zm15-15 5 5M4 5h10m-10 5h6M4 15h3" /><path d="m22 7 3-3q2-2 4 0t0 4l-2 4" /></>,
  permit: <><path d="M8 2h12l7 7v21H8zM20 2v8h7M12 15h10m-10 5h10m-10 5h6" /></>,
};

function Services() {
  return (
    <section className="section services-section" id="sluzby">
      <div className="content-width">
        <div className="section-heading">
          <div className="section-label">01 / Naše nabídka</div>
          <h2>Služby</h2>
          <p>{servicesIntro}</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.icon}>
              <div className="service-card-top">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {iconPaths[service.icon]}
                </svg>
                <span>0{index + 1}</span>
              </div>
              <h3>{service.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Maintenance() {
  return (
    <section className="section maintenance-section">
      <div className="content-width maintenance-layout">
        <div className="maintenance-image">
          <img src={gallery[12].src} alt={gallery[12].alt} loading="lazy" />
        </div>
        <div className="maintenance-copy">
          <div className="section-label">02 / Servis</div>
          <h2>Profesionální servis a údržba</h2>
          <p>{serviceIntro}</p>
        </div>
        <div className="maintenance-details">
          <h3>Servis, údržba a opravy</h3>
          <ul>{maintenance.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (selected !== null) {
      if (!element.open) element.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = previous; };
    }
    if (element.open) element.close();
  }, [selected]);

  function move(step) {
    setSelected((current) => (current + step + gallery.length) % gallery.length);
  }

  return (
    <section className="section gallery-section" id="galerie">
      <div className="content-width">
        <div className="section-heading">
          <div className="section-label">03 / Fotografie</div>
          <h2>Galerie</h2>
          <p>Solární instalace, nabíjecí stanice a práce našeho týmu.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <button className="gallery-item" key={item.src} type="button" onClick={() => setSelected(index)} aria-label={`Zvětšit fotografii: ${item.alt}`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery-zoom" aria-hidden="true">+</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="lightbox" onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
        }}>
        {selected !== null && (
          <div className="lightbox-content">
            <button className="lightbox-close" type="button" aria-label="Zavřít galerii" onClick={() => setSelected(null)}>×</button>
            <img src={gallery[selected].src} alt={gallery[selected].alt} />
            <div className="lightbox-controls">
              <button type="button" aria-label="Předchozí fotografie" onClick={() => move(-1)}>←</button>
              <span>{gallery[selected].alt} · {selected + 1} / {gallery.length}</span>
              <button type="button" aria-label="Další fotografie" onClick={() => move(1)}>→</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <section className="section intro-section">
        <div className="content-width intro-layout">
          <div>
            <div className="section-label">Energie pro váš domov</div>
            <h2>Proměňte svůj dům v chytrý domov</h2>
            <p>{intro}</p>
          </div>
          <img src={gallery[5].src} alt={gallery[5].alt} loading="lazy" />
        </div>
      </section>
      <Services />
      <Maintenance />
      <section className="section overview-section">
        <div className="content-width overview-copy">
          <div className="section-label">Naše řešení</div>
          <h2>Obnovitelná energie v praxi</h2>
          <p>{overview}</p>
        </div>
      </section>
      <Gallery />
    </main>
  );
}

function InformationPage({ page }) {
  const isAbout = page === 'about';
  return (
    <main className="section info-page">
      <div className="content-width overview-copy">
        <div className="section-label">On Solar Energy s.r.o.</div>
        <h1>{isAbout ? 'Kdo jsme' : 'Kontakt'}</h1>
        {isAbout && <p>{about}</p>}
        <dl className="info-details">
          <div>
            <dt>E-mail</dt>
            <dd><a href="mailto:jiri.polivka@pwe-in.cz">jiri.polivka@pwe-in.cz</a></dd>
          </div>
          {isAbout ? (
            <div>
              <dt>Web</dt>
              <dd><a href="https://www.pwe-in.cz" target="_blank" rel="noreferrer">www.pwe-in.cz</a></dd>
            </div>
          ) : (
            <div>
              <dt>Telefon</dt>
              <dd><a href="tel:+420776518000">+420 776 518 000</a></dd>
            </div>
          )}
        </dl>
        <a className="back-link" href={base}>← Zpět na úvod</a>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <strong>On Solar Energy s.r.o.</strong>
        <nav aria-label="Navigace v zápatí">
          <a href="#/o-nas">O nás</a><a href="#sluzby">Služby</a><a href="#/kontakt">Kontakt</a>
        </nav>
      </div>
    </footer>
  );
}

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const page = hash === '#/o-nas' ? 'about' : hash === '#/kontakt' ? 'contact' : 'home';

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  useEffect(() => {
    if (hash === '#sluzby' || hash === '#galerie') {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    document.title = page === 'about' ? 'O nás | On Solar Energy s.r.o.' : page === 'contact' ? 'Kontakt | On Solar Energy s.r.o.' : 'On Solar Energy s.r.o.';
  }, [hash, page]);
  return (
    <>
      <Navbar page={page} />
      {page === 'home' ? <Home /> : <InformationPage page={page} />}
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
);
