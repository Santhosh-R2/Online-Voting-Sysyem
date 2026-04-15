import React, { useEffect } from 'react';
import './Contact.css';
import ArrowForward from '@mui/icons-material/ArrowForward';
import voteImg from '../assets/vote.jpg';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll, .animate-fade-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Transmission Received. Our institutional team will respond shortly.");
  };

  return (
    <div className="contact-viewport-lock">
      <div className="contact-visual-anchor">
        <img src={voteImg} alt="Institutional Backdrop" className="anchor-img" />
        <div className="anchor-overlay"></div>
      </div>

      <div className="contact-console-container animate-fade-up">
        <div className="contact-content-center">
                    <header className="liaison-header">
           
            <h1>Liaison <span>Command.</span></h1>
            <p>Initiate an encrypted transmission node with the VOTECORE sovereign liaison center.</p>
          </header>
          <div className="liaison-panel">
            <div className="liaison-card">
               <div className="liaison-glare"></div>
               <div className="liaison-border top"></div>
               <div className="liaison-border bottom"></div>

               <form className="liaison-form" onSubmit={handleSubmit}>
                  <div className="liaison-group">
                    <label>Identity Hash / Name</label>
                    <input type="text" placeholder="Full Name or Institutional Body" required />
                  </div>
                  
                  <div className="liaison-group">
                    <label>Return Destination / Email</label>
                    <input type="email" placeholder="liaison@governance.org" required />
                  </div>

                  <div className="liaison-group full">
                    <label>Executive Brief / Message</label>
                    <textarea rows="3" placeholder="Detail your transmission here..." required></textarea>
                  </div>

                  <button type="submit" className="liaison-dispatch-btn">
                    DISPATCH TRANSMISSION <ArrowForward className="dispatch-icon" />
                  </button>
               </form>
            </div>
            
            <div className="liaison-metadata">
               <span>[ ENCRYPTION: AES-256 ]</span>
               <span>[ CHANNEL: LIAISON_CH_09 ]</span>
               <span>[ STATUS: PENDING_HANDSHAKE ]</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
