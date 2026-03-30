import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  }, [input]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] z-20">
      <div className="max-w-3xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          {/* Input Container - 85-90% width */}
          <div className="flex-[0.88] relative">
            <div 
              className={`relative rounded-full transition-all duration-300 ${
                isFocused 
                  ? 'bg-white shadow-xl shadow-purple-500/15 ring-2 ring-purple-400/60 border-2 border-purple-300' 
                  : 'bg-gray-50 border-2 border-transparent shadow-sm'
              }`}
              style={{ height: '46px' }}
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="输入您的问题..."
                className="w-full bg-transparent px-5 py-3 resize-none focus:outline-none text-gray-800 placeholder-gray-400 text-[15px] leading-[20px]"
                style={{ 
                  height: '46px',
                  minHeight: '46px',
                  maxHeight: '100px',
                  lineHeight: '20px',
                  paddingTop: '13px',
                  paddingLeft: '20px',
                  paddingRight: '20px'
                }}
                disabled={isLoading}
              />
            </div>
          </div>
          
          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="h-[46px] px-7 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white text-sm font-medium rounded-full disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/35 active:scale-95 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '120ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '240ms' }}></span>
                </span>
                <span className="font-medium">发送中</span>
              </>
            ) : (
              <span className="font-medium">发送</span>
            )}
          </button>
        </div>
        
        {/* Hint */}
        <div className="flex items-center justify-center gap-4 mt-2 text-[11px] text-gray-400">
          <span className="flex items-center gap-1.5">
            <kbd className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-medium text-gray-600 border border-gray-200">Enter</kbd>
            <span>发送</span>
          </span>
          <span className="text-gray-300">·</span>
          <span className="flex items-center gap-1.5">
            <kbd className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-medium text-gray-600 border border-gray-200">Shift + Enter</kbd>
            <span>换行</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;