
import React, { useState, useRef, useEffect } from 'react';
import { getChatbotResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! How can I help you with Narayan Vidyalaya today?' },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newUserMessage: Message = { role: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    const chatHistory = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
    }));
    
    const botResponseText = await getChatbotResponse(chatHistory, userInput);
    
    const newBotMessage: Message = { role: 'model', text: botResponseText };
    setMessages(prev => [...prev, newBotMessage]);
    setIsLoading(false);
  };

  return (
    <>
      <div className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${isOpen ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-orange-500 text-white rounded-full p-4 shadow-xl hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
          aria-label="Open School Assistant Chatbot"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
            <path d="M4 12a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z" />
            <path fillRule="evenodd" d="M18 8a2 2 0 01-2-2H4a2 2 0 01-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8zm-2 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className={`fixed bottom-5 right-5 w-[calc(100%-2.5rem)] max-w-md h-[70vh] z-50 transition-all duration-300 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
        <div className="bg-white rounded-2xl shadow-xl flex flex-col h-full border">
          <header className="bg-blue-800 text-white p-4 flex justify-between items-center rounded-t-2xl">
            <h3 className="font-bold text-lg">School Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-2xl leading-none hover:opacity-75" aria-label="Close Chatbot">&times;</button>
          </header>
          <div ref={chatBoxRef} className="flex-grow p-4 overflow-y-auto bg-gray-50">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} mb-3`}>
                <div className={`rounded-xl px-4 py-2 max-w-[80%] ${msg.role === 'user' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start mb-3">
                <div className="rounded-xl px-4 py-2 bg-gray-200 text-gray-800">
                  <div className="flex items-center space-x-1">
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleSendMessage} className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex items-center">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-grow border rounded-l-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
                disabled={isLoading}
                aria-label="Your message"
              />
              <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-blue-800 text-white rounded-r-full p-2.5 hover:bg-blue-900 disabled:bg-gray-400 transition-colors" aria-label="Send message">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
