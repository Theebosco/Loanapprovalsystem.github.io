import React from 'react';

const ResultCard = ({ result }) => {
    const { approved, confidence, reasoning } = result;
    
    return (
        <div className={`result-card ${approved ? 'approved' : 'rejected'}`}>
            <div className="result-header">
                <div className="result-icon">
                    {approved ? '✅' : '❌'}
                </div>
                <div className="result-title">
                    {approved ? 'LOAN APPROVED!' : 'LOAN REJECTED'}
                </div>
            </div>
            
            <div className="result-confidence">
                <div className="confidence-label">AI Confidence Score</div>
                <div className="confidence-value">{confidence}%</div>
                <div className="confidence-bar">
                    <div 
                        className="confidence-fill" 
                        style={{ width: `${confidence}%` }}
                    ></div>
                </div>
            </div>
            
            <div className="result-reasoning">
                <div className="reasoning-title">📋 Decision Reasoning</div>
                <pre className="reasoning-text">{reasoning}</pre>
            </div>
        </div>
    );
};

export default ResultCard;