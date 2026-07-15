import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel circuit-glass-panel">
        <h2 className="panel-title electronic-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">⚡</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a Fimap file inclusion scan</p>
        </div>
      </div>
    );
  }

  const vulnsByType = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.type] = (acc[v.type] || 0) + 1;
    return acc;
  }, {}) || {};

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  return (
    <div className="results-panel circuit-glass-panel">
      <h2 className="panel-title electronic-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsByType).length > 0 && (
          <div className="summary-item">
            <strong>By Type:</strong>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginLeft: '10px' }}>
              {Object.entries(vulnsByType).map(([type, count]: [string, any]) => (
                <span key={type} className={`type-badge ${type.toLowerCase()}`}>
                  {type}: {count}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 className="section-title">File Inclusion Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card type-${vuln.type.toLowerCase()}`}>
                  <div className="vuln-header">
                    <div className="vuln-type">{vuln.type}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value code-text">{vuln.url}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Parameter:</span>
                      <span className="detail-value">{vuln.parameter}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Payload:</span>
                      <span className="detail-value code-text">{vuln.payload}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Technique:</span>
                      <span className="detail-value">{vuln.technique}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.proof && (
                      <div className="detail-row">
                        <span className="detail-label">Proof:</span>
                        <span className="detail-value code-text">{vuln.proof}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The target appears to be secure against file inclusion attacks.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
