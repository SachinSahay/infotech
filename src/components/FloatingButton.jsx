import { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import './FloatingButton.css';

export default function FloatingButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="floating-wrap">
      {open && (
        <div className="chat-popup">
          <div className="chat-header">
            <div className="chat-header-left">
              <div className="chat-avatar">
                <Bot size={18} />
              </div>
              <div>
                <p className="chat-name">Tcongs Support</p>
                <div className="chat-status">
                  <span className="status-dot" />
                  Online now
                </div>
              </div>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>
          <div className="chat-body">
            <div className="chat-bubble bot">
              <p>👋 Hi! Ready to build something amazing?</p>
            </div>
            <div className="chat-bubble bot">
              <p>Tell us about your project and we'll get back to you within 2 hours!</p>
            </div>
          </div>
          <div className="chat-input-wrap">
            <input type="text" placeholder="Type your message..." className="chat-input" />
            <button className="chat-send">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <button
        className={`floating-btn ${open ? 'active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && <span className="floating-label">Chat</span>}
        <span className="floating-pulse" />
      </button>
    </div>
  );
}
