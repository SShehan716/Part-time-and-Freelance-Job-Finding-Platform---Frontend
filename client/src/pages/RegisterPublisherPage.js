import React, { useState } from 'react';
import { Form, Input, Button, Alert, Card, Row, Col, Radio, Modal, Steps } from 'antd';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

const plans = [
  { key: 'free', name: 'Free', price: 0, features: ['1 job posting for 24 hours', 'Basic applicant tracking', 'Email support'] },
  { key: 'pro', name: 'Pro', price: 29, features: ['5 job postings for 7 days', 'Advanced applicant tracking', 'Priority email support', 'Featured in job listings'] },
  { key: 'proplus', name: 'Pro Plus', price: 49, features: ['10 job postings for 14 days', 'Advanced applicant tracking', 'Priority phone support', 'Featured in job listings', 'Applicant recommendations'] },
  { key: 'premium', name: 'Premium', price: 99, features: ['Unlimited job postings for 30 days', 'Advanced applicant tracking', '24/7 priority support', 'Featured in job listings', 'Applicant recommendations', 'Custom branding'] },
];

const RegisterPublisherPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [paying, setPaying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const { notify } = useNotification();

  const onFinish = async (values) => {
    setError(null);
    setLoading(true);
    try {
      await api.post('/register/publisher', values);
      notify('success', 'Publisher registration successful!', 'Please select a subscription plan to continue.');
      setStep(1);
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
    setLoading(false);
  };

  const handleSubscribe = () => {
    setModalOpen(true);
  };

  const handlePayment = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setModalOpen(false);
      notify('success', 'Payment successful!', 'Your subscription is now active. You can log in.');
      navigate('/login');
    }, 1500);
  };

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <Steps current={step} style={{ marginBottom: 32 }}>
        <Steps.Step title="Register" />
        <Steps.Step title="Subscription" />
      </Steps>
      {step === 0 && (
        <div style={{ maxWidth: 400, margin: '0 auto' }}>
          <h2>Register as Publisher</h2>
          <div style={{ marginBottom: 16 }}>
            Want to register as a <RouterLink to="/register/freelancer">Freelancer/Student</RouterLink>?
          </div>
          {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}
          <Form layout="vertical" onFinish={onFinish} autoComplete="off">
            <Form.Item label="Company Name" name="companyName" rules={[{ required: true, message: 'Please enter your company name' }]}> 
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
                Register as Publisher
              </Button>
            </Form.Item>
          </Form>
          <div style={{ marginTop: 16 }}>
            Already have an account? <RouterLink to="/login">Login</RouterLink>
          </div>
        </div>
      )}
      {step === 1 && (
        <div>
          <h2 style={{ textAlign: 'center', marginBottom: 32 }}>Choose a Subscription Plan</h2>
          <Radio.Group
            value={selectedPlan}
            onChange={e => setSelectedPlan(e.target.value)}
            style={{ width: '100%' }}
          >
            <Row gutter={[24, 24]} justify="center">
              {plans.map(plan => (
                <Col xs={24} md={6} key={plan.key}>
                  <Card
                    title={plan.name}
                    bordered={selectedPlan !== plan.key}
                    style={{ borderColor: selectedPlan === plan.key ? '#3b2ff6' : undefined }}
                    headStyle={{ color: selectedPlan === plan.key ? '#3b2ff6' : undefined }}
                    bodyStyle={{ minHeight: 180 }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 700, color: '#3b2ff6', marginBottom: 8 }}>
                      {plan.price === 0 ? '$0' : `$${plan.price}`}
                      <span style={{ fontSize: 16, color: '#888', fontWeight: 400 }}>/month</span>
                    </div>
                    <ul style={{ paddingLeft: 18, marginBottom: 16 }}>
                      {plan.features.map(f => <li key={f}>{f}</li>)}
                    </ul>
                    <Radio value={plan.key}>Select</Radio>
                  </Card>
                </Col>
              ))}
            </Row>
          </Radio.Group>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Button type="primary" size="large" onClick={handleSubscribe}>
              Continue to Payment
            </Button>
          </div>
          <Modal
            open={modalOpen}
            title="Dummy Payment"
            onCancel={() => setModalOpen(false)}
            footer={null}
            centered
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>
                {plans.find(p => p.key === selectedPlan)?.name} Plan
              </div>
              <div style={{ fontSize: 28, color: '#3b2ff6', fontWeight: 700 }}>
                {plans.find(p => p.key === selectedPlan)?.price === 0 ? '$0' : `$${plans.find(p => p.key === selectedPlan)?.price}`}
                <span style={{ fontSize: 16, color: '#888', fontWeight: 400 }}>/month</span>
              </div>
            </div>
            <Button type="primary" block loading={paying} onClick={handlePayment}>
              Pay & Complete Registration
            </Button>
          </Modal>
        </div>
      )}
    </div>
  );
};

export default RegisterPublisherPage; 