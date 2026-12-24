import { useEffect, useState } from 'react'

const siteBase = import.meta.env.BASE_URL

const linksLeft = [
  ['O nás', '/o-nas'],
  ['Činnosti', '#cinnosti'],
]

const linksRight = [
  ['Certifikát', '#certifikat'],
  ['Kontakt', '#kontakt'],
]

const mapsSearchUrl = 'https://www.google.com/maps/search/?api=1&query=Evropsk%C3%A1%20650%2F106%2C%20Praha%206%2C%20160%2000'
const mapsEmbedUrl = 'https://maps.google.com/maps?q=Evropsk%C3%A1+650%2F106%2C+Praha+6%2C+160+00&output=embed'

const activities = [
  {
    title: 'Zakázkové návrhy a krejčovství na míru',
    text: 'Navrhujeme a vyrábíme oděvy od nuly – svatební a zásnubní šaty, obleky i každodenní oblečení – přesně podle tělesných mír a osobního stylu každého klienta.',
    image: `${siteBase}activity-custom-tailoring.jpeg`,
    alt: 'Krejčová pracuje na oděvu uprostřed ateliéru plného látek',
  },
  {
    title: 'Design a ilustrace',
    text: 'Vytváříme módní skici podle představ našich klientů i aktuálních sezónních trendů a pomáháme s výběrem látek.',
    image: `${siteBase}activity-design.jpeg`,
    alt: 'Návrhářka připravuje střihy na velkém pracovním stole',
  },
  {
    title: 'Konstrukce střihů a stříhání',
    text: 'Vyvíjíme technické střihy pro naše návrhy pomocí technik plošné konstrukce nebo drapování a provádíme přesné stříhání látek.',
  },
  {
    title: 'Výroba vzorků',
    text: 'Pomáháme značkám a návrhářům připravit kolekce pro sériovou výrobu – vyvíjíme modely a šijeme první prototypy.',
    image: `${siteBase}activity-sample-making.jpeg`,
    alt: 'Šicí stroje a krejčovské vybavení v ateliéru',
  },
  {
    title: 'Úpravy a dokončovací detaily',
    text: 'Upravujeme oděvy tak, aby perfektně seděly, a doplňujeme jemné detaily, jako jsou korálky, výšivky nebo pečlivě umístěné knoflíky.',
  },
]

const gallery = [
  { src: `${siteBase}gallery-1.jpeg`, alt: 'Módní návrhářský tým připravuje návrhy u společného stolu' },
  { src: `${siteBase}gallery-2.jpeg`, alt: 'Studentky společně pracují na konstrukci střihů' },
  { src: `${siteBase}gallery-3.jpeg`, alt: 'Pracovní prostor krejčovské dílny s figurínami a látkami' },
  { src: `${siteBase}gallery-4.jpeg`, alt: 'Zkouška oděvu na krejčovské figuríně v ateliéru' },
  { src: `${siteBase}gallery-5.jpeg`, alt: 'Detail průmyslového šicího stroje a černé látky' },
  { src: `${siteBase}gallery-6.jpeg`, alt: 'Osvědčení společnosti Krejčovský ateliér VLNAX.CZ', certificate: true },
]

function NavLinks({ links, className, isSubpage, onNavigate }) {
  return (
    <div className={`nav-links ${className}`}>
      {links.map(([label, href]) => {
        const target = label === 'O nás'
          ? `${siteBase}#/o-nas`
          : label === 'Certifikát'
            ? `${siteBase}#/certifikat`
          : label === 'Kontakt'
            ? `${siteBase}#/kontakt`
          : isSubpage && href.startsWith('#')
            ? `${siteBase}${href}`
            : href
        return (
          <a
            href={target}
            key={label}
            onClick={(event) => {
              if (target.includes('#/')) {
                event.preventDefault()
                onNavigate(target)
              }
            }}
          >
            {label}
          </a>
        )
      })}
    </div>
  )
}

