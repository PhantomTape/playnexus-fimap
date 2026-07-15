import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com/vulnerable.php');
  const [parameter, setParameter] = useState('file');
  const [cookie, setCookie] = useState('');
  const [userAgent, setUserAgent] = useState('');
  const [postData, setPostData] = useState('');
  const [threads, setThreads] = useState(10);
  const [timeout, setTimeout] = useState(10);
  const [followRedirects, setFollowRedirects] = useState(true);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        parameter: parameter || undefined,
        cookie: cookie || undefined,
        userAgent: userAgent || undefined,
        postData: postData || undefined,
        threads: threads > 0 ? threads : undefined,
        timeout: timeout > 0 ? timeout : undefined,
        followRedirects,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel circuit-glass-panel">
      <h2 className="panel-title electronic-text">Fimap Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="https://example.com/vulnerable.php" 
            className="circuit-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Vulnerable Parameter</label>
          <input 
            type="text" 
            value={parameter} 
            onChange={(e) => setParameter(e.target.value)} 
            placeholder="file, page, include" 
            className="circuit-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Cookie (optional)</label>
          <input 
            type="text" 
            value={cookie} 
            onChange={(e) => setCookie(e.target.value)} 
            placeholder="session=abc123" 
            className="circuit-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">User-Agent (optional)</label>
          <input 
            type="text" 
            value={userAgent} 
            onChange={(e) => setUserAgent(e.target.value)} 
            placeholder="Custom User-Agent" 
            className="circuit-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">POST Data (optional)</label>
          <input 
            type="text" 
            value={postData} 
            onChange={(e) => setPostData(e.target.value)} 
            placeholder="key=value&key2=value2" 
            className="circuit-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Threads: {threads}</label>
          <input 
            type="range" 
            min="1" 
            max="50" 
            value={threads} 
            onChange={(e) => setThreads(parseInt(e.target.value))} 
            className="circuit-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input 
            type="range" 
            min="1" 
            max="60" 
            value={timeout} 
            onChange={(e) => setTimeout(parseInt(e.target.value))} 
            className="circuit-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={followRedirects} 
              onChange={(e) => setFollowRedirects(e.target.checked)} 
              disabled={isScanning} 
              className="circuit-checkbox" 
            />
            <span>Follow Redirects</span>
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="circuit-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start Fimap Scan'}
        </button>
      </form>
    </div>
  );
};
