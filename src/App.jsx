import { useEffect, useMemo, useState } from 'react'
import { Phone, Clock, MapPin, Footprints, Check, Home, ShieldCheck, Languages, ArrowDown, Fuel } from 'lucide-react'
import { LANGS, T, serviceEnglish } from './data/i18n.js'
import { SERVICES, HOME_EXTRA, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from './data/site.js'
import ServiceIcon, { WhatsAppIcon } from './components/Icons.jsx'

const SIZES = ['size-1', 'size-2', 'size-3']
const HERO_PHOTO =
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=70'

const rupee = (n) => `₹${n.toLocaleString('en-IN')}`

function readStored(key, fallback, allowed) {
  try {
    const v = localStorage.getItem(key)
    return v !== null && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [lang, setLang] = useState(() => readStored('dv-lang', 'en', LANGS.map((l) => l.code)))
  const [size, setSize] = useState(() => Number(readStored('dv-size', '0', ['0', '1', '2'])))
  const [picked, setPicked] = useState([])
  const [photoOk, setPhotoOk] = useState(true)
  const t = T[lang]

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang)
    document.documentElement.lang = meta.htmlLang
    document.documentElement.dataset.lang = lang
    try {
      localStorage.setItem('dv-lang', lang)
    } catch {}
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.remove(...SIZES)
    document.documentElement.classList.add(SIZES[size])
    try {
      localStorage.setItem('dv-size', String(size))
    } catch {}
  }, [size])

  const totals = useMemo(() => {
    const list = SERVICES.filter((s) => picked.includes(s.id))
    const shop = list.reduce((sum, s) => sum + s.price, 0)
    return { count: list.length, shop, home: shop + list.length * HOME_EXTRA }
  }, [picked])

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const CallButton = ({ label = t.call, className = '' }) => (
    <a className={`btn btn-call ${className}`} href={`tel:${PHONE_TEL}`}>
      <Phone size={26} strokeWidth={2.6} aria-hidden="true" />
      <span>
        {label}
        <small className="btn-num">{PHONE_DISPLAY}</small>
      </span>
    </a>
  )

  const WaButton = ({ text, className = '' }) => (
    <a className={`btn btn-wa ${className}`} href={whatsappLink(text)} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />
      <span>{t.whatsapp}</span>
    </a>
  )

  return (
    <>
      <a className="skip" href="#prices">
        {t.seePrices}
      </a>

      {/* ---------- Language and text size: the first thing anyone sees ---------- */}
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="lang" role="group" aria-label={t.langLabel}>
            <Languages size={24} aria-hidden="true" className="lang-icon" />
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.htmlLang}
                className={`lang-btn ${lang === l.code ? 'is-on' : ''}`}
                aria-pressed={lang === l.code}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <div className="size" role="group" aria-label={t.textSize}>
            <span className="size-label">{t.textSize}</span>
            <button type="button" className="size-btn" onClick={() => setSize((s) => Math.max(0, s - 1))} disabled={size === 0} aria-label={t.smaller}>
              A−
            </button>
            <button type="button" className="size-btn size-btn-big" onClick={() => setSize((s) => Math.min(2, s + 1))} disabled={size === 2} aria-label={t.bigger}>
              A+
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Header ---------- */}
      <header className="header">
        <div className="wrap header-inner">
          <a href="#top" className="logo" aria-label={t.brandName}>
            <span className="logo-mark" aria-hidden="true">
              <ServiceIcon name="scissors" size={30} />
            </span>
            <span className="logo-text">
              <strong>Devi Vilas</strong>
              <span>{t.brandSub}</span>
            </span>
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#prices">{t.navPrices}</a>
            <a href="#home-service">{t.navHome}</a>
            <a href="#visit">{t.navVisit}</a>
          </nav>
          <a className="header-call" href={`tel:${PHONE_TEL}`}>
            <Phone size={22} strokeWidth={2.6} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-text">
              <p className="badge-men">
                <ShieldCheck size={22} aria-hidden="true" /> {t.onlyMen}
              </p>
              <h1>{t.heroTitle}</h1>
              <p className="lead">{t.heroText}</p>
              <div className="hero-actions">
                <CallButton />
                <WaButton text={t.waShopText} />
              </div>
              <a className="link-down" href="#prices">
                {t.seePrices} <ArrowDown size={22} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-visual">
              {photoOk ? (
                <img
                  src={HERO_PHOTO}
                  alt=""
                  width="1000"
                  height="1250"
                  fetchpriority="high"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <div className="hero-fallback" aria-hidden="true">
                  <ServiceIcon name="scissors" size={160} />
                </div>
              )}
              <div className="price-stamp">
                <span>{t.services.haircut.name}</span>
                <strong>{rupee(130)}</strong>
              </div>
            </div>
          </div>

          <div className="wrap">
            <ul className="trust">
              {t.trust.map((item) => (
                <li key={item}>
                  <Check size={26} strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Prices ---------- */}
        <section id="prices" className="section">
          <div className="wrap">
            <h2>{t.pricesTitle}</h2>
            <p className="section-note">{t.pricesNote}</p>

            <ul className="price-grid">
              {SERVICES.map((s) => {
                const name = t.services[s.id].name
                return (
                  <li key={s.id} className="price-card">
                    <div className="price-head">
                      <span className="price-icon">
                        <ServiceIcon name={s.icon} />
                      </span>
                      <div>
                        <h3>{name}</h3>
                        {lang !== 'en' && <p className="en-name" lang="en">{serviceEnglish(s.id)}</p>}
                      </div>
                    </div>
                    <p className="price-desc">{t.services[s.id].desc}</p>
                    <div className="price-row">
                      <div className="price-shop">
                        <span>{t.atShop}</span>
                        <strong>{rupee(s.price)}</strong>
                      </div>
                      <div className="price-home">
                        <span>
                          <Home size={18} aria-hidden="true" /> {t.atHome}
                        </span>
                        <strong>{rupee(s.price + HOME_EXTRA)}</strong>
                        <em>{t.plusPetrol}</em>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="fine">
              <Fuel size={20} aria-hidden="true" /> {t.homePriceNote}
            </p>
          </div>
        </section>

        {/* ---------- Home service ---------- */}
        <section id="home-service" className="section section-dark">
          <div className="wrap">
            <div className="home-head">
              <span className="home-icon" aria-hidden="true">
                <Home size={44} strokeWidth={2.4} />
              </span>
              <div>
                <h2>{t.homeTitle}</h2>
                <p className="section-note">{t.homeText}</p>
              </div>
            </div>

            <div className="home-grid">
              <div className="steps-box">
                <h3>{t.stepsTitle}</h3>
                <ol className="steps">
                  {t.steps.map((step, i) => (
                    <li key={i}>
                      <span className="step-num" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rule-box">
                <h3>{t.homeRuleTitle}</h3>
                <p className="rule">{t.homeRule}</p>
                <p className="rule-example">
                  {t.services.haircut.name}: {rupee(130)} + {rupee(HOME_EXTRA)} = <strong>{rupee(130 + HOME_EXTRA)}</strong>{' '}
                  {t.plusPetrol}
                </p>
                <p className="petrol">
                  <Fuel size={24} aria-hidden="true" />
                  <span>{t.petrolNote}</span>
                </p>
                <div className="home-actions">
                  <CallButton label={t.bookHome} className="btn-block" />
                  <WaButton text={t.waHomeText} className="btn-block" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Total calculator ---------- */}
        <section id="total" className="section section-soft">
          <div className="wrap">
            <h2>{t.calcTitle}</h2>
            <p className="section-note">{t.calcHelp}</p>

            <div className="calc">
              <ul className="calc-list">
                {SERVICES.map((s) => {
                  const on = picked.includes(s.id)
                  return (
                    <li key={s.id}>
                      <button type="button" className={`calc-item ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(s.id)}>
                        <span className="tick" aria-hidden="true">
                          {on && <Check size={28} strokeWidth={3.5} />}
                        </span>
                        <span className="calc-name">{t.services[s.id].name}</span>
                        <span className="calc-price">{rupee(s.price)}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className="calc-total" aria-live="polite">
                {totals.count === 0 ? (
                  <p className="calc-empty">{t.nothing}</p>
                ) : (
                  <>
                    <div className="total-row">
                      <span>{t.totalShop}</span>
                      <strong>{rupee(totals.shop)}</strong>
                    </div>
                    <div className="total-row total-home">
                      <span>
                        <Home size={22} aria-hidden="true" /> {t.totalHome}
                      </span>
                      <strong>{rupee(totals.home)}</strong>
                    </div>
                    <p className="total-petrol">{t.plusPetrol}</p>
                    <button type="button" className="btn-clear" onClick={() => setPicked([])}>
                      {t.clear}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Visit ---------- */}
        <section id="visit" className="section">
          <div className="wrap">
            <h2>{t.visitTitle}</h2>
            <div className="visit-grid">
              <div className="info-card">
                <Clock size={36} aria-hidden="true" />
                <h3>{t.hoursTitle}</h3>
                <p>{t.hours}</p>
              </div>
              <div className="info-card">
                <Footprints size={36} aria-hidden="true" />
                <h3>{t.onlyMen}</h3>
                <p>{t.walkin}</p>
              </div>
              <div className="info-card">
                <MapPin size={36} aria-hidden="true" />
                <h3>{t.addressTitle}</h3>
                <p>{t.address}</p>
              </div>
            </div>

            <div className="big-call">
              <p>{t.callLine}</p>
              <a href={`tel:${PHONE_TEL}`} className="big-number">
                <Phone size={40} strokeWidth={2.6} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>{t.footer}</p>
          <div className="lang lang-footer" role="group" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.htmlLang}
                className={`lang-btn ${lang === l.code ? 'is-on' : ''}`}
                aria-pressed={lang === l.code}
                onClick={() => {
                  setLang(l.code)
                  window.scrollTo({ top: 0 })
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* ---------- Always-visible call bar on phones ---------- */}
      <div className="mobile-bar">
        <a className="mb-call" href={`tel:${PHONE_TEL}`}>
          <Phone size={26} strokeWidth={2.6} aria-hidden="true" /> {t.call}
        </a>
        <a className="mb-wa" href={whatsappLink(t.waShopText)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {t.whatsapp}
        </a>
      </div>
    </>
  )
}