function AboutPage() {
  return (
    <section className="about-section standalone-about" id="o-nas" aria-labelledby="about-title">
      <div className="about-card">
        <header className="about-heading">
          <span className="section-kicker">OSOBNÍ PŘÍBĚH</span>
          <h1 id="about-title">Kdo jsem?</h1>
        </header>
        <div className="about-story">
          <article className="about-row">
            <h2>Vzdělání</h2>
            <p>Jmenuji se Ivana Albrechtová. Bakalářské studium na UMPRUM jsem absolvovala pod vedením profesorky Liběny Rochové, magisterské studium pak pod vedením kostýmní výtvarnice Simony Rybákové.</p>
          </article>
          <article className="about-row">
            <h2>Praxe</h2>
            <p>Od roku 2015 sbírám cenné zkušenosti v módním průmyslu, mimo jiné jsem absolvovala stáž v ateliéru Zuzany Kubíčkové. Má tvorba byla opakovaně představena na Mercedes-Benz Prague Fashion Week v rámci prezentací Ateliéru designu oděvu a obuvi UMPRUM.</p>
          </article>
          <article className="about-row">
            <h2>Autorské kolekce</h2>
            <p>V roce 2024 jsem zvítězila v soutěži Van Graaf Junior Talent. V září téhož roku jsem na Mercedes-Benz Prague Fashion Week uvedla svou autorskou kolekci <em>Allure</em>. V roce 2025 jsem na stejné akci představila kolekci <em>The Dress Diary</em>.</p>
          </article>
          <article className="about-row">
            <h2>Zaměření</h2>
            <p>Profesně se věnuji především zakázkové tvorbě a výrobě limitovaných kolekcí. Významnou součástí mé práce je také kostýmní výtvarnictví pro taneční představení.</p>
          </article>
        </div>
        <footer className="about-signature">
          <span>Majitelka ateliéru</span>
          <strong>Ivana Albrechtová</strong>
        </footer>
        <a className="certificate-back about-back" href={`${siteBase}#top`}>Zpět na úvodní stránku</a>
      </div>
    </section>
  )
}

function CertificatePage() {
  return (
    <section className="certificate-page" aria-labelledby="certificate-title">
      <div className="certificate-copy">
        <span className="section-kicker">OCENĚNÍ ATELIÉRU · 2020</span>
        <h1 id="certificate-title">Prověřená společnost</h1>
        <p className="certificate-lead">Krejčovský ateliér VLNAX.CZ získal certifikát Prověřená společnost.</p>
        <p>Certifikát se uděluje firmám, u kterých průzkum nezjistil negativní recenze od zákazníků ani obchodních partnerů. Hodnocení vychází z monitorování veřejně dostupných recenzí.</p>
        <dl className="certificate-details">
          <div><dt>Rok udělení</dt><dd>2020</dd></div>
          <div><dt>Datum průzkumu</dt><dd>20. 2. 2020</dd></div>
          <div><dt>Vydavatel</dt><dd>Centrum výzkumu názorů klientů s.r.o.</dd></div>
        </dl>
        <a className="certificate-back" href={`${siteBase}#top`}>Zpět na úvodní stránku</a>
      </div>
      <figure className="certificate-photo">
        <img src={`${siteBase}gallery-6.jpeg`} alt="Fotografie certifikátu Prověřená společnost a označení ateliéru VLNAX.CZ" />
        <figcaption>Certifikát Prověřená společnost · 2020</figcaption>
      </figure>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <header className="contact-heading">
        <span className="section-kicker">VLNAX.CZ · PRAHA 6</span>
        <h1 id="contact-title">Kontakt</h1>
      </header>
      <div className="contact-layout">
        <div className="contact-details">
          <section className="contact-detail">
            <h2>Adresa</h2>
            <address>Evropská 650/106<br />Praha 6, 160 00</address>
            <a className="contact-map-link" href={mapsSearchUrl} target="_blank" rel="noreferrer">Otevřít v Mapách Google</a>
          </section>
          <section className="contact-detail">
            <h2>Telefon</h2>
            <a href="tel:+420233544944">233 544 944</a>
            <a href="tel:+420702073848">702 073 848</a>
          </section>
          <section className="contact-detail">
            <h2>E-mail</h2>
            <a href="mailto:info@vlnax.cz">info@vlnax.cz</a>
          </section>
        </div>
        <div className="contact-map">
          <iframe
            src={mapsEmbedUrl}
            title="Mapa adresy Krejčovského ateliéru VLNAX.CZ v Praze 6"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer" id="kontakt">
      <div className="footer-brand">
        <a className="footer-wordmark" href={`${siteBase}#top`}>KREJČOVSKÝ ATELIÉR <span>VLNAX.CZ</span></a>
        <p>Návrhy, střihy a krejčovství na míru.</p>
      </div>
      <div className="footer-contact">
        <div><h2>Adresa</h2><address>Evropská 650/106<br />Praha 6, 160 00</address></div>
        <div><h2>Telefon</h2><a href="tel:+420233544944">233 544 944</a><a href="tel:+420702073848">702 073 848</a></div>
        <div><h2>E-mail</h2><a href="mailto:info@vlnax.cz">info@vlnax.cz</a></div>
      </div>
      <div className="footer-map-wrap">
        <div className="footer-map">
          <iframe src={mapsEmbedUrl} title="Mapa adresy ateliéru v Praze 6" loading="lazy" tabIndex="-1" />
        </div>
        <a className="footer-map-link" href={mapsSearchUrl} target="_blank" rel="noreferrer">Evropská 650/106 · Zobrazit mapu</a>
      </div>
    </footer>
  )
}

