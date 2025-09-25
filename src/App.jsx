import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VideoUpload from './components/VideoUpload';
import AgentCreation from './components/AgentCreation';
import KnowledgeBase from './components/KnowledgeBase';
import ChatWidget from './components/ChatWidget';
import { useAppState } from './hooks/useAppState';

function App() {
  const { state, dispatch } = useAppState();
  const [currentView, setCurrentView] = useState('dashboard');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard state={state} onNavigate={setCurrentView} />;
      case 'upload':
        return <VideoUpload onVideoUploaded={(video) => {
          dispatch({ type: 'ADD_VIDEO', payload: video });
          setCurrentView('agent-creation');
        }} onBack={() => setCurrentView('dashboard')} />;
      case 'agent-creation':
        return <AgentCreation 
          videos={state.videos} 
          onAgentCreated={(agent) => {
            dispatch({ type: 'ADD_AGENT', payload: agent });
            setCurrentView('dashboard');
          }}
          onBack={() => setCurrentView('dashboard')}
        />;
      case 'knowledge-base':
        return <KnowledgeBase 
          agents={state.agents} 
          onBack={() => setCurrentView('dashboard')}
          onUpdate={(agentId, updates) => {
            dispatch({ type: 'UPDATE_AGENT', payload: { agentId, updates } });
          }}
        />;
      case 'chat-widget':
        return <ChatWidget 
          agents={state.agents} 
          onBack={() => setCurrentView('dashboard')}
        />;
      default:
        return <Dashboard state={state} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;