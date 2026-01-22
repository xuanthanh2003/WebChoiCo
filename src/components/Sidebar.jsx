import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import CaroIcon from "../images/caro.png";
import TicTacToeIcon from "../images/tictactoe.png";
import ChessIcon from "../images/chess.png";
import CovayIcon from "../images/covay.png";
import CoDam from "../images/codam.png";
import home from "../images/home.png";
import {
  HiOutlineHome,
  HiOutlineShoppingCart,
  HiOutlineDocumentText,
  HiOutlineUser,
  HiOutlineChatAlt2,
  HiOutlineClipboardList,
  HiOutlineLogout,
} from "react-icons/hi";
import UserImg from "../images/user-1.jpg";
import UserImg2 from "../images/user-2.jpg";
import "../App.css";

const Sidebar = ({ collapsed }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuHome = [
    { name: "Trang Chủ", icon: (<img src={home} alt="Trang Chủ" className="menu-icon-img"/>),
    path: "/" },
    { name: "Cờ TicTacToe", icon: <img src={TicTacToeIcon} alt="TicTacToe" className="menu-icon-img" />,
    path: "/tictactoe",},
    { name: "cờ Đam", icon: <img src={CoDam} alt="CoDam" className="menu-icon-img"/>,
    path: "/codam" },
  ];

  const menuApps = [
    {
    name: "Cờ Caro",
    icon: <img src={CaroIcon} alt="Caro" className="menu-icon-img" />,
    path: "/caro",
  },
    {
    name: "Cờ Vua",
    icon: <img src={ChessIcon} alt="Chess" className="menu-icon-img" />,
    path: "/chess",
  },
    { name: "XiangqiGame",
      icon: <img src={CovayIcon} alt="xiangqigame" className="menu-icon-img" />, 
      path: "/xiangqigame" },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <img src={UserImg2} alt="Logo" className="logo-img" />
        {!collapsed && <h1 className="logo-text">Modernize</h1>}
      </div>

      <nav className="menu">
        {menuHome.map((item, i) => (
          <NavLink key={i} to={item.path} className="menu-item">
            <span className="icon">{item.icon}</span>
            {!collapsed && <span className="label">{item.name}</span>}
          </NavLink>
        ))}
        {menuApps.map((item, i) => (
          <NavLink key={i} to={item.path} className="menu-item">
            <span className="icon">{item.icon}</span>
            {!collapsed && <span className="label">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="user-box">
        <img src={UserImg} alt="User" className="avatar" />
        {!collapsed && (
          <>
            <div className="user-info">
              <h4>Trần Xuân Thành</h4>
              <p>20210705P</p>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <HiOutlineLogout className="logout" />
            </button>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
