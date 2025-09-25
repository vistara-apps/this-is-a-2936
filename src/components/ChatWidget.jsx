import React, { useState } from 'react';
import { MessageSquare, Copy, Code, ArrowLeft, Bot, User, Send } from 'lucide-react';

const ChatWidget = ({ agents, onBack }) => {
  const [selectedAgent, setSelectedAgent] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [userMessage, setUserMessage] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const selectedAgentData = agents.find(a => a.agentId === selectedAgent);

  const handleSendMessage = () => {
    if (!userMessage.trim() || !selectedAgentData) return;

    const newUserMessage = {
      id: Date.now(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, newUserMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: generateAIResponse(userMessage, selectedAgentData),
        sender: 'ai',
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setUserMessage('');
  };

  const generateAIResponse = (question, agent) => {
    const responses = [
      "Based on the video demonstration, here's how you can solve this issue...",
      "Let me walk you through the steps shown in the product video.",
      "According to the demonstration, the best approach is to...",
      "I can help you with that! In the video, we covered this exact scenario.",
      "Great question! The video shows a detailed solution for this.",
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const copyEmbedCode = () => {
    if (selectedAgentData) {
      navigator.clipboard.writeText(selectedAgentData.widgetScript);
    }
  };

  return (
    <div className="container-custom py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-text transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <div className="bg-surface rounded-lg-custom p-8 shadow-card">
          <div className="flex items-center space-x-3 mb-6">
            <MessageSquare className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-semibold text-text">Chat Widget</h1>
          </div>

          {agents.length === 0 ? (
            <div className="text-center py-12">
              <Bot className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">No AI Agents Available</h3>
              <p className="text-gray-500 mb-4">
                Create an AI agent first to generate a chat widget.
              </p>
              <button
                onClick={onBack}
                className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg-custom font-medium transition-colors duration-200"
              >
                Go to Dashboard
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Agent Selection & Embed Code */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Select AI Agent
                  </label>
                  <select
                    value={selectedAgent}
                    onChange={(e) => {
                      setSelectedAgent(e.target.value);
                      setChatMessages([]);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Choose an agent...</option>
                    {agents.map((agent) => (
                      <option key={agent.agentId} value={agent.agentId}>
                        {agent.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedAgentData && (
                  <>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg-custom p-4">
                      <h3 className="font-medium text-text mb-2">Agent Information</h3>
                      <div className="space-y-1 text-sm">
                        <div><strong>Name:</strong> {selectedAgentData.name}</div>
                        <div><strong>Status:</strong> {selectedAgentData.status}</div>
                        <div><strong>Personality:</strong> {selectedAgentData.personality}</div>
                        <div><strong>Response Style:</strong> {selectedAgentData.responseStyle}</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-text">
                          Embed Code
                        </label>
                        <button
                          onClick={copyEmbedCode}
                          className="flex items-center space-x-1 text-primary hover:text-blue-600 text-sm"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Copy</span>
                        </button>
                      </div>
                      <div className="bg-gray-900 text-green-400 p-4 rounded-md-custom text-sm font-mono overflow-x-auto">
                        <pre>{selectedAgentData.widgetScript}</pre>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => setShowPreview(!showPreview)}
                        className="w-full bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-md-custom font-medium transition-colors duration-200"
                      >
                        {showPreview ? 'Hide Preview' : 'Test Chat Widget'}
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Chat Preview */}
              <div>
                {selectedAgentData && showPreview ? (
                  <div className="border border-gray-300 rounded-lg-custom overflow-hidden">
                    <div className="bg-primary text-white p-4 flex items-center space-x-2">
                      <Bot className="h-5 w-5" />
                      <span className="font-medium">{selectedAgentData.name}</span>
                    </div>
                    
                    <div className="h-96 p-4 overflow-y-auto bg-gray-50">
                      {chatMessages.length === 0 ? (
                        <div className="text-center py-8">
                          <Bot className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500 text-sm">
                            Hi! I'm {selectedAgentData.name}. Ask me anything about the product!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {chatMessages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div
                                className={`max-w-xs px-3 py-2 rounded-lg-custom ${
                                  message.sender === 'user'
                                    ? 'bg-primary text-white'
                                    : 'bg-white border border-gray-200 text-text'
                                }`}
                              >
                                <div className="flex items-start space-x-2">
                                  {message.sender === 'ai' && (
                                    <Bot className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                                  )}
                                  {message.sender === 'user' && (
                                    <User className="h-4 w-4 text-white mt-0.5 flex-shrink-0" />
                                  )}
                                  <p className="text-sm">{message.text}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t border-gray-200 p-4 bg-white">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={userMessage}
                          onChange={(e) => setUserMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder="Type your question..."
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!userMessage.trim()}
                          className="bg-primary hover:bg-blue-600 disabled:bg-gray-300 text-white px-3 py-2 rounded-md-custom transition-colors duration-200"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg-custom p-8 text-center">
                    <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-text mb-2">Chat Widget Preview</h3>
                    <p className="text-gray-500">
                      {selectedAgentData 
                        ? 'Click "Test Chat Widget" to see how your agent responds'
                        : 'Select an agent to preview the chat widget'
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-md-custom">
            <h4 className="font-medium text-yellow-800 mb-2">Integration Instructions</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Copy the embed code and paste it before the closing &lt;/body&gt; tag</li>
              <li>• The widget will appear as a chat button in the bottom-right corner</li>
              <li>• Customize position and styling using data attributes</li>
              <li>• The agent will respond based on your uploaded video content</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;