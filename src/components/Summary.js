import React from "react";

const Summary = () => {
  // PKR Formatter with better formatting
  const formatPKR = (amount) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount).replace('PKR', '₨');
  };

  // Enhanced sample data
  const portfolioData = {
    marginAvailable: 374000,
    marginsUsed: 0,
    openingBalance: 374000,
    holdingsCount: 13,
    profitLoss: 155000,
    profitLossPercent: 5.2,
    currentValue: 3143000,
    investment: 2988000,
    todayGain: 12500
  };

  return (
    <div className="summary-container">
      {/* Greeting Section with beautiful gradient */}
      <div className="greeting-section">
        <h3 className="greeting-text">
          <span className="salam">السلام علیکم</span>
          <span className="welcome">Welcome to your PSX Dashboard</span>
        </h3>
        <div className="today-gain">
          <span className="gain-label">Today's Gain:</span>
          <span className="gain-value text-success">+{formatPKR(portfolioData.todayGain)}</span>
        </div>
      </div>

      {/* Equity Card with animated border */}
      <div className="summary-card equity-card">
        <div className="card-header">
          <h4 className="card-title">
            <i className="bi bi-wallet2"></i> Equity Summary
          </h4>
          <span className="badge bg-primary">Live</span>
        </div>
        
        <div className="card-body">
          <div className="equity-highlight">
            <div className="equity-amount">
              {formatPKR(portfolioData.marginAvailable)}
            </div>
            <div className="equity-label">Available Margin</div>
          </div>

          <div className="equity-details">
            <div className="detail-item">
              <div className="detail-label">Margins Used</div>
              <div className="detail-value">
                {formatPKR(portfolioData.marginsUsed)}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Opening Balance</div>
              <div className="detail-value">
                {formatPKR(portfolioData.openingBalance)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Card with beautiful chart indicator */}
      <div className="summary-card holdings-card">
        <div className="card-header">
          <h4 className="card-title">
            <i className="bi bi-graph-up"></i> Holdings ({portfolioData.holdingsCount})
          </h4>
          <div className={`performance-badge ${portfolioData.profitLoss >= 0 ? 'positive' : 'negative'}`}>
            {portfolioData.profitLoss >= 0 ? '+' : ''}{portfolioData.profitLossPercent}%
          </div>
        </div>
        
        <div className="card-body">
          <div className="holdings-highlight">
            <div className={`pnl-amount ${portfolioData.profitLoss >= 0 ? 'text-success' : 'text-danger'}`}>
              {formatPKR(portfolioData.profitLoss)}
            </div>
            <div className="pnl-label">Profit & Loss</div>
          </div>

          <div className="holdings-details">
            <div className="detail-item">
              <div className="detail-label">Current Value</div>
              <div className="detail-value">
                {formatPKR(portfolioData.currentValue)}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Total Investment</div>
              <div className="detail-value">
                {formatPKR(portfolioData.investment)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;