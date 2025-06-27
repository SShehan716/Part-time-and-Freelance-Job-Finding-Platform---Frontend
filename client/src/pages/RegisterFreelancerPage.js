import React, { useState } from 'react';
import { Form, Input, Button, Alert, Tag } from 'antd';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

const RegisterFreelancerPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [skills, setSkills] = useState([]);
  const [inputSkill, setInputSkill] = useState('');
  const navigate = useNavigate();
  const { notify } = useNotification();

  const onFinish = async (values) => {
    setError(null);
    setLoading(true);
    try {
      await api.post('/register/freelancer', { ...values, skills });
      notify('success', 'Freelancer/Student registration successful!', 'You can now log in.');
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
    setLoading(false);
  };

  const handleSkillInputConfirm = () => {
    if (inputSkill && !skills.includes(inputSkill)) {
      setSkills([...skills, inputSkill]);
    }
    setInputSkill('');
  };

  const handleRemoveSkill = (removedSkill) => {
    setSkills(skills.filter(skill => skill !== removedSkill));
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Register as Freelancer/Student</h2>
      <div style={{ marginBottom: 16 }}>
        Want to register as a <RouterLink to="/register">User</RouterLink> or <RouterLink to="/register/publisher">Publisher</RouterLink>?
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
        <Form.Item label="Skills">
          <div>
            {skills.map(skill => (
              <Tag
                key={skill}
                closable
                onClose={() => handleRemoveSkill(skill)}
                style={{ marginBottom: 8 }}
              >
                {skill}
              </Tag>
            ))}
            <Input
              style={{ width: 120, marginRight: 8, marginBottom: 8 }}
              value={inputSkill}
              onChange={e => setInputSkill(e.target.value)}
              onPressEnter={handleSkillInputConfirm}
              placeholder="Add skill"
            />
            <Button onClick={handleSkillInputConfirm} style={{ marginBottom: 8 }}>
              Add
            </Button>
          </div>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Register as Freelancer/Student
          </Button>
        </Form.Item>
      </Form>
      <div style={{ marginTop: 16 }}>
        Already have an account? <RouterLink to="/login">Login</RouterLink>
      </div>
    </div>
  );
};

export default RegisterFreelancerPage; 