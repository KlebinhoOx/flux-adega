import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, LifeBuoy } from 'lucide-react';
import { Message, UserRole } from '../types';
import { generateTextResponse } from '../services/geminiService';

interface ChatInterfaceProps {
  userRole?: UserRole;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ userRole }) => {
  // Define mensagem inicial baseada no cargo
  const getInitialMessage = () => {
    if (userRole === 'admin') {
      return "Olá Admin! Eu sou o Flux, seu assistente de gerenciamento. \nEstou pronto para ajudar a otimizar o sistema.";
    }
    return "Olá! Bem-vindo ao Suporte Flux. \nComo posso ajudar com seu pedido na Adega ou tirar dúvidas?";
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: getInitialMessage(),
      timestamp: Date.now(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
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
      // Pequeno ajuste no prompt se for suporte (opcional, aqui mantemos a chamada genérica mas o contexto visual muda)
      const responseText = await generateTextResponse(input);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Desculpe, sistema indisponível no momento. Tente novamente.",
        timestamp: Date.now(),
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Header Visual para distinguir contextos */}
      <div className="absolute top-0 left-0 w-full p-4 z-10 pointer-events-none">
        <div className="flex justify-end opacity-50">
           {userRole === 'admin' ? (
             <div className="flex items-center gap-2 text-cyan-400 bg-slate-900/50 px-3 py-1 rounded-full border border-cyan-500/20">
               <Bot size={14} /> <span className="text-[10px] font-mono">MODO: ADMIN AI</span>
             </div>
           ) : (
             <div className="flex items-center gap-2 text-emerald-400 bg-slate-900/50 px-3 py-1 rounded-full border border-emerald-500/20">
               <LifeBuoy size={14} /> <span className="text-[10px] font-mono">MODO: SUPORTE</span>
             </div>
           )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scrollbar-hide pt-12">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-4 animate-fade-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`
              w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg
              ${msg.role === 'model' 
                ? (userRole === 'admin' ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white' : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white')
                : 'bg-slate-800 border border-slate-700 text-slate-300'}
            `}>
              {msg.role === 'model' ? (userRole === 'admin' ? <Bot size={20} /> : <LifeBuoy size={20} />) : <User size={20} />}
            </div>
            
            <div className={`
              max-w-[85%] md:max-w-[70%] p-5 rounded-2xl shadow-md backdrop-blur-sm
              ${msg.role === 'user' 
                ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/20 text-white rounded-tr-sm' 
                : 'bg-slate-800/80 border border-slate-700/50 text-slate-200 rounded-tl-sm'}
              ${msg.isError ? 'border-red-500/30 bg-red-900/10' : ''}
            `}>
              <p className="whitespace-pre-wrap text-[15px] leading-7 font-light">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-4 animate-pulse">
             <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${userRole === 'admin' ? 'bg-cyan-600' : 'bg-emerald-600'}`}>
               {userRole === 'admin' ? <Bot size={20} className="text-white" /> : <LifeBuoy size={20} className="text-white" />}
             </div>
             <div className="bg-slate-800/50 p-4 rounded-2xl rounded-tl-sm border border-slate-700/50 flex items-center gap-3">
               <Loader2 className="animate-spin text-slate-400" size={18} />
               <span className="text-slate-400 text-sm font-medium">
                 {userRole === 'admin' ? 'Gerando resposta...' : 'Conectando ao atendente...'}
               </span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent">
        <div className="max-w-4xl mx-auto relative group">
          <div className={`absolute -inset-0.5 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur ${userRole === 'admin' ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-gradient-to-r from-emerald-500 to-teal-600'}`}></div>
          <div className="relative bg-slate-900/90 rounded-xl border border-white/10 flex items-center p-2 shadow-2xl backdrop-blur-xl">
            <div className="pl-4 pr-2">
               <Sparkles className={`animate-pulse ${userRole === 'admin' ? 'text-cyan-500' : 'text-emerald-500'}`} size={20} />
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={userRole === 'admin' ? "Envie um comando ao Flux..." : "Descreva seu problema..."}
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 resize-none h-[50px] py-3.5 px-2 text-base"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className={`
                p-3 rounded-lg transition-all duration-300
                ${!input.trim() || isLoading 
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                  : (userRole === 'admin' ? 'bg-cyan-500 hover:bg-cyan-400 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-white') + ' transform hover:scale-105'}
              `}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};