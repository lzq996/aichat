import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { Message } from '../types';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
      .then(() => {
        alert('复制成功！');
      })
      .catch(err => {
        console.error('复制失败:', err);
      });
  };

  const isUser = message.role === 'user';

  return (
    <div 
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
      style={{ animation: 'fadeIn 0.3s ease-out' }}
    >
      <div className={`flex items-start gap-3 max-w-[70%] ${isUser ? 'flex-row-reverse' : ''}`}>
        {/* Avatar */}
        <div 
          className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-medium text-sm flex-shrink-0 shadow-md ${
            isUser 
              ? 'bg-gradient-to-br from-blue-500 to-indigo-600' 
              : 'bg-gradient-to-br from-purple-500 to-pink-600'
          }`}
        >
          {isUser ? 'U' : 'AI'}
        </div>
        
        {/* Message Content */}
        <div className={`relative group ${!isUser ? 'p-[2px] rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400' : ''}`}>
          <div 
            className={`rounded-2xl px-4 py-3.5 ${
              isUser 
                ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg' 
                : 'bg-white text-gray-800 shadow-md border border-gray-100'
            }`}
          >
            {/* Copy Button */}
            {!isUser && message.content && (
              <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 px-2.5 py-1 text-gray-400 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100 text-[11px] bg-gray-50 hover:bg-gray-100 rounded-md shadow-sm"
                title="复制"
              >
                复制
              </button>
            )}
            
            {/* Message Text */}
            <div className={`prose prose-sm max-w-none text-[15px] leading-relaxed ${isUser ? 'prose-invert' : ''}`} style={{ textAlign: isUser ? 'right' : 'left' }}>
              <ReactMarkdown
                components={{
                  code: ({ className, children, ref, ...props }) => {
                    const match = /language-(\w+)/.exec(className || '');
                    return match ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus as any}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg !my-2.5 text-[13px] !text-left"
                        {...props}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code 
                        className={`${className} ${isUser ? 'bg-white/20' : 'bg-gray-100'} px-2 py-0.5 rounded text-[13px]`} 
                        ref={ref} 
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                  p: ({ children }) => <p className="mb-2.5 last:mb-0">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc list-inside mb-2.5 space-y-1.5 !text-left">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal list-inside mb-2.5 space-y-1.5 !text-left">{children}</ol>,
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
            
            {/* Timestamp */}
            <div 
              className={`text-[11px] mt-2.5 ${
                isUser ? 'text-blue-100 text-right' : 'text-gray-500'
              }`}
            >
              {new Date(message.timestamp).toLocaleTimeString('zh-CN', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
              {!message.done && !isUser && (
                <span className="ml-2 inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;