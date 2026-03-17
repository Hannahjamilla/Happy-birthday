import React from 'react';
import './open-your-gift.css';

interface OpenYourGiftProps {
  onClick: () => void;
}

const OpenYourGift: React.FC<OpenYourGiftProps> = ({ onClick }) => {
  return (
    <div className="sacred-trigger" onClick={onClick}>
      <div className="trigger-icon">
        <div className="icon-inner"></div>
        <div className="icon-ring ring-1"></div>
        <div className="icon-ring ring-2"></div>
      </div>
      <div className="trigger-label-wrap">
        <span className="trigger-text">Open your gift</span>
        <div className="trigger-decoration"></div>
      </div>
    </div>
  );
};

export default OpenYourGift;
