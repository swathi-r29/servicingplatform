import { useState, useRef, useEffect } from 'react';
import { mockChatMessages } from '../data/mockBookings';

function BookingChat({ booking }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockChatMessages);
  const [showTyping, setShowTyping] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showTyping]);

  useEffect(() => {
    const t = setTimeout(() => setShowTyping(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    const text = message.trim();
    if (!text) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), sender: 'user', text, time: timeStr, read: false },
    ]);
    setMessage('');
    setShowTyping(true);
    setTimeout(() => setShowTyping(false), 2500);
  };

  if (!booking) {
    return (
      <div className="chat-panel chat-empty">
        <div className="chat-empty-state">
          <p>Select a booking to view the conversation with your provider.</p>
        </div>
      </div>
    );
  }

  const providerName = booking.provider.name;

  return (
    <div className="chat-panel">
      <header className="chat-header">
        <div className="chat-header-provider">
          <span
            className="chat-avatar chat-avatar-lg"
            style={{ backgroundColor: booking.provider.avatarColor }}
          >
            {booking.provider.initials}
          </span>
          <div className="chat-header-info">
            <span className="chat-provider-name">{providerName}</span>
            {booking.provider.certified && (
              <span className="badge-certified">CERTIFIED</span>
            )}
          </div>
        </div>
        <p className="chat-booking-context">
          Active for: {booking.service} • ID: #{booking.id}
        </p>
        <div className="chat-header-actions">
          <button type="button" className="btn-danger btn-sm">
            Cancel Booking
          </button>
          <button type="button" className="btn-primary btn-sm">
            View Details
          </button>
        </div>
      </header>

      <div className="chat-messages">
        {messages.map((msg, i) => {
          const showDate =
            msg.date ||
            (i > 0 && messages[i - 1].sender !== msg.sender) === false;
          return (
            <div key={msg.id}>
              {msg.date && (
                <div className="chat-date-separator">{msg.date}</div>
              )}
              <div
                className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-provider'}`}
              >
                {msg.sender === 'provider' && (
                  <span
                    className="chat-avatar chat-avatar-sm"
                    style={{ backgroundColor: booking.provider.avatarColor }}
                  >
                    {booking.provider.initials}
                  </span>
                )}
                <div className="chat-bubble-content">
                  <p className="chat-bubble-text">{msg.text}</p>
                  <span className="chat-bubble-meta">
                    {msg.time}
                    {msg.sender === 'user' && msg.read !== false && (
                      <span className="chat-read" aria-hidden>✓</span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        <div className="chat-date-separator">NEW MESSAGE</div>
        {showTyping && (
          <div className="chat-bubble chat-bubble-provider chat-typing">
            <span
              className="chat-avatar chat-avatar-sm"
              style={{ backgroundColor: booking.provider.avatarColor }}
            >
              {booking.provider.initials}
            </span>
            <div className="chat-bubble-content typing-bubble">
              <div className="typing-dots">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <div className="chat-input-actions">
          <button type="button" className="chat-input-icon" aria-label="Attach file">📎</button>
          <button type="button" className="chat-input-icon" aria-label="Send image">🖼️</button>
          <button type="button" className="chat-input-icon" aria-label="Voice message">🎤</button>
        </div>
        <input
          type="text"
          className="chat-input"
          placeholder={`Type your message to ${providerName.split(' ')[0]}...`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Message input"
        />
        <button type="submit" className="btn-primary btn-send">
          Send &gt;
        </button>
      </form>
    </div>
  );
}

export default BookingChat;
