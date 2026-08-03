import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  X, 
  RefreshCw, 
  HelpCircle,
  Code2,
  CheckCircle2
} from 'lucide-react';
import { ArchitectureReport, ChatMessage } from '../types';

interface ArchitectChatProps {
  report: ArchitectureReport;
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  "How can we optimize database connection pooling for peak traffic?",
  "Can you write Docker Compose configuration for local dev testing?",
  "How do we handle multi-region database replication & failover?",
  "What are security best practices for JWT authentication in this stack?"
];

export const ArchitectChat: React.FC<ArchitectChatProps> = ({
  report,
  isOpen,
  onClose
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_init',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: `Hello! I am your AI Solution Architect. I engineered the ${report.recommendedPattern} architecture for "${report.requirements.title}". Ask me any technical question, code implementation query, or cloud migration trade-off!`
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/architect/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report,
          userMessage: query,
          chatHistory: messages
        })
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        content: data.reply || 'I have analyzed your architecture request.'
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          id: `bot_err_${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: `Architect Consultation Error: ${err.message || 'Failed to reach AI Solution Architect server.'}`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="architect-chat-drawer" className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end">
      
      <div className="w-full max-w-xl bg-white border-l border-slate-200 text-slate-800 flex flex-col h-full shadow-2xl">
        
        {/* Chat Drawer Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                <span>AI Architect Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </h3>
              <p className="text-[11px] text-slate-500">Consulting on {report.requirements.title}</p>
            </div>
          </div>

          <button
            id="btn-close-architect-chat"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Transcript */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0 ${
                  isUser ? 'bg-indigo-600 text-white' : 'bg-slate-100 border border-slate-200 text-indigo-600'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-[85%] rounded-lg p-4 text-xs leading-relaxed shadow-xs ${
                  isUser
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-white border border-slate-200 border-l-4 border-indigo-600 text-slate-800 whitespace-pre-wrap font-sans'
                }`}>
                  <div className={`flex items-center justify-between text-[10px] mb-1 font-mono ${isUser ? 'text-indigo-200' : 'text-slate-400'}`}>
                    <span>{isUser ? 'You' : 'Solution Architect'}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div>{msg.content}</div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center space-x-3 text-xs text-indigo-600 font-mono font-bold">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing architectural patterns & synthesizing reply...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-1.5">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block px-1">Suggested Follow-ups</span>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((promptText, pIdx) => (
              <button
                key={pIdx}
                id={`chat-suggested-prompt-${pIdx}`}
                type="button"
                onClick={() => handleSendMessage(promptText)}
                className="text-[11px] bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded text-left transition font-medium"
              >
                💡 {promptText}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 bg-white border-t border-slate-200 flex items-center space-x-2"
        >
          <input
            id="input-architect-chat"
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask your Solution Architect a question..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
          />

          <button
            id="btn-send-architect-chat"
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg shadow-xs transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