export default function App() {
  const [hasScrolled, setHasScrolled] = useState(false)
  const getCurrentPath = () => window.location.hash.startsWith('#/')
    ? window.location.hash.slice(1).split('#')[0].replace(/\/+$/, '')
    : window.location.pathname.replace(/\/+$/, '') || '/'
  const [currentPath, setCurrentPath] = useState(getCurrentPath)
  const isCertificatePage = currentPath === '/certifikat'
  const isAboutPage = currentPath === '/o-nas'
  const isContactPage = currentPath === '/kontakt'
  const isSubpage = isCertificatePage || isAboutPage || isContactPage

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 12)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    const updatePath = () => setCurrentPath(getCurrentPath())
    window.addEventListener('popstate', updatePath)
    window.addEventListener('hashchange', updatePath)
    return () => {
      window.removeEventListener('popstate', updatePath)
      window.removeEventListener('hashchange', updatePath)
    }
  }, [])

  const navigateToPage = (target) => {
    window.history.pushState({}, '', target)
    setCurrentPath(getCurrentPath())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    document.title = isCertificatePage
      ? 'Certifikát | Krejčovský ateliér VLNAX.CZ'
      : isAboutPage
        ? 'O nás | Krejčovský ateliér VLNAX.CZ'
        : isContactPage
          ? 'Kontakt | Krejčovský ateliér VLNAX.CZ'
          : 'Krejčovský ateliér VLNAX.CZ'
  }, [isAboutPage, isCertificatePage, isContactPage])

  return (
    <>
      <header className="site-header">
        <a className={`wordmark${hasScrolled ? ' is-scrolled' : ''}`} href={`${siteBase}#top`} aria-label="Krejčovský ateliér – úvodní stránka">
          <span className="brand-name">KREJČOVSKÝ ATELIÉR</span>
          <span className="brand-domain">VLNAX.CZ</span>
        </a>
        <nav className="main-nav" aria-label="Hlavní navigace">
          <span className="nav-rule" />
          <NavLinks links={linksLeft} className="nav-left" isSubpage={isSubpage} onNavigate={navigateToPage} />
          <NavLinks links={linksRight} className="nav-right" isSubpage={isSubpage} onNavigate={navigateToPage} />
          <span className="nav-rule" />
        </nav>
      </header>

      <main id="top">
        {isCertificatePage ? <CertificatePage /> : isAboutPage ? <AboutPage /> : isContactPage ? <ContactPage /> : <>
        <div className="hero">
          <section className="hero-card hero-left">
            <div className="image-frame image-frame-left">
              <img src={`${siteBase}image-1.jpeg`} alt="Profesionální šicí stroj v ateliéru zalitém sluncem" />
            </div>
            <p className="hero-caption">Pečlivost v každém detailu,<br />charakter v každém stehu.</p>
          </section>

          <section className="hero-card hero-right">
            <p className="hero-caption">Chytré a funkční textilie,<br />nadčasový přístup.</p>
            <div className="image-frame image-frame-right">
              <img src={`${siteBase}image-2.jpeg`} alt="Krejčová šije růžovou látku v ateliéru" />
            </div>
          </section>
        </div>

        <section className="opening-section" aria-labelledby="opening-title">
          <header className="opening-heading">
            <span className="section-kicker">NAVŠTIVTE NÁS</span>
            <h2 id="opening-title">Otevírací doba</h2>
          </header>
          <div className="opening-columns">
            <div className="opening-panel">
              <h3>Běžná otevírací doba</h3>
              <dl className="opening-list">
                <div><dt>Po–Út</dt><dd>9:00–18:00</dd></div>
                <div><dt>St</dt><dd>Zavřeno</dd></div>
                <div><dt>Čt–Pá</dt><dd>9:00–18:00</dd></div>
                <div><dt>So–Ne</dt><dd>Víkend</dd></div>
              </dl>
            </div>
            <div className="opening-panel holiday-panel">
              <h3>Dovolená</h3>
              <dl className="opening-list">
                <div><dt>Dovolená</dt><dd>23. 9. 2022–27. 9. 2022</dd></div>
                <div><dt>Letní dovolená</dt><dd>1. 7. 2022–8. 7. 2022</dd></div>
                <div><dt>Zimní dovolená</dt><dd>20. 12. 2022–6. 1. 2023</dd></div>
              </dl>
              <p className="holiday-note">O státních svátcích máme zavřeno.</p>
            </div>
          </div>
          <p className="opening-promise">Díky našemu modernímu strojovému parku a zkušenému týmu už nemusíte čekat celé dny.</p>
        </section>

        <section className="activities-section" id="cinnosti">
          <div className="section-heading">
            <span className="section-kicker">VLNAX.CZ · ATELIÉR</span>
            <h2>Náš ateliér módního návrhářství a konfekce</h2>
            <p className="activities-lead">Sdružujeme pod jednou střechou návrhářskou tvorbu na zakázku, konstrukci střihů, šití vzorků i butikovou výrobu.</p>
            <p className="activities-intro">Řídíme celý životní cyklus oděvu – od počátečního konceptu až po finální produkt – včetně návrhu, tvorby střihů, šití a personalizovaných úprav. Mezi naše hlavní oblasti odbornosti patří:</p>
          </div>

          <div className="activity-list">
            {activities.map((activity, index) => (
              <article className={`activity-row${activity.image ? '' : ' without-image'}`} key={activity.title}>
                <span className="activity-number">0{index + 1}</span>
                <div className="activity-copy">
                  <h2>{activity.title}</h2>
                  <p>{activity.text}</p>
                </div>
                {activity.image && (
                  <div className="activity-image">
                    <img src={activity.image} alt={activity.alt} loading="lazy" />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <span className="section-kicker">Z NAŠEHO ATELIÉRU</span>
            <h2 id="gallery-title">Galerie</h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <figure className={`gallery-item${item.certificate ? ' gallery-certificate' : ''}`} key={item.src}>
                <div className="gallery-image">
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </div>
                <figcaption>{String(index + 1).padStart(2, '0')}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        </>}
      </main>
      <SiteFooter />
    </>
  )
}
