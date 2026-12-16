import { useRef, useState } from 'react';
import { Music2, VolumeX, MapPin, CalendarDays, Clock3, Heart, Sparkles, Flower2, Copy, Check } from 'lucide-react';

const wedding = {
  bride: 'Aarohi',
  groom: 'Aarav',
  date: 'Sunday, 18 January 2027',
  venue: 'The Grand Palace',
  address: 'Pune, Maharashtra, India',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Pune',
  events: [
    { name: 'Haldi', date: '16 January 2027', time: '10:00 AM onwards', note: 'A morning of sunshine, laughter and turmeric.' },
    { name: 'Mehendi & Sangeet', date: '17 January 2027', time: '6:30 PM onwards', note: 'An evening of music, colour and celebration.' },
    { name: 'Wedding Ceremony', date: '18 January 2027', time: '7:00 PM onwards', note: 'As we begin our forever, surrounded by love.' },
    { name: 'Reception', date: '19 January 2027', time: '7:30 PM onwards', note: 'Dinner, dancing and memories to cherish.' }
  ]
};

function Ornament({ className = '' }) {
  return <div className={`ornament ${className}`} aria-hidden="true"><span>✦</span><i /><span>❀</span><i /><span>✦</span></div>;
}

export default function App() {
  const audioRef = useRef(null);
  const [musicOn, setMusicOn] = useState(false);
  const [copied, setCopied] = useState(false);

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
        alert('Add your licensed instrumental track at public/music/wedding-instrumental.mp3, then try again.');
      }
    }
  }

  async function copyDate() {
    try {
      await navigator.clipboard.writeText(`${wedding.date} — ${wedding.venue}, ${wedding.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy the wedding details:', `${wedding.date} — ${wedding.venue}, ${wedding.address}`);
    }
  }

  return (
    <main>
      <audio ref={audioRef} src="/music/wedding-instrumental.mp3" loop preload="none" />
      <button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? 'Turn music off' : 'Turn music on'}>
        {musicOn ? <VolumeX size={17}/> : <Music2 size={17}/>}
        <span>{musicOn ? 'Pause music' : 'Play music'}</span>
      </button>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="mandala mandala-left">❋</div><div className="mandala mandala-right">❋</div>
        <div className="hero-inner">
          <div className="topline"><span>✧</span> WITH THE BLESSINGS OF OUR FAMILIES <span>✧</span></div>
          <div className="crest"><Flower2 size={30} strokeWidth={1}/></div>
          <p className="eyebrow">Together with our families</p>
          <h1>{wedding.bride}<em>&</em>{wedding.groom}</h1>
          <Ornament />
          <p className="invite-copy">Request the pleasure of your company<br/>as we celebrate a beautiful beginning.</p>
          <div className="hero-date"><span>{wedding.date}</span><b>✦</b><span>{wedding.address}</span></div>
          <a className="scroll-cue" href="#invitation">SCROLL TO EXPLORE <span>↓</span></a>
        </div>
        <div className="arch arch-one" /><div className="arch arch-two" />
      </section>

      <section className="invitation section" id="invitation">
        <div className="section-kicker"><span>01</span> THE INVITATION</div>
        <Ornament />
        <p className="blessing">॥ श्री गणेशाय नमः ॥</p>
        <h2>A celebration of<br/><em>love & togetherness</em></h2>
        <p className="body-copy">With the blessings of our elders and the love of our family and friends, we joyfully invite you to join us as two hearts become one.</p>
        <p className="body-copy">Your presence will make our special moments even more meaningful. Come bless us with your love as we begin this beautiful journey together.</p>
        <div className="signature"><span>With love,</span><strong>{wedding.bride} & {wedding.groom}</strong></div>
        <Ornament />
      </section>

      <section className="events section" id="events">
        <div className="section-kicker"><span>02</span> THE CELEBRATIONS</div>
        <h2>Wedding <em>festivities</em></h2>
        <p className="section-intro">A few beautiful moments, made unforgettable with you.</p>
        <div className="event-grid">
          {wedding.events.map((event, index) => (
            <article className="event-card" key={event.name}>
              <div className="event-number">0{index + 1}</div>
              <div className="event-icon"><Sparkles size={21} strokeWidth={1.3}/></div>
              <h3>{event.name}</h3>
              <div className="event-meta"><CalendarDays size={15}/>{event.date}</div>
              <div className="event-meta"><Clock3 size={15}/>{event.time}</div>
              <p>{event.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="venue section" id="venue">
        <div className="section-kicker"><span>03</span> THE VENUE</div>
        <MapPin size={27} strokeWidth={1.2}/>
        <h2>Meet us <em>there</em></h2>
        <h3>{wedding.venue}</h3>
        <p>{wedding.address}</p>
        <div className="venue-actions">
          <a className="gold-button" href={wedding.mapUrl} target="_blank" rel="noreferrer">Get directions <MapPin size={16}/></a>
          <button className="outline-button" onClick={copyDate}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Copied!' : 'Copy details'}</button>
        </div>
        <div className="venue-note">We can't wait to celebrate with you.</div>
      </section>

      <footer className="footer">
        <Ornament />
        <Heart size={19} strokeWidth={1.2}/>
        <p>MADE WITH LOVE</p>
        <h2>{wedding.bride} <em>&</em> {wedding.groom}</h2>
        <span>ONE DAY. TWO HEARTS. FOREVER.</span>
      </footer>
    </main>
  );
}