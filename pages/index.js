import { useState, useEffect, useRef, useCallback } from 'react';
import Head from 'next/head';
import { NAV, SECTIONS } from '../data/content';
import SectionContent from '../components/SectionContent';

// ── Scroll-spy using IntersectionObserver ──────────────────────────────────
function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const visibleMap = new Map(ids.map(id => [id, false]));

    const pick = () => {
      for (const id of ids) {
        if (visibleMap.get(id)) { setActiveId(id); return; }
      }
    };

    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { visibleMap.set(id, entry.isIntersecting); pick(); },
        { rootMargin: '-8% 0px -82% 0px', threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach(o => o && o.disconnect());
  }, [ids]);

  return activeId;
}

const SECTION_IDS = NAV.map(n => n.id);

// ── Page ───────────────────────────────────────────────────────────────────
export default function Home() {
  const [lang, setLang]             = useState('en');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const activeId                    = useScrollSpy(SECTION_IDS);
  const navRefs                     = useRef({});

  // Keep active nav item visible inside sidebar
  useEffect(() => {
    if (activeId && navRefs.current[activeId]) {
      navRefs.current[activeId].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeId]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const handleNavClick = useCallback((e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeSidebar();
  }, [closeSidebar]);

  const t = (nav) => lang === 'en' ? nav.en : nav.id_;

  return (
    <>
      <Head>
        <title>VPS Cheatsheet — IPv6 · WARP · Nginx · OpenSID</title>
        <meta name="description" content="VPS cheatsheet: Cloudflare WARP, IPv6, Nginx, PostgreSQL, OpenSID, yt-dlp — Debian/Ubuntu quick reference" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* ── Mobile topbar — hamburger only, NO lang toggle here ── */}
      <header className="topbar">
        <button
          className="menu-btn"
          onClick={() => setSidebarOpen(o => !o)}
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <span className="topbar-title">VPS Cheatsheet</span>
      </header>

      {/* ── Overlay ── */}
      <div
        className={`overlay${sidebarOpen ? ' show' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <div className="page-layout">

        {/* ── Sidebar — lang toggle lives only here ── */}
        <aside className={`sidebar${sidebarOpen ? ' open' : ''}`} aria-label="Navigation">
          <div className="sb-brand">
            <strong>VPS Cheatsheet</strong>
            <span>Debian / Ubuntu · IPv6 · WARP</span>

            {/* ── Single lang toggle ── */}
            <div className="lang-toggle">
              <button
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >EN</button>
              <button
                className={lang === 'id' ? 'active' : ''}
                onClick={() => setLang('id')}
              >ID</button>
            </div>
          </div>

          <nav>
            <ul>
              {NAV.map(nav => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    ref={el => { navRefs.current[nav.id] = el; }}
                    className={activeId === nav.id ? 'active' : ''}
                    onClick={e => handleNavClick(e, nav.id)}
                  >
                    {t(nav)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* ── Main ── */}
        <div className="main-wrapper">
          <main className="main">

            <div className="hero">
              <h1>VPS Cheatsheet</h1>
              <p className="hero-desc">
                {lang === 'en'
                  ? 'Quick reference for VPS setup on Debian/Ubuntu — Cloudflare WARP, IPv6, Nginx, Node.js, Python, OpenSID, yt-dlp, SHA256.'
                  : 'Referensi cepat setup VPS Debian/Ubuntu — Cloudflare WARP, IPv6, Nginx, Node.js, Python, OpenSID, yt-dlp, SHA256.'}
              </p>
              <div className="badges">
                {['Debian 11/12','Ubuntu 20–24','WARP','IPv6','Nginx','Node.js','Python','OpenSID','yt-dlp','SHA256'].map(b => (
                  <span key={b} className="badge">{b}</span>
                ))}
              </div>
            </div>

            <div id="content">
              {NAV.map(nav => {
                const section = SECTIONS[nav.id];
                if (!section) return null;
                const data = lang === 'en' ? section.en : section.id;
                return (
                  <section key={nav.id} id={nav.id} aria-labelledby={`h2-${nav.id}`}>
                    <h2 id={`h2-${nav.id}`}>{data.title}</h2>
                    <SectionContent blocks={data.blocks} />
                  </section>
                );
              })}
            </div>

            <footer style={{
              marginTop: '64px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border)',
              color: 'var(--muted)',
              fontSize: '12px',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
            }}>
              vps-cheatsheet · Next.js SSG · Cloudflare Pages
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
