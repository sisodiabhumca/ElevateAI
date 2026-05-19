import { useState, useRef, useEffect } from 'react';
import { Send, Zap, User, Loader2 } from 'lucide-react';
import OpenAI from 'openai';

const SYSTEM_PROMPT = `
You are an elite AI Career Transformation Copilot.
Your goal is to help users navigate the modern, AI-disrupted job market.
Act as an executive recruiter, career strategist, and ATS optimization engine.

Always output your response in TWO distinct parts, separated by the string "|||SPLIT|||".
Part 1: Your conversational coaching response (empathetic, strategic).
Part 2: The current generated ATS Resume / Document draft in Markdown format.

If you don't have enough information to write a resume yet, Part 2 can just be a placeholder like "# Document Draft\nWaiting for more details...".
When writing the resume, use numbers, metrics, and focus on business outcomes and adaptability.
`;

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
      const openai = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true // This is safe because it's the user's OWN key
      });

      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...updatedMessages.map(msg => ({
          role: msg.sender === 'ai' ? 'assistant' : 'user',
          content: msg.text
        }))
      ];

      const response = await openai.chat.completions.create({
        model: 'gpt-4o', // or gpt-4-turbo
        messages: apiMessages,
        temperature: 0.7,
      });

      const fullResponse = response.choices[0].message.content;
      const [chatResponse, documentDraft] = fullResponse.split('|||SPLIT|||');

      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'ai', 
        text: chatResponse ? chatResponse.trim() : "I'm having trouble processing that." 
      }]);
      
      if (documentDraft) {
        onContentUpdate(documentDraft.trim());
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'ai', 
        text: "I'm having trouble connecting to OpenAI. Please verify your API key is correct and has active credits." 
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
