import React, { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { notify } = useNotification();

  const onFinish = async (values) => {
    setError(null);
    setLoading(true);
    try {
      await api.post('/register', values);
      notify('success', 'Registration successful!', 'You can now log in.');
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Register</h2>
      <div style={{ marginBottom: 16 }}>
        Want to register as a <RouterLink to="/register/publisher">Publisher</RouterLink> or <RouterLink to="/register/freelancer">Freelancer/Student</RouterLink>?
      </div>
      {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}
      <Form layout="vertical" onFinish={onFinish} autoComplete="off">
        <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Please enter your email' }, { type: 'email', message: 'Invalid email' }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter your password' }]}> 
          <Input.Password />
        </Form.Item>
        <Form.Item label="Confirm Password" name="confirm" dependencies={["password"]} rules={[
          { required: true, message: 'Please confirm your password' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Passwords do not match!'));
            },
          }),
        ]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Register
          </Button>
        </Form.Item>
      </Form>
      <div style={{ marginTop: 16 }}>
        Already have an account? <RouterLink to="/login">Login</RouterLink>
      </div>
    </div>
  );
};

export default RegisterPage; 