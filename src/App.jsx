import { useEffect, useRef, useState } from 'react';
import { Music2, VolumeX, CalendarDays, Clock3, Sparkles, Flower2, ChevronDown, MapPin } from 'lucide-react';
import GoldDust from './components/GoldDust';

const wedding = {
  bride: 'Shrutika Dashrathne',
  groom: 'Chirag Pede',
  date: 'Friday, 29 January 2027',
  address: 'Pune, Maharashtra, India',
  venues: [
    {
      type: 'Wedding',
      name: 'Prathmesh Resort, Khed Shivapur',
      address: 'Sr. No. 205, At Post Salwade, Tal. Bhor, near Khedshivapur Toll Plaza, Pune, Maharashtra 412213',
      mapSearch: 'Prathmesh Resort, Sr. No. 205, At Post Salwade, Tal. Bhor, near Khedshivapur Toll Plaza, Pune, Maharashtra 412213',
      directionsUrl: 'https://maps.app.goo.gl/CXYLYBS21ysiqjDf6'
    },
    {
      type: 'Reception',
      name: 'Choudhary Farms Celebration Lawn & Hall',
      address: 'Near Outer Ring Road, Umred Rd, Vihirgaon, Maharashtra 440034',
      mapSearch: 'Choudhary Farms Celebration Lawn & Hall, Near Outer Ring Road, Umred Rd, Vihirgaon, Maharashtra 440034',
      directionsUrl: 'https://www.google.co.in/maps/place/Choudhary+Farms+Celebration+Lawn+%26+Hall/@21.0829363,42.2482288,4z/data=!4m7!3m6!1s0x3bd4b9debedd2557:0x209982965c54a5d1!8m2!3d21.0829363!4d79.1622913!15sChZjaGF1ZGhhcnkgZmFybXMgbmFncHVyWhgiFmNoYXVkaGFyeSBmYXJtcyBuYWdwdXKSAQ13ZWRkaW5nX3ZlbnVl4AEA!16s%2Fg%2F11p02pmnwt!18m1!1e1'
    }
  ],
  events: [
    { name: 'Engagement & Sangeet', date: '28 January 2027', time: '6:30 PM onwards', note: 'An evening of music, blessings and celebration.', image: '/images/engagement-sangeet.png', imageAlt: 'Illustration of the couple celebrating their engagement in formal attire' },
    { name: 'Haldi', date: '28 January 2027', time: '10:00 PM onwards', note: 'A night to remember with laughter and turmeric.', image: '/images/haldi.png', imageAlt: 'Illustration of the couple in yellow Haldi outfits' },
    { name: 'Wedding Ceremony', date: '29 January 2027', time: '12:00 PM onwards', note: 'As we begin our forever, surrounded by love.', image: '/images/wedding-ceremony.png', imageAlt: 'Illustration of the couple in traditional wedding attire' },
    { name: 'Reception', date: '31 January 2027', time: '6:30 PM onwards', note: 'Dinner, greeting and memories to cherish.', image: '/images/reception.png', imageAlt: 'Illustration of the couple in reception attire' }
  ]
};

function Ornament({ className = '' }) {
  return <div className={`ornament ${className}`} aria-hidden="true"><span>✦</span><i /><span>❀</span><i /><span>✦</span></div>;
}

