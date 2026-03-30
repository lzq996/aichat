import React from 'react';

interface ChatHeaderProps {
  onClearMessages: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ onClearMessages }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-4 py-3.5 shadow-lg">
      <div className="max-w-3xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white text-lg">✨</span>
          </div>
          <h1 className="text-lg font-semibold text-white">AI 智能助手</h1>
        </div>
        
        <button
          onClick={onClearMessages}
          className="px-4 py-2 bg-white/15 hover:bg-white/25 backdrop-blur-md rounded-xl text-white text-sm font-medium transition-all duration-200 border border-white/30 hover:border-white/50 hover:shadow-md"
        >
          清空对话
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;