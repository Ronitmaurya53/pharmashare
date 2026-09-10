import React, { useState, useRef, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { FaRobot } from "react-icons/fa6";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";

const SUGGESTED_MEDICINES = [
  "Paracetamol",
  "Ibuprofen",
  "Cetirizine",
  "Aspirin",
  "Vitamin D",
];

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]); // Added loading so it scrolls down when typing indicator appears

 const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
        sender: "user",
        text
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
        const response = await Axios({
            ...SummaryApi.chat,
            data: {
                message: text
            }
        });

        const data = response.data;

        const aiMessage = {
            sender: "ai",
            text: data?.reply || "No response from AI."
        };

        setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {
        console.error(
            "Chat API Error:",
            error?.response?.data || error.message
        );

        const aiMessage = {
            sender: "ai",
            text: "Sorry, AI service is currently unavailable."
        };

        setMessages((prev) => [...prev, aiMessage]);

    } finally {
        setLoading(false);
    }
};

  const handleSend = () => sendMessage(input);
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };
  const handleSuggestedClick = (medicine) => sendMessage(medicine);

  return (
    // 1. Premium Card Container
    <div className="flex flex-col h-[500px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 overflow-hidden font-sans">
      
      {/* 2. Sleek Header */}
      <div className="bg-emerald-600 px-5 py-4 text-white flex items-center gap-3 shadow-sm z-10">
        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
          <FaRobot size={20} />
        </div>
        <div>
          <h3 className="font-bold tracking-wide text-sm sm:text-base">Pharma AI Assistant</h3>
          <p className="text-emerald-100 text-xs font-medium flex items-center gap-1.5 mt-0.5">
             <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span> Online
          </p>
        </div>
      </div>

      {/* 3. Chat Messages Area */}
      {/* Fixed: Added 'flex flex-col' so self-end / self-start works perfectly */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-slate-50">
        
        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="text-center text-slate-400 text-sm mt-4 font-medium">
            👋 Hello! Ask me about medicines, dosages, or side effects.
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex max-w-[85%] ${msg.sender === "user" ? "self-end justify-end" : "self-start"} group animate-fade-in-up`}
          >
            {/* AI Avatar */}
            {msg.sender === "ai" && (
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                <FaRobot size={12} />
              </div>
            )}
            
            {/* Chat Bubble */}
            <div
              className={`p-3 text-sm leading-relaxed shadow-sm ${
                msg.sender === "user"
                  ? "bg-emerald-600 text-white rounded-2xl rounded-tr-sm"
                  : "bg-white border border-slate-100 text-slate-700 rounded-2xl rounded-tl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* 4. Premium Typing Indicator (replaces standard loading text) */}
        {loading && (
          <div className="self-start flex max-w-[80%] animate-fade-in-up">
            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                <FaRobot size={12} />
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm p-4 shadow-sm flex gap-1 items-center h-10">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef}></div>
      </div>

      {/* 5. Scrollable Suggested Chips */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none px-4 py-3 bg-white border-t border-slate-100 shadow-[0_-4px_10px_rgb(0,0,0,0.02)]">
        {SUGGESTED_MEDICINES.map((med, idx) => (
          <button
            key={idx}
            onClick={() => handleSuggestedClick(med)}
            disabled={loading}
            className="whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-50 text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all duration-200 disabled:opacity-50"
          >
            {med}
          </button>
        ))}
      </div>

      {/* 6. Modern Input Area */}
      <div className="flex p-3 bg-white border-t border-slate-100 gap-2 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your question..."
          disabled={loading}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all placeholder:text-slate-400"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-transform active:scale-95 flex items-center justify-center shadow-sm"
        >
          <IoSend size={18} className="ml-0.5" />
        </button>
      </div>

      {/* 7. Subtle Disclaimer */}
      <div className="text-[10px] text-slate-400 p-2 text-center bg-slate-50 font-medium tracking-wide">
        ⚠️ Educational purposes only. Always consult a real doctor.
      </div>
    </div>
  );
};

export default ChatBox;