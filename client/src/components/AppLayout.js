import React from 'react';
import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const { Header, Sider, Content } = Layout;

const navLinks = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard', roles: ['user', 'admin', 'publisher'] },
  { key: 'jobs', label: 'Jobs', path: '/jobs', roles: ['user', 'admin', 'publisher'] },
  { key: 'profile', label: 'Profile', path: '/profile', roles: ['user', 'admin', 'publisher'] },
  { key: 'publisher', label: 'Publisher', path: '/publisher', roles: ['publisher', 'admin'] },
  { key: 'admin', label: 'Admin', path: '/admin', roles: ['admin'] },
];

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const userRoles = user ? (Array.isArray(user.role) ? user.role : [user.role]) : [];

  // Filter links based on user role
  const filteredLinks = navLinks.filter(link =>
    link.roles.some(role => userRoles.includes(role))
  );

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ color: '#fff', textAlign: 'center', margin: '16px 0', fontWeight: 'bold' }}>
          {user ? user.email : 'App'}
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]}>
          {filteredLinks.map(link => (
            <Menu.Item key={link.path}>
              <Link to={link.path}>{link.label}</Link>
            </Menu.Item>
          ))}
          <Menu.Item key="logout" onClick={logout} style={{ color: 'red' }}>
            Logout
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: 0, textAlign: 'center', fontWeight: 'bold' }}>
          Part-time & Freelance Job Platform
        </Header>
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout; 