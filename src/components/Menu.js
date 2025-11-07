import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Menu = () => {
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Determine active menu based on current route
  const getActiveMenu = (path) => {
    return location.pathname === path ? "menu selected" : "menu";
  };

  // Pakistan market menu items
  const menuItems = [
    { path: "/", name: "Dashboard" },
    { path: "/orders", name: "Orders" },
    { path: "/holdings", name: "Holdings" },
    { path: "/positions", name: "Positions" },
    { path: "/funds", name: "Funds" },
    { path: "/apps", name: "Market Tools" } // Renamed for PSX context
  ];

  return (
    <div className="menu-container">
      {/* PSX-styled logo */}
      <img 
        src="/logo.png" 
        alt="PSX Trader" 
        style={{ width: "50px", height: "auto" }}
      />
      
      <div className="menus">
        <ul className="mb-0 ps-0">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                style={{ textDecoration: "none" }}
              >
                <p className={getActiveMenu(item.path)}>
                  {item.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        
        <hr className="my-2" />
        
        <div 
          className="profile" 
          onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
        >
          <div className="avatar bg-primary text-white">SM</div>
          <p className="username">Subhan Meer</p>
          
          {/* Profile Dropdown (Pakistan timezone) */}
          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item">Account Settings</div>
              <div className="dropdown-item">PKT: {new Date().toLocaleTimeString('en-PK')}</div>
              <div className="dropdown-item">Logout</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;