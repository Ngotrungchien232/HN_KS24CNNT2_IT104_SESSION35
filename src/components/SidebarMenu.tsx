import React from "react";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  PropertySafetyOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { toggleMenu } from "../slices/menuSlice";

const { Sider } = Layout;

function SidebarMenu() {
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector((state) => state.menu.collapsed);

  return (
    <Sider collapsible collapsed={collapsed} trigger={null} width={200} style={{ minHeight: "100vh" }}>
      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={["1"]}
        style={{ height: "100%", borderRight: 0 }}
      >
        <Menu.Item key="1" icon={<DashboardOutlined />}>
          {!collapsed && "Bảng điều khiển"}
        </Menu.Item>
        <Menu.Item key="2" icon={<UserOutlined />}>
          {!collapsed && "Tài khoản"}
        </Menu.Item>
        <Menu.Item key="3" icon={<PropertySafetyOutlined />}>
          {!collapsed && "Tài sản"}
        </Menu.Item>
        <Menu.Item key="4" icon={<BarChartOutlined />}>
          {!collapsed && "Thống kê"}
        </Menu.Item>
        <Menu.Item key="5" icon={<FileTextOutlined />}>
          {!collapsed && "Tài liệu"}
        </Menu.Item>
        <Menu.Item
          key="6"
          icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
          onClick={() => dispatch(toggleMenu())}
        >
          {!collapsed && "Thu gọn"}
        </Menu.Item>
      </Menu>
    </Sider>
  );
}

export default SidebarMenu;
