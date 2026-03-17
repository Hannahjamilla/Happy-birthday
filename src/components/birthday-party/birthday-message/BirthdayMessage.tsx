import React, { useEffect, useRef } from 'react';
import './birthday-message.css';

interface BirthdayMessageProps {
  mousePos: { x: number; y: number };
  images: string[];
  onClose: () => void;
}

const BirthdayMessage: React.FC<BirthdayMessageProps> = ({ mousePos, images, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveals-on-scroll');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-trigger');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="journal-wrapper" ref={containerRef}>
      <button className="elegant-re-seal" onClick={onClose}>
        Close Journal
      </button>

      <div className="scroll-progress-line" style={{ transform: `scaleX(${mousePos.x / 100 + 0.5})` }} />

      <div className="elegant-layout">
        {/* Parallax Background Fragments */}
        <div className="elegant-parallax-bg">
          <div className="silk-fragment sf-1" />
          <div className="silk-fragment sf-2" />
          <div className="silk-fragment sf-3" />
          <div className="dust-layer" />
        </div>

        {/* Decorative Corners */}
        <div className="corner-accent top-left" />
        <div className="corner-accent top-right" />
        <div className="corner-accent bottom-left" />
        <div className="corner-accent bottom-right" />

        <div className="elegant-container">

          {/* Header Section */}
          <section className="narrative-section">
            <div className="narrative-content reveal-trigger">
              <span className="elegant-kicker">Para sa aking Sister</span>
              <h1 className="elegant-hero-title">Happy Birthday Rhizza!</h1>
              <div className="ornate-divider">
                <div className="ornate-line" />
                <div className="ornate-diamond" />
                <div className="ornate-line" />
              </div>
              <p className="elegant-intro-text">
                Salamat talaga sa <em>friendship</em>, sa lahat ng tulong mo sa akin,
                at syempre, sa pagdala mo sa akin sa Lightweight HAHHAHA.
                Grabe, ang dami nating memories...
              </p>

              <div className="scrapbook-stamp" style={{ top: '20%', right: '10%' }}>
                <div className="stamp-inner">Best Friend</div>
              </div>
            </div>
          </section>

          {/* Block 1: Memories & Capstone */}
          <div className="narrative-block reveal-trigger">
            <div className="narrative-para">
              Sa trips natin nila Iris at Mak, sa mga tawanan, sa mga kwento na walang kwenta pero super saya,
              at kahit sa mga moments na stressful, nandiyan ka lang. Tapos buti na lang <em>hindi tayo nag-away</em> nung capstone,
              AHAHHAHAHAHHAHAH
            </div>
            <div className="narrative-image-frame" style={{ '--rot': '-3deg' } as React.CSSProperties}>
              <div className="washi-tape" />
              <img src={images[0]} alt="Memory 1" className="main-narrative-img" />

            </div>
          </div>

          <div className="ornate-separator-mini" />

          {/* Block 2: Chismisan & Future */}
          <div className="narrative-block alt reveal-trigger">
            <div className="narrative-para">
              Sana talaga magtagal hanggang dulo ang friendship natin. Sana mag-chichismisan pa tayo,
              maninira sa mga tao HAHHAHAHHAH, magkwentuhan, at mag-share ng lahat ng sikreto natin,
              kahit yung mga kalokohan na alam nating bawal sabihin sa iba. <em>Promise, dito lang ako</em> hanggang dulo kaibigan mo.
            </div>
            <div className="narrative-image-frame" style={{ '--rot': '2deg' } as React.CSSProperties}>
              <div className="paper-clip" />
              <img src={images[1]} alt="Memory 2" className="main-narrative-img" />
            </div>

            <div className="sticky-note" style={{ top: '-80px', right: '20px', transform: 'rotate(5deg)' }}>
              Love you, sister ko! 💖 (hahaha)
            </div>
          </div>

          {/* Block 3: Family & Support */}
          <div className="narrative-block reveal-trigger">
            <div className="narrative-para">
              Cheers sa lahat ng memories natin, sa future adventures, at sa moments na magpapasaya sa atin.
              Hindi lang ito friendship, <em>parang pamilya na rin</em>. Salamat na kahit sa maliit na bagay,
              nariyan ka para sa akin, sa advice, sa kakulitan, at sa simpleng pagiging present mo.
            </div>
            <div className="narrative-image-grid-mini">
              {[7, 8, 9].map((idx) => (
                <div key={idx} className="mini-frame" style={{ rotate: `${(Math.random() - 0.5) * 10}deg` }}>
                  <img src={images[idx]} alt={`Mini memory ${idx}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Collage Section: Memory Gallery */}
          <section className="collage-header reveal-trigger">
            <h2 className="collage-title">Fragments of Joy</h2>
            <p className="collage-subtitle">A collection of our sunniest days</p>
          </section>

          <div className="elegant-collage reveal-trigger">
            <div className="collage-col">
              <div className="collage-img-wrap" style={{ '--rot': '-2deg' } as React.CSSProperties}>
                <div className="washi-tape washi-tape-alt" />
                <img src={images[2]} alt="Collage 1" />
              </div>
              <div className="collage-img-wrap" style={{ '--rot': '3deg' } as React.CSSProperties}>
                <img src={images[3]} alt="Collage 2" />
              </div>
            </div>
            <div className="collage-col large">
              <div className="collage-img-wrap" style={{ '--rot': '1deg' } as React.CSSProperties}>
                <img src={images[4]} alt="Collage 3" />
                <div className="scrapbook-stamp" style={{ bottom: '20px', left: '20px' }}>
                  <div className="stamp-inner">Forever</div>
                </div>
              </div>
            </div>
            <div className="collage-col">
              <div className="collage-img-wrap" style={{ '--rot': '2deg' } as React.CSSProperties}>
                <img src={images[5]} alt="Collage 4" />
              </div>
              <div className="collage-img-wrap" style={{ '--rot': '-3deg' } as React.CSSProperties}>
                <div className="paper-clip" />
                <img src={images[6]} alt="Collage 5" />
              </div>
            </div>
          </div>

          {/* Block 4: Future Outlook */}
          <div className="narrative-section reveal-trigger">
            <div className="narrative-content">
              <p className="elegant-intro-text" style={{ fontSize: '20px', maxWidth: '900px' }}>
                Hindi ko alam kung anong magiging life natin sa future, pero ang alam ko, kahit anong mangyari,
                <em>gusto ko na nandiyan ka pa rin</em>. Sa good times at sa bad times, sa tawa at sa drama,
                sa kalokohan at sa seryosong usapan, dito lang ako, pangako.
              </p>

              <div className="sticky-note" style={{ position: 'relative', margin: '40px auto', display: 'block', transform: 'rotate(2deg)' }}>
                Walang makakapalit sa atin!
              </div>
            </div>
          </div>

          {/* Final Section: Conclusion & Signature */}
          <section className="narrative-section">
            <div className="narrative-content reveal-trigger">
              <div className="closure-ornament" />
              <blockquote className="elegant-quote">
                "Cheers sa friendship natin na hanggang pagtanda, hanggang maubos na ang jokes natin,
                at hanggang magka-forever partners in crime tayo!"
              </blockquote>

              <div className="elegant-signature-wrap">
                <span className="closing-text">Love you talaga, sister ko, at salamat sa lahat. 💖</span>
                <div className="signature-area">
                  <span className="hand-name">Hannah</span>
                </div>
                <span className="elegant-date">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            <div className="sticky-note" style={{ bottom: '-40px', left: '0px', transform: 'rotate(-5deg)' }}>
              P.S. Cheers to more chismis! 🥂
            </div>
          </section>

          {/* Floaters/Decorations */}
          <div className="margin-confession mc-left">Eternal Friendship</div>
          <div className="margin-confession mc-right">Partners in Crime</div>

        </div>
      </div>
    </div>
  );
};

export default BirthdayMessage;
