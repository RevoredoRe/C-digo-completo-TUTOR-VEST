import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft } from 'lucide-react';

const ChatTutor = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: 'Olá João! Como posso ajudar hoje?', sender: 'tutor', time: '14:30' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim()) {
      const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      setMessages([...messages, { 
        id: messages.length + 1, 
        text: newMessage, 
        sender: 'student', 
        time 
      }]);
      setNewMessage('');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/student')}
        className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
      >
        <ArrowLeft size={20} />
        Voltar ao Dashboard
      </button>

      <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-lg">
          <h3 className="font-bold text-lg">Chat com Tutor Carlos Eduardo</h3>
          <p className="text-sm text-blue-100">Especialista em Exatas • Online</p>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-4 flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`rounded-lg p-3 max-w-xs shadow ${
                  msg.sender === 'tutor'
                    ? 'bg-white border border-gray-200'
                    : 'bg-blue-600 text-white'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <span className={`text-xs mt-1 block ${msg.sender === 'tutor' ? 'text-gray-500' : 'text-blue-100'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t bg-white rounded-b-lg">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md flex items-center gap-2"
            >
              <Send size={18} />
              Enviar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatTutor;