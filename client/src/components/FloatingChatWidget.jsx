import React, { useState } from "react";
import ChatBox from "./ChatBox";
import { IoChatbubbleEllipses, IoClose } from "react-icons/io5"; // Clean icons

const FloatingChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(prev => !prev);

  return (
    // 1. Fixed Container on Bottom-Right
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[99] flex flex-col items-end">
      
      {/* 2. Chat Box Popup with smooth animation */}
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[380px] max-w-[calc(100vw-40px)] shadow-[0_20px_60px_rgb(0,0,0,0.15)] rounded-2xl overflow-hidden border border-slate-100 animate-fade-in-up">
          <ChatBox />
        </div>
      )}

      {/* 3. Luxury Glowing Floating Button */}
      <button
        onClick={toggleChat}
        aria-label="Toggle AI Chat"
        className="relative group bg-emerald-600 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-[0_8px_30px_rgba(5,150,105,0.4)] flex items-center justify-center hover:bg-emerald-700 active:scale-95 transition-all duration-300 border-2 border-white/20"
      >
        {/* Pulsing ring effect when closed to attract attention */}
        {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 pointer-events-none"></span>
        )}

        {/* Icon toggle with smooth transition */}
        <div className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
            {isOpen ? (
                <IoClose size={28} />
            ) : (
                <IoChatbubbleEllipses size={26} />
            )}
        </div>
      </button>

    </div>
  );
};

export default FloatingChatWidget;