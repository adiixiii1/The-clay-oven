import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Utensils, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Namaste! Welcome to Remix: The Clay Oven. I am your AI Culinary Assistant. I can recommend authentic North Indian and Pan-Asian dishes, check dietary guidelines, or help plan your reservation. What are you in the mood for today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    if (!textToSend) {
      setInput("");
    }

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } else {
        const errData = await response.json();
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `I apologize, but I encountered an error: ${errData.error || "Unable to reach server"}. Please ensure your API key is configured.`
          }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting to the Clay Oven server right now. Please verify your connection or check if the backend is running."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to render basic markdown elements (bold, bullets, paragraphs)
  const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Check for bullet lists
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const cleanLine = line.trim().substring(2);
        return (
          <li key={idx} className="ml-4 list-disc pl-1 text-[11.5px] text-neutral-200 leading-relaxed mb-1">
            {parseBoldText(cleanLine)}
          </li>
        );
      }

      // Standard paragraph
      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-[11.5px] text-neutral-100 leading-relaxed mb-1.5">
          {parseBoldText(line)}
        </p>
      );
    });
  };

  // Parse **bold text**
  const parseBoldText = (text: string) => {
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    if (parts.length === 1) return text;
    return parts.map((part, i) => (i % 2 === 1 ? <strong key={i} className="text-[#E2B76D] font-bold">{part}</strong> : part));
  };

  const suggestionPrompts = [
    "What are the most popular veg starters?",
    "Do you have any gluten-free dishes?",
    "Can you suggest pairings for Butter Chicken?",
    "Tell me about your private dining suites."
  ];

  return (
    <div id="ai-chatbot-widget" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-[360px] max-w-[calc(100vw-32px)] h-[520px] bg-[#140F0B] rounded-2xl border border-[#2E2820] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#1A140F] border-b border-[#2E2820] px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#8C1D24] border border-[#E2B76D]/20 flex items-center justify-center text-[#E2B76D]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-serif font-bold text-[#E2B76D] tracking-wider uppercase">The Clay Oven</h3>
                  <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono">Culinary AI Assistant</p>
                </div>
              </div>
              <button
                id="close-chatbot-btn"
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-[#E2B76D] p-1 rounded-full hover:bg-neutral-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs shadow-sm ${
                      msg.role === "user"
                        ? "bg-[#8C1D24] text-white rounded-br-none"
                        : "bg-[#1E1813] text-neutral-100 border border-[#2E2820]/50 rounded-bl-none"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div>{renderFormattedText(msg.content)}</div>
                    ) : (
                      <p className="leading-relaxed text-[11.5px]">{msg.content}</p>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#1E1813] border border-[#2E2820]/50 rounded-2xl rounded-bl-none px-4 py-3.5 shadow-sm text-xs text-neutral-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#E2B76D] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#E2B76D] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#E2B76D] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested prompts (only shown when conversation is short or quiet) */}
            {messages.length < 5 && (
              <div className="px-4 py-2 bg-[#1A140F]/80 border-t border-[#2E2820]/30 space-y-1.5 select-none">
                <p className="text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold flex items-center gap-1">
                  <HelpCircle className="w-3 h-3 text-neutral-500" /> Suggestion Prompts
                </p>
                <div className="flex flex-wrap gap-1.5 pb-1">
                  {suggestionPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      className="text-[10px] text-neutral-300 hover:text-white bg-[#1A140F] hover:bg-[#8C1D24]/30 border border-[#2E2820] rounded-full px-2.5 py-1 text-left transition duration-200 ease-in-out cursor-pointer flex items-center gap-1"
                    >
                      <span>{prompt}</span>
                      <ArrowRight className="w-2.5 h-2.5 opacity-50 flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              id="ai-chatbot-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3.5 bg-[#1A140F] border-t border-[#2E2820] flex gap-2"
            >
              <input
                id="chatbot-text-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the culinary menu, pairing, or reservation..."
                className="flex-1 bg-neutral-900 border border-[#2E2820] rounded-xl text-xs px-3.5 py-2 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-[#E2B76D] focus:ring-1 focus:ring-[#E2B76D]/50"
                maxLength={500}
                disabled={isLoading}
              />
              <button
                id="chatbot-submit-btn"
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-8 h-8 rounded-xl bg-[#8C1D24] text-white flex items-center justify-center hover:bg-[#72151B] disabled:opacity-50 disabled:hover:bg-[#8C1D24] transition-colors flex-shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.button
            id="chatbot-toggle-btn"
            layoutId="ai-chatbot-bubble"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-[#8C1D24] text-[#E2B76D] flex items-center justify-center shadow-2xl hover:bg-[#72151B] transition-colors relative cursor-pointer group border border-[#E2B76D]/10"
          >
            {/* Ambient ping ring */}
            <span className="absolute inset-0 rounded-full bg-[#8C1D24] opacity-20 group-hover:scale-125 transition-transform duration-300 pointer-events-none" />
            <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-[#FAF8F5] flex items-center justify-center text-[7px] text-neutral-900 font-bold">AI</span>
            </span>
            <MessageSquare className="w-6 h-6 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
