import React, { useState, useRef, useEffect } from 'react';
import type { Message } from './types';
import { zhipuAI } from './api';
import ChatHeader from './components/ChatHeader';
import MessageItem from './components/MessageItem';
import ChatInput from './components/ChatInput';

interface ChatInterfaceProps {
  messages: Message[];
  onMessagesChange: (messages: Message[]) => void;
  onClearMessages: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onMessagesChange, onClearMessages }) => {
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (input: string) => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      role: 'user',
      timestamp: Date.now()
    };

    const newMessages = [...messages, userMessage];
    onMessagesChange(newMessages);
    setIsLoading(true);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: '',
      role: 'assistant',
      timestamp: Date.now(),
      done: false
    };

    newMessages.push(assistantMessage);
    onMessagesChange([...newMessages]);

    try {
      await zhipuAI.chatStream(newMessages, (chunk) => {
        assistantMessage.content += chunk;
        onMessagesChange([...newMessages]);
      });
      assistantMessage.done = true;
      onMessagesChange([...newMessages]);
    } catch (error) {
      console.error('Error sending message:', error);
      assistantMessage.content = '抱歉，处理您的请求时出错，请检查网络连接或稍后重试。';
      assistantMessage.done = true;
      onMessagesChange([...newMessages]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden">
      {/* Header */}
      <ChatHeader onClearMessages={onClearMessages} />
      
      {/* Messages Container - Scrollable */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{ 
          paddingBottom: '130px',
          scrollBehavior: 'smooth'
        }}
      >
        <div className="max-w-3xl mx-auto px-4 py-6">
          {messages.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-300px)] text-center">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">开始对话</h2>
                <p className="text-base text-gray-500">
                  输入您的问题，AI 将为您提供智能回答
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
                <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white border border-gray-100 text-base text-gray-600 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                  <span>💬</span>
                  <span>支持多轮对话</span>
                </div>
                <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white border border-gray-100 text-base text-gray-600 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                  <span>✨</span>
                  <span>代码高亮显示</span>
                </div>
                <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white border border-gray-100 text-base text-gray-600 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                  <span>💾</span>
                  <span>历史记录保存</span>
                </div>
              </div>
            </div>
          ) : (
            /* Messages List */
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageItem key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} className="h-6" />
            </div>
          )}
        </div>
      </div>

      {/* Input - Fixed at bottom */}
      <ChatInput onSend={handleSend} isLoading={isLoading} />
    </div>
  );
};

export default ChatInterface;