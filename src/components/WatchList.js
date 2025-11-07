import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import Tooltip from "@mui/material/Tooltip";
import Grow from "@mui/material/Grow";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  // MoreHoriz,
} from "@mui/icons-material";
import { DoughnutChart } from "./DoughnutChart";
// import useMediaQuery from "@mui/material/useMediaQuery";

const psxWatchlist = [
  { name: "OGDC", price: 86.25, percent: "+1.25", isDown: false, sector: "Energy" },
  { name: "LUCK", price: 654.5, percent: "-0.75", isDown: true, sector: "Cement" },
  { name: "PSO", price: 178.9, percent: "+2.10", isDown: false, sector: "Energy" },
  { name: "UBL", price: 132.45, percent: "-1.20", isDown: true, sector: "Banking" },
  { name: "ENGRO", price: 321.75, percent: "+0.85", isDown: false, sector: "Fertilizer" },
  { name: "HBL", price: 156.3, percent: "+1.50", isDown: false, sector: "Banking" },
];

const WatchList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  // const isMobile = useMediaQuery("(max-width:768px)");
  // const isTablet = useMediaQuery("(max-width:1024px)");

  const filteredStocks = psxWatchlist.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const chartData = {
    labels: filteredStocks.map(stock => stock.name),
    datasets: [{
      label: "Price (PKR)",
      data: filteredStocks.map(stock => stock.price),
      backgroundColor: [
        "#004272", "#01411c", "#e9a92b", 
        "#00c853", "#7b1fa2", "#d32f2f"
      ],
      borderColor: "#fff",
      borderWidth: 2,
      hoverOffset: 10
    }]
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <div className="search-input">
          <input
            type="text"
            placeholder="Search PSX stocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        <div className="count-badge">
          {filteredStocks.length}/{psxWatchlist.length}
        </div>
      </div>

      <div className="watchlist-content">
        <ul className="stock-list">
          {filteredStocks.map((stock, index) => (
            <WatchListItem key={index} stock={stock} />
          ))}
        </ul>
        
        <div className="chart-container">
          <DoughnutChart data={chartData} />
          <div className="chart-legend">
            {filteredStocks.map((stock, index) => (
              <div key={index} className="legend-item">
                <span className="color-box" style={{backgroundColor: chartData.datasets[0].backgroundColor[index]}}></span>
                {stock.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const WatchListItem = ({ stock }) => {
  const [showActions, setShowActions] = useState(false);
  const generalContext = useContext(GeneralContext);

  return (
    <li 
      className="stock-item"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="stock-info">
        <div className="stock-header">
          <span className={`stock-name ${stock.isDown ? 'down' : 'up'}`}>
            {stock.name}
          </span>
          <span className="stock-sector">{stock.sector}</span>
        </div>
        
        <div className="stock-values">
          <span className={`price ${stock.isDown ? 'down' : 'up'}`}>
            ₨{stock.price.toFixed(2)}
          </span>
          <div className="change-indicator">
            {stock.isDown ? (
              <KeyboardArrowDown className="down" />
            ) : (
              <KeyboardArrowUp className="up" />
            )}
            <span className={`percent ${stock.isDown ? 'down' : 'up'}`}>
              {stock.percent}%
            </span>
          </div>
        </div>
      </div>

      {showActions && (
        <div className="stock-actions">
          <Tooltip title="Buy" arrow TransitionComponent={Grow}>
            <button 
              className="action-btn buy"
              onClick={() => generalContext.openBuyWindow(stock.name)}
            >
              Buy
            </button>
          </Tooltip>
          <Tooltip title="Sell" arrow TransitionComponent={Grow}>
            <button className="action-btn sell">Sell</button>
          </Tooltip>
          <Tooltip title="Analytics" arrow TransitionComponent={Grow}>
            <button className="action-btn">
              <BarChartOutlined />
            </button>
          </Tooltip>
        </div>
      )}
    </li>
  );
};

export default WatchList;