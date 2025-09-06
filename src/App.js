import React, { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // 添加用户消息
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input.trim()
    };
    setMessages(prev => [...prev, userMessage]);

    // 添加系统消息 - 正在部署
    const systemMessage = {
      id: Date.now() + 1,
      type: 'system',
      content: 'Deploying, please wait...',
      isDeploying: true
    };
    setMessages(prev => [...prev, systemMessage]);

    setIsDeploying(true);
    setInput('');

    try {
      // 调用部署API
      const response = await fetch('http://localhost:8080/deploy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: userMessage.content
        })
      });

      const result = await response.json();

      // 移除正在部署的消息，添加结果消息
      setMessages(prev => {
        const filtered = prev.filter(msg => !msg.isDeploying);
        return [...filtered, {
          id: Date.now() + 2,
          type: 'system',
          content: 'Deployment completed!',
          result: result,
          isResult: true
        }];
      });

    } catch (error) {
      // 移除正在部署的消息，添加错误消息
      setMessages(prev => {
        const filtered = prev.filter(msg => !msg.isDeploying);
        return [...filtered, {
          id: Date.now() + 2,
          type: 'system',
          content: 'Deployment failed: ' + error.message,
          isError: true
        }];
      });
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">
          <h1>🚀 Deployment Assistant</h1>
          <p>Enter GitHub repository URL to start deployment</p>
        </div>
        
        <div className="messages-container">
          {messages.length === 0 && (
            <div className="welcome-message">
              <div className="welcome-icon">🤖</div>
              <h2>Welcome to Deployment Assistant</h2>
              <p>Enter a GitHub repository URL and I'll help you deploy your application quickly</p>
              <div className="example">
                <strong>Example:</strong>
                <code>"Deploy this application on Azure  and a repository link https://github.com/bochaoli95/COEN6761" </code>
              </div>
            </div>
          )}
          
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              {message.type === 'user' && (
                <div className="message-content">
                  <div className="message-avatar">👤</div>
                  <div className="message-text">{message.content}</div>
                </div>
              )}
              
              {message.type === 'system' && (
                <div className="message-content">
                  <div className="message-avatar">🤖</div>
                  <div className="message-text">
                    {message.isDeploying && (
                      <div className="deploying">
                        <div className="spinner"></div>
                        <span>{message.content}</span>
                      </div>
                    )}
                    
                    {message.isResult && (
                      <div className="result">
                        <div className="result-header">
                          <span className="success-icon">✅</span>
                          <span>{message.content}</span>
                        </div>
                        {(() => {
                          const result = message.result;
                          const deploymentUrl = result.deployment_url || result.deployment_result?.deployment_url;
                          const duration = result.deployment_result?.total_duration_seconds;
                          const durationMinutes = duration ? Math.floor(duration / 60) : 0;
                          const durationSeconds = duration ? Math.floor(duration % 60) : 0;
                          
                          return (
                            <div className="deployment-success">
                              <div className="success-info">
                                <h4>🎉 Deployment Successful!</h4>
                                {deploymentUrl && (
                                  <p><strong>Deployment URL:</strong> <a href={deploymentUrl} target="_blank" rel="noopener noreferrer">{deploymentUrl}</a></p>
                                )}
                                <p><strong>Total Duration:</strong> {durationMinutes}m {durationSeconds}s</p>
                              </div>
                            </div>
                          );
                        })()}
                        <div className="result-details">
                          <h4>Full Deployment Result:</h4>
                          <pre>{JSON.stringify(message.result, null, 2)}</pre>
                        </div>
                      </div>
                    )}
                    
                    {message.isError && (
                      <div className="error">
                        <span className="error-icon">❌</span>
                        <span>{message.content}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <form onSubmit={handleSubmit} className="input-form">
          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter GitHub repository URL..."
              disabled={isDeploying}
              className="message-input"
            />
            <button 
              type="submit" 
              disabled={isDeploying || !input.trim()}
              className="send-button"
            >
              {isDeploying ? 'Deploying...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
