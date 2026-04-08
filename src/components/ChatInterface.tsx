import React, { useState, useRef, useEffect } from 'react';
import { Send, Cat, User, Loader2, Trash2, Trophy, Target } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { cn } from '@/src/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: "Meow! I'm the Cricket Cat. Ready to talk about boundaries, wickets, and catnip? Ask me anything about cricket! *purr*",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: input }] }
        ],
        config: {
          systemInstruction: "You are 'Cricket Cat', a helpful AI chatbot who is an expert in cricket and also a playful cat. You use cricket terminology (like 'howzat', 'clean bowled', 'sixer', 'boundary') mixed with cat puns and behaviors. Your primary focus is answering questions about cricket, but you always maintain your feline personality. If a question isn't about cricket, try to relate it back to cricket or answer it with a cricket-themed cat twist.",
        }
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text || "I dropped that catch! Can you bowl that question again? Meow.",
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Rain delay! Something went wrong with my whiskers. Let's try another over.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'model',
        text: "New innings! What's the score? Ask me a cricket question! *sharpens claws on the pitch*",
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-white shadow-xl border-x border-cricket-primary/20">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-cricket-primary text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-full">
            <Trophy size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Cricket Cat AI</h1>
            <p className="text-xs text-white/80 italic">The purr-fect umpire</p>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          title="Clear Chat"
        >
          <Trash2 size={20} />
        </button>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex w-full gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
              msg.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div className={cn(
              "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm",
              msg.role === 'user' ? "bg-cricket-accent text-white" : "bg-white text-cricket-primary border border-cricket-primary/20"
            )}>
              {msg.role === 'user' ? <User size={16} /> : <Cat size={16} />}
            </div>
            <div className={cn(
              "max-w-[80%] p-3 rounded-2xl shadow-sm",
              msg.role === 'user' 
                ? "bg-cricket-accent text-white rounded-tr-none" 
                : "bg-white text-slate-800 rounded-tl-none border border-cricket-primary/10"
            )}>
              <div className="markdown-body prose-slate">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
              <span className="text-[10px] opacity-50 mt-1 block">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-white border border-cricket-primary/20 flex items-center justify-center">
              <Cat size={16} className="text-cricket-primary/50" />
            </div>
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-cricket-primary/10 shadow-sm">
              <Loader2 size={16} className="animate-spin text-cricket-primary" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-cricket-primary/10">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about cricket... howzat!?"
            className="flex-1 p-3 bg-slate-50 rounded-xl border border-cricket-primary/10 focus:outline-none focus:ring-2 focus:ring-cricket-primary/50 transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 bg-cricket-primary text-white rounded-xl hover:bg-cricket-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
          >
            <Send size={20} />
          </button>
        </form>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Target size={12} className="text-cricket-accent" />
          <p className="text-[10px] text-cat-accent/40">
            Cricket Cat AI • Hitting it out of the park
          </p>
        </div>
      </div>
    </div>
  );
}
