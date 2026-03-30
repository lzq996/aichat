import { useState, useEffect } from 'react'
import ChatInterface from './ChatInterface'
import type { Message } from './types'
import './App.css'

const STORAGE_KEY = 'chat_messages';

function App() {
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const savedMessages = localStorage.getItem(STORAGE_KEY);
      return savedMessages ? JSON.parse(savedMessages) : [];
    } catch (error) {
      console.error('Error loading messages from localStorage:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error('Error saving messages to localStorage:', error);
    }
  }, [messages]);

  const handleClearMessages = () => {
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing messages from localStorage:', error);
    }
  };

  return (
    <div className="w-full h-screen">
      <ChatInterface 
        messages={messages} 
        onMessagesChange={setMessages}
        onClearMessages={handleClearMessages}
      />
    </div>
  )
}

export default App