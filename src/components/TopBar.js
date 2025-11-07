import React from 'react';
import Menu from "./Menu";

const TopBar = () => {
    return (
        <div className="topbar-container">
            <div className="indices-container">
                <div className="kse-index">
                    <p className="index">KSE-100</p>
                    <p className="index-points">42,124</p>
                    <p className="percent up">+1.2%</p>
                </div>
                <div className="kse-index">
                    <p className="index">KSE-30</p>
                    <p className="index-points">15,327</p>
                    <p className="percent down">-0.4%</p>
                </div>
            </div>
            <Menu/>
        </div>
    )
}

export default TopBar;