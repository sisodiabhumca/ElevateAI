import { useState, useRef, useEffect } from 'react';
import { Send, Zap, User, Loader2 } from 'lucide-react';

export default function ChatPane({ onContentUpdate }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello. I'm your AI Career Transformation Copilot. The 2026 job market is shifting rapidly, but there's massive opportunity if we position you correctly. Are we optimizing for urgent stability after a layoff, pivoting away from an AI-disrupted field, or pushing for leadership growth?",
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    const apiKey = localStorage.getItem('user_openai_key');

    if (!apiKey) {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'ai', 
        text: "Please provide your OpenAI API key on the login page to continue." 
      }]);
      setIsTyping(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages, apiKey }),
      });

      if (!response.ok) throw new Error('Failed to fetch from backend');
      
      const data = await response.json();
      
      setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: data.reply }]);
      
      if (data.document) {
        onContentUpdate(data.document);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'ai', 
        text: "I'm having trouble connecting to the AI server. Please make sure the backend is running and your API keys are configured." 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <div className="chat-header">
        <div className="ai-avatar">
          <Zap size={20} />
        </div>
        <div className="chat-title">
          <h2>Elevate Copilot</h2>
          <p>Strategic Coach & Resume Optimizer</p>
        </div>
      </div>
      
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.sender} animate-fade-in`}>
            <div className="message-avatar">
              {msg.sender === 'ai' ? <Zap size={16} /> : <User size={16} />}
            </div>
            <div className="message-bubble">
              {msg.text.split('\n').map((line, i) => (
                <p key={i} style={{ marginBottom: i !== msg.text.split('\n').length - 1 ? '8px' : '0' }}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message ai animate-fade-in">
            <div className="message-avatar"><Zap size={16} /></div>
            <div className="message-bubble flex-center">
              <Loader2 size={16} className="animate-spin text-muted" style={{ animation: 'spin 1s linear infinite' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <div className="chat-input-wrapper">
          <input 
            type="text" 
            className="chat-input"
            placeholder="Describe your experience or answer the prompt..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isTyping}
          />
          <button 
            className="send-btn" 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
