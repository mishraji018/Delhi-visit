import React, { useState, useRef, useEffect } from 'react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are an expert Delhi travel guide. Answer only Delhi-related travel questions — places, food, metro, culture, hidden gems, best times to visit. Keep answers short, friendly, and in Hinglish (mix of Hindi and English)."
            },
            ...messages.map(m => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: m.content
            })),
            { role: "user", content: input }
          ],
          temperature: 0.7
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.choices[0].message.content }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Arey yaar, kuch samajh nahi aaya. Phir se try karo!" }]);
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { role: "assistant", content: "Connection mein dikkat hai. Thodi der baad try karna!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const floatingBarStyle = {
    ...styles.floatingBar,
    boxShadow: isFocused ? '0 0 15px rgba(0, 201, 167, 0.4)' : '0 4px 20px rgba(0,0,0,0.5)',
    borderColor: isFocused ? '#00c9a7' : '#1f1f3a',
  };

  return (
    <>
      <div style={styles.spacer} />
      
      {isOpen && (
        <div style={styles.modalOverlay} onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <div style={styles.headerLeft}>
                <span style={styles.headerIcon}>✨</span>
                <h3 style={styles.headerTitle}>Delhi AI Guide</h3>
              </div>
              <button style={styles.closeBtn} onClick={() => setIsOpen(false)}>✕</button>
            </div>
            
            <div style={styles.chatArea}>
              {messages.length === 0 && (
                <div style={styles.emptyState}>
                  <p style={styles.emptyTitle}>Kaho, kya dikhau Dilli mein?</p>
                  <p style={styles.emptySub}>Places, food, routes ya hidden gems...</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} style={m.role === 'user' ? styles.messageUserContainer : styles.messageBotContainer}>
                  <div style={m.role === 'user' ? styles.messageUser : styles.messageBot}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={styles.messageBotContainer}>
                  <div style={styles.messageBot}>
                    <span style={styles.typingIndicator}>typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form style={styles.modalInputArea} onSubmit={handleSend}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Dilli AI Guide..."
                style={styles.modalInput}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoFocus
              />
              <button type="submit" style={styles.modalSendBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}

      {!isOpen && (
        <div style={styles.floatingContainer}>
          <div style={floatingBarStyle} onClick={() => setIsOpen(true)}>
            <div style={styles.iconContainer}>
              <span style={styles.glowingIcon}>✨</span>
            </div>
            <input 
              type="text"
              placeholder="Delhi ke baare mein kuch bhi pucho..."
              style={styles.floatingInput}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              readOnly
            />
            <button style={styles.floatingSendBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  spacer: {
    paddingBottom: '80px', // Prevents blocking content
  },
  floatingContainer: {
    position: 'fixed',
    bottom: '20px',
    left: '0',
    right: '0',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    zIndex: 1000,
    pointerEvents: 'none',
  },
  floatingBar: {
    backgroundColor: '#12122a',
    borderRadius: '30px',
    border: '1px solid #1f1f3a',
    display: 'flex',
    alignItems: 'center',
    padding: '8px 12px 8px 16px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    pointerEvents: 'auto',
    width: '90%',
    maxWidth: '600px',
  },
  iconContainer: {
    marginRight: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowingIcon: {
    fontSize: '20px',
    textShadow: '0 0 10px #00c9a7',
  },
  floatingInput: {
    flex: 1,
    backgroundColor: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
    cursor: 'pointer',
  },
  floatingSendBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#00c9a7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px',
    cursor: 'pointer',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 2000,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    animation: 'fadeIn 0.2s ease-out',
  },
  modalContent: {
    backgroundColor: '#12122a',
    borderTopLeftRadius: '24px',
    borderTopRightRadius: '24px',
    borderTop: '1px solid #1f1f3a',
    height: '75vh',
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideUp 0.3s ease-out',
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #1f1f3a',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  headerIcon: {
    fontSize: '24px',
    textShadow: '0 0 15px #00c9a7',
  },
  headerTitle: {
    margin: 0,
    color: '#fff',
    fontSize: '18px',
    fontWeight: '700',
  },
  closeBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#a0a0bd',
    fontSize: '20px',
    cursor: 'pointer',
  },
  chatArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  emptyState: {
    textAlign: 'center',
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  emptyTitle: {
    color: '#fff',
    fontSize: '18px',
    fontWeight: '600',
    margin: '0 0 8px 0',
  },
  emptySub: {
    color: '#a0a0bd',
    fontSize: '14px',
    margin: 0,
  },
  messageUserContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  messageUser: {
    backgroundColor: '#00c9a7',
    color: '#000',
    padding: '12px 16px',
    borderRadius: '18px',
    borderBottomRightRadius: '4px',
    maxWidth: '80%',
    fontSize: '15px',
    fontWeight: '500',
  },
  messageBotContainer: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  messageBot: {
    backgroundColor: '#1a1a36',
    border: '1px solid #2a2a4a',
    color: '#fff',
    padding: '12px 16px',
    borderRadius: '18px',
    borderBottomLeftRadius: '4px',
    maxWidth: '80%',
    fontSize: '15px',
    lineHeight: '1.4',
  },
  typingIndicator: {
    color: '#a0a0bd',
    fontStyle: 'italic',
    fontSize: '14px',
  },
  modalInputArea: {
    padding: '16px 20px',
    borderTop: '1px solid #1f1f3a',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  modalInput: {
    flex: 1,
    backgroundColor: '#1a1a36',
    border: '1px solid #2a2a4a',
    borderRadius: '24px',
    padding: '14px 20px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
  },
  modalSendBtn: {
    backgroundColor: '#00c9a7',
    color: '#000',
    border: 'none',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  }
};