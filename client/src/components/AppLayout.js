import React, { useState } from 'react';
import { Layout, Menu, Tooltip, Grid, Avatar, Badge, Popover, List } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HeartOutlined, BellOutlined, UserOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const navLinks = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard', roles: ['user', 'admin', 'publisher'] },
  { key: 'jobs', label: 'Jobs', path: '/jobs', roles: ['user', 'admin', 'publisher'] },
  { key: 'profile', label: 'Profile', path: '/profile', roles: ['user', 'admin', 'publisher'] },
  { key: 'publisher', label: 'Publisher Dashboard', path: '/publisher', roles: ['publisher', 'admin'] },
  { key: 'admin', label: 'Admin', path: '/admin', roles: ['admin'] },
];

const mockNotifications = [
  { id: 1, title: 'Your application was received', description: 'You applied to Job 1.' },
  { id: 2, title: 'Job approved', description: 'Your posted job was approved.' },
  { id: 3, title: 'Payment verified', description: 'Your payment has been verified.' },
];

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const [notifOpen, setNotifOpen] = useState(false);
  const userRoles = user ? (Array.isArray(user.role) ? user.role : [user.role]) : [];

  // Filter links based on user role
  const filteredLinks = navLinks.filter(link =>
    link.roles.some(role => userRoles.includes(role))
  );

  const notificationContent = (
    <div style={{ width: 300, maxWidth: '80vw' }}>
      <List
        dataSource={mockNotifications}
        renderItem={item => (
          <List.Item style={{ cursor: 'pointer' }} onClick={() => setNotifOpen(false)}>
            <List.Item.Meta
              title={<span style={{ fontWeight: 500 }}>{item.title}</span>}
              description={item.description}
            />
          </List.Item>
        )}
        locale={{ emptyText: 'No notifications' }}
      />
    </div>
  );

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="md" collapsedWidth="0">
        <div style={{ color: '#fff', textAlign: 'center', margin: '16px 0', fontWeight: 'bold', fontSize: 20 }}>
          {!screens.xs && 'JobFinder'}
        </div>
        <div style={{ color: '#fff', textAlign: 'center', margin: '8px 0', fontWeight: 'bold', fontSize: 14 }}>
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
        <Header style={{ background: '#fff', padding: 0, position: 'relative', minHeight: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            {/* Company name on left for mobile, hidden on desktop (sidebar shows it) */}
            {screens.xs && (
              <div style={{ fontWeight: 'bold', fontSize: 20, marginLeft: 16 }}>JobFinder</div>
            )}
            {/* Centered company name for desktop (hidden on mobile) */}
            {!screens.xs && (
              <div style={{ flex: 1, textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>
                Part-time & Freelance Job Platform
              </div>
            )}
            {/* Top right icons */}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 24, marginRight: 32 }}>
              <Tooltip title="Wishlist">
                <HeartOutlined
                  style={{ fontSize: 24, color: '#eb2f96', cursor: 'pointer' }}
                  onClick={() => navigate('/wishlist')}
                  data-testid="wishlist-icon"
                />
              </Tooltip>
              <Popover
                content={notificationContent}
                title="Notifications"
                trigger="click"
                open={notifOpen}
                onOpenChange={setNotifOpen}
                placement="bottomRight"
              >
                <Badge count={mockNotifications.length} size="small">
                  <BellOutlined style={{ fontSize: 24, color: '#555', cursor: 'pointer' }} onClick={() => setNotifOpen(!notifOpen)} />
                </Badge>
              </Popover>
              <Tooltip title={user?.name || user?.email || 'Profile'}>
                <Avatar
                  style={{ backgroundColor: '#3b2ff6', cursor: 'pointer' }}
                  icon={<UserOutlined />}
                  onClick={() => navigate('/profile')}
                />
              </Tooltip>
            </div>
          </div>
        </Header>
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout; 