export default function App() {
  const audioRef = useRef(null);
  const [phase, setPhase] = useState('closed');
  const [musicOn, setMusicOn] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState(null);

  useEffect(() => {
    if (phase === 'opened') return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [phase]);

  function startMusic() {
    if (!audioRef.current) return;
    audioRef.current.play().then(() => {
      setMusicOn(true);
    }).catch(() => {
      setMusicOn(false);
      window.alert('Unable to start the wedding music. Please use the Play music button to try again.');
    });
  }

  function openInvitation() {
    if (phase !== 'closed') return;
    startMusic();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('opened');
      return;
    }
    setPhase('opening');
  }

  function finishOpening(event) {
    if (phase === 'opening' && event.propertyName === 'transform') {
      setPhase('opened');
    }
  }

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
        window.alert('Unable to start the wedding music. Please try again.');
      }
    }
  }

  return (
    <main>
      <div className={`invitation-site${phase === 'opened' ? ' is-visible' : ''}`} aria-hidden={phase !== 'opened'}>
        <GoldDust />
        <audio ref={audioRef} src="/music/The Wedding Song.mp3" loop preload="none" />
        <button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? 'Turn music off' : 'Turn music on'}>
          {musicOn ? <VolumeX size={17} /> : <Music2 size={17} />}
          <span>{musicOn ? 'Pause music' : 'Play music'}</span>
        </button>

        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="mandala mandala-left">❋</div><div className="mandala mandala-right">❋</div>
          <div className="hero-inner">
            <div className="topline topline-blessing">
              <span>|| OM SHREE GANESHAYA NAMAH</span>
              <span>॥ श्री जगदंबा माता प्रसन्न ॥</span>
            </div>
            <div className="crest"><Flower2 size={30} strokeWidth={1} /></div>
            <p className="eyebrow">Together with our families</p>
            <h1>{wedding.bride}<em>&</em>{wedding.groom}</h1>
            <Ornament />
            <p className="invite-copy">Request the pleasure of your company<br />as we celebrate a beautiful beginning.</p>
            <div className="hero-date"><span>{wedding.date}</span><b>✦</b><span>{wedding.address}</span></div>
            <a className="scroll-cue" href="#invitation">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
          <div className="arch arch-one" /><div className="arch arch-two" />
        </section>

        <section className="invitation section" id="invitation">
          <h2>A celebration of<br /><em>love & togetherness</em></h2>
          <p className="body-copy">With immense joy and happiness, we invite you to join us as two hearts come together in a beautiful journey of love and companionship.</p>
          <h3 className="family-heading">Together with our families</h3>
          <div className="family-details">
            <div className="family-detail">
              <span>GROOM'S PARENTS</span>
              <div className="family-names">
                <strong>Mrs. Sakshi Pede</strong>
                <strong>&</strong>
                <strong>Mr. Vikas Pede</strong>
              </div>
            </div>
            <div className="family-detail">
              <span>BRIDE'S PARENTS</span>
              <div className="family-names">
                <strong>Mrs. Sushma Dashrathne</strong>
                <strong>&</strong>
                <strong>Mr. Mahavir Dashrathne</strong>
              </div>
            </div>
          </div>
          <div className="signature"><span>With love</span><strong>{wedding.groom} & {wedding.bride}</strong></div>
          <Ornament />
        </section>

        <section className="events section" id="events">
          <div className="section-kicker"><span>02</span> THE CELEBRATIONS</div>
          <h2>Wedding <em>festivities</em></h2>
          <p className="section-intro">A few beautiful moments, made unforgettable with you.</p>
          <div className="event-grid">
            {wedding.events.map((event, index) => (
              <article className={`event-card${expandedEvent === event.name ? ' is-expanded' : ''}`} key={event.name}>
                <button
                  className="event-toggle"
                  type="button"
                  aria-expanded={expandedEvent === event.name}
                  aria-controls={`event-details-${index}`}
                  onClick={() => setExpandedEvent(expandedEvent === event.name ? null : event.name)}
                >
                  <span className="event-number">0{index + 1}</span>
                  <span className="event-icon"><Sparkles size={21} strokeWidth={1.3} /></span>
                  <span className="event-toggle-title" role="heading" aria-level="3">{event.name}</span>
                  <span className="event-toggle-hint">
                    {expandedEvent === event.name ? 'Hide details' : 'View details'}
                    <ChevronDown size={16} aria-hidden="true" />
                  </span>
                </button>
                <div className="event-details" id={`event-details-${index}`} hidden={expandedEvent !== event.name}>
                  <div className="event-detail-copy">
                    <div className="event-meta"><CalendarDays size={16} />{event.date}</div>
                    <div className="event-meta"><Clock3 size={16} />{event.time}</div>
                    <p>{event.note}</p>
                  </div>
                  <img className="event-image" src={event.image} alt={event.imageAlt} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="venues section" id="venues">
          <div className="section-kicker"><span>03</span> THE VENUES</div>
          <h2>Join us <em>at these places</em></h2>
          <p className="section-intro">Find each celebration and plan your visit.</p>
          <div className="venue-grid">
            {wedding.venues.map((venue) => (
              <article className="venue-card" key={venue.type}>
                <span className="venue-type">{venue.type}</span>
                <h3>{venue.name}</h3>
                <p className="venue-address">{venue.address}</p>
                <div className="map-frame">
                  <iframe
                    title={`${venue.type} venue map`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(venue.mapSearch)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a className="gold-button venue-directions" href={venue.directionsUrl} target="_blank" rel="noreferrer">
                  <MapPin size={16} /> Get directions
                </a>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">
          <Ornament />
          <p className="footer-message">Awaiting your Presence</p>
          <h2>Pede And Dashrathne Family</h2>
        </footer>
      </div>
      {phase !== 'opened' && (
        <section className={`opening-cover opening-cover--${phase}`} aria-label="Wedding invitation envelope">
          <div className="envelope-scene">
            <img className="envelope-art" src="/images/wedding-envelope.png" alt="Burgundy wedding envelope with gold borders and a C and S wax seal" />
            <div className="envelope-glow" aria-hidden="true" />
            <div className="envelope-panels" aria-hidden="true">
              <div className="envelope-panel envelope-panel-left" />
              <div className="envelope-panel envelope-panel-right" onTransitionEnd={finishOpening} />
            </div>
            <button
              type="button"
              className="wax-seal"
              onClick={openInvitation}
              disabled={phase !== 'closed'}
              aria-label="Click the C and S wax seal to open your wedding invitation"
            />
          </div>
          <p className="cover-instruction">You are invited — Tap to Open</p>
        </section>
      )}
    </main>
  );
}