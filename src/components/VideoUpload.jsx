import React, { useState } from 'react';
import { Upload, Video, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

const VideoUpload = ({ onVideoUploaded, onBack }) => {
  const [uploadState, setUploadState] = useState('idle'); // idle, uploading, processing, completed
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploadState('uploading');
    
    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setUploadState('processing');
          
          // Simulate processing
          setTimeout(() => {
            const newVideo = {
              videoId: `video-${Date.now()}`,
              userId: 'user-1',
              fileName: selectedFile.name,
              uploadUrl: URL.createObjectURL(selectedFile),
              transcription: generateMockTranscription(),
              analysisData: generateMockAnalysis(),
              status: 'processed',
              duration: Math.floor(Math.random() * 600) + 60, // 1-10 minutes
              createdAt: new Date().toISOString(),
            };
            
            setUploadState('completed');
            setTimeout(() => {
              onVideoUploaded(newVideo);
            }, 1000);
          }, 2000);
          
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const generateMockTranscription = () => {
    return `Welcome to our product demonstration. In this video, we'll show you how to use our innovative features. 
    First, let's start with the basic setup process. Navigate to the settings panel and configure your preferences. 
    Next, we'll explore the advanced features that make our product unique. You can customize workflows, 
    set up automation rules, and integrate with your existing tools. If you encounter any issues, 
    our support team is here to help. Thank you for watching this demonstration.`;
  };

  const generateMockAnalysis = () => {
    return {
      keyTopics: ['Setup Process', 'Configuration', 'Advanced Features', 'Automation', 'Support'],
      sentiment: 'positive',
      difficulty: 'beginner',
      estimatedQuestions: [
        'How do I access the settings panel?',
        'What automation rules can I set up?',
        'How do I integrate with existing tools?',
        'What if I encounter issues during setup?'
      ]
    };
  };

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
          <h1 className="text-2xl font-semibold text-text mb-6">Upload Product Video</h1>
          
          {uploadState === 'idle' && (
            <div className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg-custom p-8 text-center">
                <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text mb-2">
                  {selectedFile ? selectedFile.name : 'Select a video file'}
                </h3>
                <p className="text-gray-500 mb-4">
                  Upload your product demonstration video to create an AI agent
                </p>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="video-upload"
                />
                <label
                  htmlFor="video-upload"
                  className="inline-flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-md-custom font-medium cursor-pointer transition-colors duration-200"
                >
                  <Upload className="h-4 w-4" />
                  <span>Choose Video File</span>
                </label>
              </div>

              {selectedFile && (
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-md-custom">
                  <div className="flex items-center space-x-3">
                    <Video className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-medium text-text">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleUpload}
                    className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-md-custom font-medium transition-colors duration-200"
                  >
                    Upload & Process
                  </button>
                </div>
              )}
            </div>
          )}

          {uploadState === 'uploading' && (
            <div className="space-y-6">
              <div className="text-center">
                <Upload className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
                <h3 className="text-lg font-medium text-text mb-2">Uploading Video</h3>
                <p className="text-gray-500">Please wait while we upload your video...</p>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              
              <p className="text-center text-sm text-gray-500">{progress}% complete</p>
            </div>
          )}

          {uploadState === 'processing' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <h3 className="text-lg font-medium text-text mb-2">Processing Video</h3>
                <p className="text-gray-500">Transcribing audio and analyzing content...</p>
              </div>
            </div>
          )}

          {uploadState === 'completed' && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text mb-2">Video Processed Successfully</h3>
                <p className="text-gray-500">Your video has been transcribed and analyzed. Ready to create an AI agent!</p>
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-md-custom">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-yellow-800">Processing Requirements</h4>
                <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                  <li>• Video files up to 100MB supported</li>
                  <li>• Formats: MP4, MOV, AVI, WebM</li>
                  <li>• Processing time: ~1-2 minutes per video minute</li>
                  <li>• Clear audio required for best transcription results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoUpload;