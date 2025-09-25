import React from 'react';
import { Video, Bot, Database, MessageSquare, Home } from 'lucide-react';

const Header = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'upload', label: 'Upload Video', icon: Video },
    { id: 'agent-creation', label: 'Create Agent', icon: Bot },
    { id: 'knowledge-base', label: 'Knowledge Base', icon: Database },
    { id: 'chat-widget', label: 'Chat Widget', icon: MessageSquare },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface shadow-card z-50 border-b border-gray-200">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text">VidAssist AI</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md-custom text-sm font-medium transition-colors duration-200 ${
                    currentView === item.id
                      ? 'bg-primary text-white'
                      : 'text-text hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">Free Plan</div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium">
              D
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;