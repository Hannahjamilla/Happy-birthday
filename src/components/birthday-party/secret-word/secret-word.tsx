import React from 'react';
import './secret-word.css';

interface SecretWordProps {
  password: string;
  setPassword: (value: string) => void;
  error: boolean;
  onUnlock: (e: React.FormEvent) => void;
  onClose: () => void;
}

const SecretWord: React.FC<SecretWordProps> = ({ 
  password, 
  setPassword, 
  error, 
  onUnlock, 
  onClose 
}) => {
  return (
    <div className="verification-overlay" onClick={onClose}>
      <div className="verification-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-accent"></div>
        <div className="modal-decorative-line side-left"></div>
        <div className="modal-decorative-line side-right"></div>
        
        <header className="modal-header-reveal">
          <div className="reveal-spark"></div>
          <h2 className="modal-title">Something For You</h2>
          <p className="modal-sub">Just a small space for the person who’s been my rock. Open it whenever you're ready.</p>
        </header>
        
        <form onSubmit={onUnlock} className="modal-form">
          <div className="input-group">
            <input 
              type="text" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type the secret word..."
              autoFocus
              autoComplete="off"
            />
            <div className="input-glow"></div>
          </div>
          
          {error && <p className="error-msg">Sorry, this is only for my friend.</p>}
          
          <button type="submit" className="unlock-btn">
            Open it
          </button>
        </form>

        <footer className="modal-footer-reveal">
          <div className="deco-seal">
            <div className="seal-dot"></div>
          </div>
          <p className="footer-note">Just for you.</p>
        </footer>

        <div className="modal-footer-decoration">
          <div className="deco-dot"></div>
          <div className="deco-dot"></div>
          <div className="deco-dot"></div>
        </div>
      </div>
    </div>
  );
};

export default SecretWord;
