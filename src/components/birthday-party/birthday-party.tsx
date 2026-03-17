import React, { useState, useEffect } from 'react';
import './birthday-party.css';
import OpenYourGift from './open-your-gift/open-your-gift';
import SecretWord from './secret-word/secret-word';
import BirthdayMessage from './birthday-message/BirthdayMessage';

const BirthdayParty: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const images = Array.from({ length: 19 }, (_, i) => `/assets/rhizza-images/${i + 1}.webp`);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'friend') {
      setIsModalOpen(false);
      setIsOpen(true);
      setError(false);
      setPassword('');
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className={`triptych-layout ${isOpen ? 'is-revealed' : 'is-sealed'}`}>
      
      {/* Background Atmosphere */}
      <div className="ambient-background">
        <div className="aura aura-top" style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}></div>
        <div className="aura aura-bottom" style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}></div>
        <div className="aura aura-accent" style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}></div>
        
        {/* Luminous Sparkles */}
        <div className="sparkle-field">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i} 
              className="sparkle" 
              style={{
                '--left': `${Math.random() * 100}%`,
                '--top': `${Math.random() * 100}%`,
                '--delay': `${Math.random() * 5}s`,
                '--size': `${Math.random() * 3 + 1}px`
              } as React.CSSProperties}
            ></div>
          ))}
        </div>

        {/* Ethereal Silk Flow */}
        <svg className="silk-vines" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,25 50,50 T100,50" className="silk-path p1" />
          <path d="M0,70 Q25,45 50,70 T100,70" className="silk-path p2" />
        </svg>
      </div>

      <main className="stage">
        {!isOpen && <OpenYourGift onClick={() => setIsModalOpen(true)} />}

        {isOpen && (
          <BirthdayMessage 
            mousePos={mousePos} 
            images={images} 
            onClose={() => setIsOpen(false)} 
          />
        )}
      </main>

      {isModalOpen && (
        <SecretWord 
          password={password}
          setPassword={setPassword}
          error={error}
          onUnlock={handleUnlock}
          onClose={() => setIsModalOpen(false)}
        />
      )}

    </div>
  );
};

export default BirthdayParty;