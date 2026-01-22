import React from "react";
import { Routes, Route } from "react-router-dom";
import ChessGame from './pages/ChessGame.jsx'; 
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import TicTocToeGame from "./pages/TicTocToeGame";
import CaroGame from "./pages/CaroGame.jsx";
import XiangqiGame from "./pages/XiangqiGame.jsx";
import CoDam from "./pages/CoDam.jsx";

import Login from "./pages/Login";

const App = () => {
  return (
    <Routes>
      {/* Login không dùng layout */}
      <Route path="/login" element={<Login />} />
      {/* MainLayout (cha) sẽ chứa Sidebar và Topbar cố định, còn Outlet sẽ render component con */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tictactoe" element={<TicTocToeGame />} />
        <Route path="/caro" element={<CaroGame />} />
        <Route path="/chess" element={<ChessGame />} />
        <Route path="/xiangqigame" element={<XiangqiGame />} />
        <Route path="/codam" element={<CoDam />} />
      </Route>
    </Routes>
  );
};

export default App;