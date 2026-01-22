import React, { useState, useEffect } from "react";
import { Moon, Bell, Menu, Settings } from "lucide-react";
import UserImg from "../images/user-1.jpg";
import "../App.css";

const Topbar = ({ collapsed, setCollapsed }) => {
  const [activeIcon, setActiveIcon] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Thay đổi class cho body khi bật/tắt dark mode
  // useEffect(() => {
  //   if (darkMode) {
  //     document.body.classList.add("dark-mode");
  //   } else {
  //     document.body.classList.remove("dark-mode");
  //   }
  // }, [darkMode]);

  // Hàm toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    setActiveIcon(activeIcon === "moon" ? null : "moon");
  };

  return (
    <header className="topbar">
      {/* Nút thu gọn sidebar */}
      <button
        class="btn btn-info"
        onClick={() => setCollapsed(!collapsed)}
      >
        <Menu size={24} />
      </button>

      {/* Ô tìm kiếm */}
      <div className="search-box">
        <input type="text" placeholder="Tìm kiếm..." />
      </div>

      {/* Các nút bên phải */}
      <div className="topbar-right">
        <button
          className={`icon-btn ${activeIcon === "bell" ? "active" : ""}`}
          onClick={() => setActiveIcon("bell")}
        >
          <Bell size={22} />
        </button>

        <button
          className={`icon-btn ${activeIcon === "moon" ? "active" : ""}`}
          onClick={toggleDarkMode}
        >
          <Moon size={22} />
        </button>

        <button
          className={`icon-btn ${activeIcon === "settings" ? "active" : ""}`}
          onClick={() => setActiveIcon("settings")}
        >
          <Settings size={22} />
        </button>

        <button className="user-btn">
          <img src={UserImg} alt="User" />
          <span className="username">Trần Xuân Thành</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
