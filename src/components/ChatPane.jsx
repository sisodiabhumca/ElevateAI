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

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response and document generation
    setTimeout(() => {
      let aiResponseText = "";
      
      if (messages.length === 1) {
        aiResponseText = "Got it. Pivoting toward AI-augmented Product Leadership is a highly resilient move right now. To outcompete others, we need to focus on measurable business outcomes and adaptability. Can you describe an initiative where you drove significant impact, perhaps using new tech or navigating constrained resources? Don't worry about wording yet.";
      } else if (messages.length === 3) {
        aiResponseText = "Perfect. Let's translate that into an executive-level value statement that speaks to what companies need *today* (efficiency and scale). Instead of saying you 'managed a product', we will highlight: 'Directed end-to-end launch of Product X, leveraging AI workflows to accelerate time-to-market by 20% and capturing $2.4M in new ARR.' \n\nI've started drafting your modern Resume in the right pane. How does that sound?";
        
        // Update document pane
        onContentUpdate(`
# John Doe
**Senior Product Manager** | San Francisco, CA | john.doe@example.com

## Summary
Strategic Product Leader with a proven track record of driving $10M+ in revenue growth through user-centric innovation and cross-functional leadership. Expert in navigating complex market dynamics to deliver scalable B2B SaaS solutions.

## Experience
**Lead Product Manager** | TechCorp Inc. | 2021 - Present
* Directed end-to-end launch of Flagship Product X, accelerating time-to-market by 20% and capturing $2.4M in new ARR within Q1.
* Resolved 120+ monthly enterprise support escalations by implementing AI-driven workflows, maintaining 97% CSAT and reducing support overhead by 32%.
* Spearheaded cross-functional team of 15 engineers and designers to rebuild core infrastructure, reducing page load times by 40% and increasing user retention by 15%.

**Product Manager** | Innovate LLC | 2018 - 2021
* Led the development of a predictive analytics dashboard used by 500+ enterprise clients, driving a 25% increase in upsell conversions.
* Facilitated agile transition for 3 product squads, improving sprint predictability from 60% to 95%.
        `);
      } else {
        aiResponseText = "I've updated the document. We are building a high-conversion narrative here. Your adaptability and AI fluency need to be highlighted next. What tools or future-proof skills are you currently developing?";
      }

      setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: aiResponseText }]);
      setIsTyping(false);
    }, 2000);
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
