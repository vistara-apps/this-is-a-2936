import React, { useState } from 'react';
import { Bot, Video, Settings, CheckCircle, ArrowLeft, Wand2 } from 'lucide-react';

const AgentCreation = ({ videos, onAgentCreated, onBack }) => {
  const [selectedVideo, setSelectedVideo] = useState('');
  const [agentName, setAgentName] = useState('');
  const [agentPersonality, setAgentPersonality] = useState('helpful');
  const [responseStyle, setResponseStyle] = useState('detailed');
  const [isCreating, setIsCreating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCreateAgent = async () => {
    if (!selectedVideo || !agentName) return;

    setIsCreating(true);
    
    // Simulate AI agent creation process
    setTimeout(() => {
      const selectedVideoData = videos.find(v => v.videoId === selectedVideo);
      
      const newAgent = {
        agentId: `agent-${Date.now()}`,
        userId: 'user-1',
        videoId: selectedVideo,
        name: agentName,
        personality: agentPersonality,
        responseStyle: responseStyle,
        modelName: 'gpt-4',
        status: 'active',
        widgetScript: generateWidgetScript(),
        knowledgeBase: selectedVideoData?.transcription || '',
        interactions: 0,
        createdAt: new Date().toISOString(),
      };
      
      setIsCreating(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        onAgentCreated(newAgent);
      }, 2000);
    }, 3000);
  };

  const generateWidgetScript = () => {
    return `<script>
  (function() {
    const script = document.createElement('script');
    script.src = 'https://cdn.vidassist.ai/widget.js';
    script.setAttribute('data-agent-id', '${agentName.toLowerCase().replace(/\s+/g, '-')}');
    script.setAttribute('data-position', 'bottom-right');
    document.head.appendChild(script);
  })();
</script>`;
  };

  if (showSuccess) {
    return (
      <div className="container-custom py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-surface rounded-lg-custom p-8 shadow-card">
            <CheckCircle className="h-16 w-16 text-accent mx-auto mb-6" />
            <h1 className="text-2xl font-semibold text-text mb-4">AI Agent Created Successfully!</h1>
            <p className="text-gray-600 mb-6">
              Your AI agent "{agentName}" is now ready to answer questions based on your video content.
            </p>
            <div className="animate-pulse text-sm text-gray-500">
              Redirecting to dashboard...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isCreating) {
    return (
      <div className="container-custom py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-surface rounded-lg-custom p-8 shadow-card">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-6"></div>
            <h1 className="text-2xl font-semibold text-text mb-4">Creating AI Agent</h1>
            <p className="text-gray-600 mb-6">
              Training your AI agent with video content and configuring responses...
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <div>✓ Processing video transcription</div>
              <div>✓ Creating knowledge embeddings</div>
              <div className="animate-pulse">⏳ Configuring AI personality</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div className="max-w-4xl mx-auto">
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
            <Bot className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-semibold text-text">Create AI Agent</h1>
          </div>

          {videos.length === 0 ? (
            <div className="text-center py-12">
              <Video className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">No Videos Available</h3>
              <p className="text-gray-500 mb-4">
                You need to upload and process a video before creating an AI agent.
              </p>
              <button
                onClick={onBack}
                className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg-custom font-medium transition-colors duration-200"
              >
                Upload Video First
              </button>
            </div>
          ) : (
            <form className="space-y-6">
              {/* Video Selection */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Select Video Source
                </label>
                <select
                  value={selectedVideo}
                  onChange={(e) => setSelectedVideo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Choose a processed video...</option>
                  {videos.map((video) => (
                    <option key={video.videoId} value={video.videoId}>
                      {video.fileName} ({video.status})
                    </option>
                  ))}
                </select>
              </div>

              {/* Agent Name */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Agent Name
                </label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="e.g., Product Support Bot"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Agent Personality */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Agent Personality
                </label>
                <select
                  value={agentPersonality}
                  onChange={(e) => setAgentPersonality(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="helpful">Helpful & Professional</option>
                  <option value="friendly">Friendly & Casual</option>
                  <option value="technical">Technical & Precise</option>
                  <option value="enthusiastic">Enthusiastic & Engaging</option>
                </select>
              </div>

              {/* Response Style */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Response Style
                </label>
                <select
                  value={responseStyle}
                  onChange={(e) => setResponseStyle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="detailed">Detailed explanations</option>
                  <option value="concise">Concise & to the point</option>
                  <option value="step-by-step">Step-by-step instructions</option>
                  <option value="conversational">Conversational & engaging</option>
                </select>
              </div>

              {/* Preview Section */}
              {selectedVideo && agentName && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg-custom p-6">
                  <h3 className="font-medium text-text mb-3">Agent Preview</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {agentName}</div>
                    <div><strong>Source:</strong> {videos.find(v => v.videoId === selectedVideo)?.fileName}</div>
                    <div><strong>Personality:</strong> {agentPersonality}</div>
                    <div><strong>Style:</strong> {responseStyle}</div>
                  </div>
                </div>
              )}

              {/* Create Button */}
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={onBack}
                  className="px-6 py-3 border border-gray-300 rounded-lg-custom font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateAgent}
                  disabled={!selectedVideo || !agentName}
                  className="flex items-center space-x-2 bg-primary hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg-custom font-medium transition-colors duration-200"
                >
                  <Wand2 className="h-4 w-4" />
                  <span>Create AI Agent</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentCreation;