import React, { useState } from 'react';
import { Database, Search, Edit3, Save, X, ArrowLeft, Bot } from 'lucide-react';

const KnowledgeBase = ({ agents, onBack, onUpdate }) => {
  const [selectedAgent, setSelectedAgent] = useState('');
  const [editingKnowledge, setEditingKnowledge] = useState(false);
  const [knowledgeContent, setKnowledgeContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAgentSelect = (agentId) => {
    const agent = agents.find(a => a.agentId === agentId);
    setSelectedAgent(agentId);
    setKnowledgeContent(agent?.knowledgeBase || '');
    setEditingKnowledge(false);
  };

  const handleSaveKnowledge = () => {
    onUpdate(selectedAgent, { knowledgeBase: knowledgeContent });
    setEditingKnowledge(false);
  };

  const selectedAgentData = agents.find(a => a.agentId === selectedAgent);

  const filteredSentences = selectedAgentData?.knowledgeBase
    ? selectedAgentData.knowledgeBase
        .split('.')
        .filter(sentence => 
          sentence.trim() && 
          sentence.toLowerCase().includes(searchTerm.toLowerCase())
        )
    : [];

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
            <Database className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-semibold text-text">Knowledge Base Management</h1>
          </div>

          {agents.length === 0 ? (
            <div className="text-center py-12">
              <Bot className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">No AI Agents Available</h3>
              <p className="text-gray-500 mb-4">
                Create an AI agent first to manage its knowledge base.
              </p>
              <button
                onClick={onBack}
                className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg-custom font-medium transition-colors duration-200"
              >
                Go to Dashboard
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Agent Selection */}
              <div className="lg:col-span-1">
                <h3 className="font-medium text-text mb-4">Select Agent</h3>
                <div className="space-y-2">
                  {agents.map((agent) => (
                    <button
                      key={agent.agentId}
                      onClick={() => handleAgentSelect(agent.agentId)}
                      className={`w-full text-left p-3 rounded-md-custom border transition-colors duration-200 ${
                        selectedAgent === agent.agentId
                          ? 'border-primary bg-blue-50 text-primary'
                          : 'border-gray-200 hover:border-gray-300 text-text'
                      }`}
                    >
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-sm text-gray-500">
                        Status: {agent.status}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Knowledge Content */}
              <div className="lg:col-span-2">
                {selectedAgentData ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-text">
                        Knowledge Base: {selectedAgentData.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        {editingKnowledge ? (
                          <>
                            <button
                              onClick={handleSaveKnowledge}
                              className="flex items-center space-x-1 bg-accent hover:bg-green-600 text-white px-3 py-1 rounded-md-custom text-sm transition-colors duration-200"
                            >
                              <Save className="h-4 w-4" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => {
                                setEditingKnowledge(false);
                                setKnowledgeContent(selectedAgentData.knowledgeBase);
                              }}
                              className="flex items-center space-x-1 bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md-custom text-sm transition-colors duration-200"
                            >
                              <X className="h-4 w-4" />
                              <span>Cancel</span>
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setEditingKnowledge(true)}
                            className="flex items-center space-x-1 bg-primary hover:bg-blue-600 text-white px-3 py-1 rounded-md-custom text-sm transition-colors duration-200"
                          >
                            <Edit3 className="h-4 w-4" />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {!editingKnowledge && (
                      <div className="mb-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search knowledge base..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                      </div>
                    )}

                    {editingKnowledge ? (
                      <textarea
                        value={knowledgeContent}
                        onChange={(e) => setKnowledgeContent(e.target.value)}
                        className="w-full h-96 p-4 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                        placeholder="Enter knowledge base content..."
                      />
                    ) : (
                      <div className="border border-gray-300 rounded-md-custom p-4 h-96 overflow-y-auto bg-gray-50">
                        {searchTerm ? (
                          <div className="space-y-3">
                            {filteredSentences.length > 0 ? (
                              filteredSentences.map((sentence, index) => (
                                <div key={index} className="p-3 bg-white rounded-md-custom border border-gray-200">
                                  <p className="text-text">
                                    {sentence.split(new RegExp(`(${searchTerm})`, 'gi')).map((part, i) =>
                                      part.toLowerCase() === searchTerm.toLowerCase() ? (
                                        <mark key={i} className="bg-yellow-200">{part}</mark>
                                      ) : (
                                        part
                                      )
                                    )}
                                  </p>
                                </div>
                              ))
                            ) : (
                              <p className="text-gray-500 text-center py-8">
                                No results found for "{searchTerm}"
                              </p>
                            )}
                          </div>
                        ) : (
                          <div className="prose prose-sm max-w-none">
                            <p className="text-text leading-relaxed whitespace-pre-wrap">
                              {selectedAgentData.knowledgeBase}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-md-custom p-4">
                      <h4 className="font-medium text-text mb-2">Knowledge Base Statistics</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Total Characters:</span>
                          <span className="font-medium ml-2">
                            {selectedAgentData.knowledgeBase?.length || 0}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Word Count:</span>
                          <span className="font-medium ml-2">
                            {selectedAgentData.knowledgeBase?.split(/\s+/).length || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Database className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-text mb-2">Select an Agent</h3>
                    <p className="text-gray-500">
                      Choose an AI agent from the left to view and edit its knowledge base.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;