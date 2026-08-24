import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Volume2, Mic, Check } from 'lucide-react';
import { chatAPI } from '../services/api';

const ChatbotWidget = ({ language = 'en' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: language === 'hi' 
        ? "नमस्ते! मैं जन सहायक AI हूँ। मैं आपकी सरकारी योजनाओं, पात्रता और शिकायतों के निवारण में सहायता कर सकता हूँ। आप मुझसे क्या पूछना चाहते हैं?" 
        : "Hello! I am Jan Sahayak AI. How can I assist you with government welfare schemes, eligibility rules, or grievance tracking today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [chatLang, setChatLang] = useState(language);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const speakText = (text) => {
    if ('speechSynthesis' in window && speechEnabled) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[*•]/g, ''));
      utterance.lang = chatLang === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages(prev => [...prev, { sender: 'user', text: userMsg, time }]);
    setInput('');
    setLoading(true);

    try {
      const res = await chatAPI.sendQuery({ message: userMsg, language: chatLang });
      if (res.data.success) {
        const botReply = res.data.reply;
        setMessages(prev => [...prev, { 
          sender: 'bot', 
          text: botReply, 
          suggestedSchemes: res.data.suggestedSchemes,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        }]);
        speakText(botReply);
      }
    } catch (err) {
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: "I am having trouble reaching the AI service right now. Please try again shortly.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="btn btn-accent animate-glow"
          style={{
            borderRadius: '9999px',
            padding: '14px 20px',
            boxShadow: '0 10px 25px rgba(249, 115, 22, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <Sparkles size={20} />
          <span>Ask Jan Sahayak AI</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-card" style={{
          width: '380px',
          height: '520px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px',
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTopLeftRadius: 'var(--radius-lg)',
            borderTopRightRadius: 'var(--radius-lg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ background: '#f97316', padding: '6px', borderRadius: '8px', display: 'flex' }}>
                <Bot size={20} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Jan Sahayak AI Assistant</div>
                <div style={{ fontSize: '0.725rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'inline-block' }}></span> Online & Ready
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={() => setSpeechEnabled(!speechEnabled)} 
                style={{ background: 'transparent', border: 'none', color: speechEnabled ? '#38bdf8' : '#64748b', cursor: 'pointer' }}
                title="Toggle Speech Output"
              >
                <Volume2 size={18} />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Language Selector Subbar */}
          <div style={{ background: 'rgba(15, 23, 42, 0.9)', padding: '6px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.775rem', color: '#94a3b8' }}>
            <span>Language:</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['en', 'hi', 'bn', 'mr', 'ta'].map(lang => (
                <button
                  key={lang}
                  onClick={() => setChatLang(lang)}
                  style={{
                    background: chatLang === lang ? '#2563eb' : 'transparent',
                    color: chatLang === lang ? '#fff' : '#94a3b8',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '2px 6px',
                    fontSize: '0.725rem',
                    cursor: 'pointer',
                    textTransform: 'uppercase'
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Body */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                display: 'flex',
                gap: '8px',
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: msg.sender === 'user' ? '#2563eb' : '#f97316',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {msg.sender === 'user' ? <User size={16} color="#fff" /> : <Bot size={16} color="#fff" />}
                </div>

                <div style={{
                  background: msg.sender === 'user' ? '#2563eb' : 'rgba(30, 41, 59, 0.85)',
                  color: '#fff',
                  padding: '10px 14px',
                  borderRadius: '14px',
                  borderTopRightRadius: msg.sender === 'user' ? '2px' : '14px',
                  borderTopLeftRadius: msg.sender === 'bot' ? '2px' : '14px',
                  fontSize: '0.875rem',
                  lineHeight: '1.4',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}>
                  <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                  <div style={{ fontSize: '0.675rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', textAlign: 'right' }}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', color: '#94a3b8', fontSize: '0.8rem', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} className="animate-spin" /> Thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Suggestion Chips */}
          <div style={{ padding: '6px 12px', background: 'rgba(15, 23, 42, 0.8)', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '6px', overflowX: 'auto' }}>
            {["Student Scholarships", "PM-KISAN", "Track Grievance", "Ayushman Card"].map((chip, i) => (
              <button
                key={i}
                onClick={() => setInput(chip)}
                style={{
                  whiteSpace: 'nowrap',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#cbd5e1',
                  borderRadius: '12px',
                  padding: '4px 10px',
                  fontSize: '0.725rem',
                  cursor: 'pointer'
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Form Input Bar */}
          <form onSubmit={handleSend} style={{ padding: '12px', background: '#0f172a', borderBottomLeftRadius: 'var(--radius-lg)', borderBottomRightRadius: 'var(--radius-lg)', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              className="form-input"
              placeholder={chatLang === 'hi' ? "योजना या शिकायत के बारे में पूछें..." : "Ask about schemes or grievances..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ flex: 1, padding: '8px 12px', fontSize: '0.875rem' }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '8px 14px' }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;
