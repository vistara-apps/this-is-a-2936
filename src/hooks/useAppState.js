import { useReducer } from 'react';

const initialState = {
  user: {
    userId: 'user-1',
    email: 'demo@example.com',
    subscriptionPlan: 'free',
    createdAt: new Date().toISOString(),
  },
  videos: [],
  agents: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_VIDEO':
      return {
        ...state,
        videos: [...state.videos, action.payload],
      };
    case 'ADD_AGENT':
      return {
        ...state,
        agents: [...state.agents, action.payload],
      };
    case 'UPDATE_AGENT':
      return {
        ...state,
        agents: state.agents.map(agent =>
          agent.agentId === action.payload.agentId
            ? { ...agent, ...action.payload.updates }
            : agent
        ),
      };
    case 'DELETE_VIDEO':
      return {
        ...state,
        videos: state.videos.filter(video => video.videoId !== action.payload),
        agents: state.agents.filter(agent => agent.videoId !== action.payload),
      };
    case 'DELETE_AGENT':
      return {
        ...state,
        agents: state.agents.filter(agent => agent.agentId !== action.payload),
      };
    default:
      return state;
  }
}

export function useAppState() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return { state, dispatch };
}