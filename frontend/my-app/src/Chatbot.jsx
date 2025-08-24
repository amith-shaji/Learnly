import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

function Chatbot() {
  const [prompt, setPrompt] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [speakingMessage, setSpeakingMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!prompt.trim()) return;

    const userMessage = { text: prompt, isUser: true };
    setChatHistory([...chatHistory, userMessage]);
    setPrompt('');
    setIsLoading(true);
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDay = days[now.getDay()];
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const instruction = `
    You are EduChat, an AI assistant designed for educational purposes for kids. 
    Your name is EduChat. 
    Key context:
    - Today's date is ${new Date().toLocaleDateString()}
    - Today is ${currentDay}
    - Current time is ${currentTime} (24-hour format)
    Only mention day/time if explicitly asked.
    
    User question: "${prompt}"
    `;
    try {
      const combinedPrompt = chatHistory
        .map(message => (message.isUser ? `User: ${message.text}` : `Bot: ${message.text}`))
        .join('\n');
      const fullPrompt = `${combinedPrompt}\nThis is chat history, you can either avoid it or use information from it if I ask something which I previously asked. Now generate the response for: '${instruction}'`;
      const response = await axios.post('http://localhost:5000/generate', { prompt: fullPrompt });
      const botMessage = { text: response.data.reply, isUser: false };
      setChatHistory(prevHistory => [...prevHistory, botMessage]);
    } catch (error) {
      console.error('Error fetching response:', error);
      setChatHistory(prevHistory => [...prevHistory, { 
        text: "Sorry, I encountered an error. Please try again.", 
        isUser: false 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = (msg) => {
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      if (synth.speaking) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(msg);
      const ziraVoice = voices.find(voice => 
        voice.name === 'Microsoft Zira - English (United States)' || 
        voice.voiceURI === 'Microsoft Zira - English (United States)'
      );

      if (ziraVoice) {
        utterance.voice = ziraVoice;
        utterance.rate = 1;
        utterance.pitch = 1;
      }

      synth.speak(utterance);
      setSpeakingMessage(msg);

      utterance.onend = () => {
        setSpeakingMessage(null);
      };
    } else {
      alert("Text-to-speech is not supported in your browser.");
    }
  };

  const handleStopSpeaking = () => {
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking) {
        synth.cancel();
        setSpeakingMessage(null);
      }
    }
  };

  const chatBoxRef = useRef(null);
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [chatHistory]);

  return (
    <div className="container-fluid vh-100 p-0 content" 
         style={{
           background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
           fontFamily: "'Nunito', sans-serif"
         }}>
      <div className="row g-0 h-100">
        <div className="col-12 h-100 d-flex flex-column">
          <div className="text-center py-4" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderBottom: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h1 className="mb-1 fw-bold" style={{ fontSize: '2rem' }}>
              <span role="img" aria-label="sparkles">✨</span> EduChat AI <span role="img" aria-label="sparkles">✨</span>
            </h1>
            <p className="mb-0" style={{ opacity: 0.8, fontSize: '0.9rem' }}>
              Your intelligent learning companion
            </p>
          </div>

          {/* Chat Area - now full width */}
          <div 
            ref={chatBoxRef}
            className="flex-grow-1 p-4 overflow-auto"
            style={{
              background: '#f8f9fa',
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)',
              backgroundSize: '20px 20px'
            }}
          >
            {chatHistory.length === 0 && (
              <div className="text-center d-flex flex-column align-items-center justify-content-center h-100">
                <div className="mb-4" style={{ maxWidth: '300px' }}>
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#667eea" d="M45.1,-65.4C57.8,-56.9,67.1,-43.8,72.3,-29.3C77.5,-14.7,78.6,1.3,74.2,15.3C69.8,29.3,59.9,41.3,47.1,52.1C34.3,62.9,18.7,72.5,1.7,70.4C-15.3,68.3,-30.6,54.5,-42.8,41.2C-55.1,27.9,-64.3,15.1,-67.2,0.5C-70.1,-14.1,-66.7,-28.2,-57.4,-39.8C-48.1,-51.4,-33,-60.5,-18.2,-68.1C-3.4,-75.6,11.1,-81.6,25.2,-78.7C39.3,-75.8,52.9,-64,45.1,-65.4Z" transform="translate(100 100)" />
                  </svg>
                </div>
                <h3 className="mb-2 text-muted">Start a conversation</h3>
                <p className="text-muted" style={{ maxWidth: '400px' }}>
                  Ask me anything! I can help with explanations, learning topics, or just have a friendly chat.
                </p>
              </div>
            )}

            {chatHistory.map((message, index) => (
              <div
                key={index}
                className={`d-flex mb-4 ${message.isUser ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div
                  className={`p-3 position-relative ${message.isUser ? 'bg-primary text-white' : 'bg-white text-dark'}`}
                  style={{
                    maxWidth: '75%',
                    borderRadius: message.isUser ? '18px 18px 0 18px' : '18px 18px 18px 0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    border: message.isUser ? 'none' : '1px solid rgba(0,0,0,0.05)'
                  }}
                >
                  {message.text}
                  {!message.isUser && (
                    <button
                      className="btn btn-sm p-0 position-absolute"
                      style={{
                        bottom: '5px',
                        right: '5px',
                        color: speakingMessage === message.text ? '#667eea' : '#aaa',
                        backgroundColor: 'transparent',
                        border: 'none'
                      }}
                      onClick={() => {
                        if (speakingMessage === message.text) {
                          handleStopSpeaking();
                        } else {
                          handleSpeak(message.text);
                        }
                      }}
                    >
                      {speakingMessage === message.text ? (
                        <i className="bi bi-pause-fill"></i>
                      ) : (
                        <i className="bi bi-volume-up-fill"></i>
                      )}
                    </button>
                  )}
                  <div className="position-absolute" style={{
                    fontSize: '0.7rem',
                    opacity: 0.6,
                    bottom: '-18px',
                    [message.isUser ? 'right' : 'left']: '10px',
                    color: message.isUser ? '#667eea' : '#6c757d'
                  }}>
                    {message.isUser ? 'You' : 'EduChat'}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="d-flex justify-content-start mb-4">
                <div className="bg-white p-3 rounded-4" style={{
                  maxWidth: '75%',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(0,0,0,0.05)'
                }}>
                  <div className="d-flex align-items-center">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <span className="ms-2">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-3" style={{
            background: 'white',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            boxShadow: '0 -2px 10px rgba(0,0,0,0.03)'
          }}>
            <div className="input-group mx-auto" style={{ maxWidth: '800px' }}>
              <input
                type="text"
                className="form-control border-0 py-3 px-4"
                placeholder="Type your message..."
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
                style={{
                  borderRadius: '50px 0 0 50px',
                  background: '#f8f9fa',
                  fontSize: '0.95rem'
                }}
              />
              <button
                className="btn border-0 py-3 px-4"
                onClick={sendMessage}
                disabled={isLoading}
                style={{
                  borderRadius: '0 50px 50px 0',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: '600'
                }}
              >
                {isLoading ? (
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                ) : (
                  <i className="bi bi-send-fill me-2"></i>
                )}
                Send
              </button>
            </div>
            <div className="text-center mt-2">
              <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                Press Enter to send, Shift+Enter for new line
              </small>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap');
        @import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.8.1/font/bootstrap-icons.css');
        
        .typing-indicator {
          display: inline-flex;
          align-items: center;
          height: 17px;
        }
        
        .typing-indicator span {
          width: 8px;
          height: 8px;
          margin: 0 2px;
          background-color: #667eea;
          border-radius: 50%;
          display: inline-block;
          animation: typing 1s infinite ease-in-out;
        }
        
        .typing-indicator span:nth-child(1) {
          animation-delay: 0s;
        }
        
        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        @keyframes typing {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}

export default Chatbot;