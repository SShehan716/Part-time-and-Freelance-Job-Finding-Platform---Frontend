import React, { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onFinish = async (values) => {
    setError(null);
    const result = await login(values);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        flexDirection: 'row',
      }}
    >
      {/* Left Section */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(135deg, #3b2ff6 0%, #5b5be6 100%)',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px 24px',
          minWidth: 0,
        }}
        className="login-left"
      >
        {/* Logo or Icon */}
        <div style={{ fontSize: 64, marginBottom: 32 }}>
          <span role="img" aria-label="logo">✱</span>
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 8, lineHeight: 1.1, textAlign: 'center' }}>
          Welcome to JobFinder! <span role="img" aria-label="wave">👋</span>
        </div>
        <div style={{ fontSize: 18, margin: '24px 0 0 0', maxWidth: 400, textAlign: 'center' }}>
          Find your next part-time or freelance opportunity. Discover jobs, connect with employers, and manage your career—all in one place.
        </div>
        <div style={{ position: 'absolute', bottom: 24, left: 48, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
          © 2025 JobFinder. All rights reserved.
        </div>
      </div>
      {/* Right Section */}
      <div
        style={{
          flex: 1,
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px 24px',
          minWidth: 0,
        }}
        className="login-right"
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>JobFinder</div>
          <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>Welcome Back!</div>
          <div style={{ marginBottom: 24, color: '#888', fontSize: 15 }}>
            Don't have an account?{' '}
            <RouterLink to="/register">Create a new account now</RouterLink>,<br />it's FREE! Takes less than a minute.
          </div>
          {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}
          <Form name="login" layout="vertical" onFinish={onFinish} autoComplete="off">
            <Form.Item
              label={<span style={{ fontWeight: 500 }}>Email</span>}
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }, { type: 'email', message: 'Invalid email!' }]}
            >
              <Input autoFocus size="large" />
            </Form.Item>
            <Form.Item
              label={<span style={{ fontWeight: 500 }}>Password</span>}
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password size="large" />
            </Form.Item>
            <Form.Item style={{ marginBottom: 8 }}>
              <Button type="primary" htmlType="submit" block size="large" loading={loading} style={{ background: '#111', border: 'none' }}>
                Login Now
              </Button>
            </Form.Item>
          </Form>
          <Button block size="large" style={{ marginBottom: 16, background: '#fff', border: '1px solid #ddd', color: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" alt="Google" style={{ width: 20, marginRight: 8 }} />
            Login with Google
          </Button>
          <div style={{ color: '#888', fontSize: 15, textAlign: 'center', marginTop: 16 }}>
            Forget password{' '}
            <RouterLink to="/forgot-password">Click here</RouterLink>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .login-left, .login-right {
            flex: none !important;
            width: 100% !important;
            min-width: 0 !important;
            padding: 32px 8px !important;
          }
          .login-left {
            display: none !important;
          }
          .login-right {
            min-height: 100vh !important;
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage; 