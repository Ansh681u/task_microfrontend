import React, { useState } from 'react';

interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: Date;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! Welcome to the chat.", sender: "System", timestamp: new Date() }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (newMessage.trim()) {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: newMessage,
        sender: "User",
        timestamp: new Date()
      }]);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '500px',
      maxWidth: '600px',
      margin: '20px auto',
      border: '1px solid #e1e1e1',
      borderRadius: '8px',
      background: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        padding: '15px 20px',
        borderBottom: '1px solid #e1e1e1',
        background: '#f8f9fa',
        borderRadius: '8px 8px 0 0'
      }}>
        <h2 style={{ margin: 0, color: '#2c3e50', fontSize: '1.2rem' }}>
          💬 Chat Application
        </h2>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        {messages.map(msg => (
          <div key={msg.id} style={{
            alignSelf: msg.sender === 'User' ? 'flex-end' : 'flex-start',
            background: msg.sender === 'User' ? '#007bff' : '#e9ecef',
            color: msg.sender === 'User' ? 'white' : 'black',
            padding: '10px 15px',
            borderRadius: '15px',
            maxWidth: '70%',
            wordBreak: 'break-word'
          }}>
            <div style={{ fontSize: '0.9rem', marginBottom: '4px', fontWeight: 500 }}>
              {msg.text}
            </div>
            <div style={{
              fontSize: '0.7rem',
              opacity: 0.8,
              textAlign: msg.sender === 'User' ? 'right' : 'left'
            }}>
              {msg.timestamp.toLocaleTimeString()}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        padding: '15px',
        borderTop: '1px solid #e1e1e1',
        display: 'flex',
        gap: '10px',
        background: '#f8f9fa',
        borderRadius: '0 0 8px 8px'
      }}>
        <textarea
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          style={{
            flex: 1,
            border: '1px solid #ced4da',
            borderRadius: '4px',
            padding: '8px 12px',
            resize: 'none',
            height: '40px',
            lineHeight: '24px',
            fontSize: '0.9rem'
          }}
        />
        <button
          onClick={handleSend}
          style={{
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '8px 16px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'background 0.2s'
          }}
          onMouseOver={e => (e.currentTarget.style.background = '#0056b3')}
          onMouseOut={e => (e.currentTarget.style.background = '#007bff')}
        >
          Send
        </button>
      </div>
    </div>
  );
}
