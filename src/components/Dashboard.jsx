import React from 'react';
import { Video, Bot, Upload, MessageSquare, ArrowRight, Play } from 'lucide-react';

const Dashboard = ({ state, onNavigate }) => {
  const stats = [
    {
      label: 'Videos Uploaded',
      value: state.videos.length,
      icon: Video,
      color: 'text-blue-600 bg-blue-100',
    },
    {
      label: 'AI Agents Created',
      value: state.agents.length,
      icon: Bot,
      color: 'text-accent bg-green-100',
    },
    {
      label: 'Processing Minutes',
      value: state.videos.reduce((acc, video) => acc + (video.duration || 0), 0),
      icon: Play,
      color: 'text-purple-600 bg-purple-100',
    },
    {
      label: 'Chat Interactions',
      value: state.agents.reduce((acc, agent) => acc + (agent.interactions || 0), 0),
      icon: MessageSquare,
      color: 'text-orange-600 bg-orange-100',
    },
  ];

  const recentVideos = state.videos.slice(-3);
  const recentAgents = state.agents.slice(-3);

  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-text mb-4">
          Turn your product videos into instant AI-powered support agents
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Upload demonstration videos and automatically generate AI agents that answer customer questions
        </p>
        
        {state.videos.length === 0 && (
          <button
            onClick={() => onNavigate('upload')}
            className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg-custom font-medium flex items-center space-x-2 transition-colors duration-200"
          >
            <Upload className="h-5 w-5" />
            <span>Upload Your First Video</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-surface rounded-lg-custom p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg-custom ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Videos */}
        <div className="bg-surface rounded-lg-custom p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-text">Recent Videos</h2>
            <button
              onClick={() => onNavigate('upload')}
              className="text-primary hover:text-blue-600 font-medium text-sm"
            >
              Upload New
            </button>
          </div>
          
          {recentVideos.length > 0 ? (
            <div className="space-y-3">
              {recentVideos.map((video) => (
                <div key={video.videoId} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md-custom">
                  <Video className="h-8 w-8 text-gray-400" />
                  <div className="flex-1">
                    <p className="font-medium text-text">{video.fileName}</p>
                    <p className="text-sm text-gray-500">
                      {video.status === 'processed' ? 'Processed' : 'Processing...'}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(video.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Video className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No videos uploaded yet</p>
              <button
                onClick={() => onNavigate('upload')}
                className="text-primary hover:text-blue-600 font-medium text-sm mt-2"
              >
                Upload your first video
              </button>
            </div>
          )}
        </div>

        {/* Recent AI Agents */}
        <div className="bg-surface rounded-lg-custom p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-text">AI Agents</h2>
            <button
              onClick={() => onNavigate('agent-creation')}
              className="text-primary hover:text-blue-600 font-medium text-sm"
            >
              Create Agent
            </button>
          </div>
          
          {recentAgents.length > 0 ? (
            <div className="space-y-3">
              {recentAgents.map((agent) => (
                <div key={agent.agentId} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md-custom">
                  <Bot className="h-8 w-8 text-accent" />
                  <div className="flex-1">
                    <p className="font-medium text-text">{agent.name}</p>
                    <p className="text-sm text-gray-500">
                      Status: {agent.status}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(agent.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No AI agents created yet</p>
              <button
                onClick={() => onNavigate('agent-creation')}
                className="text-primary hover:text-blue-600 font-medium text-sm mt-2"
              >
                Create your first agent
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;