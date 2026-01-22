import React, { useState } from "react";
import { Layout } from "antd";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";
import "../App.css";

const { Sider, Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="main-layout">
      {/* Sidebar */}
      <Sider trigger={null} collapsible collapsed={collapsed} width={245}>
        <Sidebar collapsed={collapsed} />
      </Sider>

      {/* Content */}
      <Layout className="site-layout">
        <Topbar collapsed={collapsed} setCollapsed={setCollapsed} />

        <Content className="layout-content">
          <Outlet />  
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
