import React, { useState } from 'react';
import { Button, Row, Col, Card, Statistic, Tag, Steps } from 'antd';
import { Link, useNavigate } from 'react-router-dom';

const featuredJobs = [
  {
    id: 1,
    type: 'Part-time',
    location: 'Remote',
    title: 'Content Writer',
    company: 'TechSolutions',
    salary: '$15–20/hr',
  },
  {
    id: 2,
    type: 'Part-time',
    location: 'Colombo',
    title: 'Web Developer Intern',
    company: 'CreativeMinds',
    salary: '$18–25/hr',
  },
  {
    id: 3,
    type: 'Freelance',
    location: 'Hybrid',
    title: 'Marketing Assistant',
    company: 'GrowthHub',
    salary: '$12–18/hr',
  },
];

const plans = [
  { key: 'free', name: 'Free', price: 0, features: ['1 job posting for 24 hours', 'Basic applicant tracking', 'Email support'] },
  { key: 'pro', name: 'Pro', price: 29, features: ['5 job postings for 7 days', 'Advanced applicant tracking', 'Priority email support', 'Featured in job listings'] },
  { key: 'proplus', name: 'Pro Plus', price: 49, features: ['10 job postings for 14 days', 'Advanced applicant tracking', 'Priority phone support', 'Featured in job listings', 'Applicant recommendations'] },
  { key: 'premium', name: 'Premium', price: 99, features: ['Unlimited job postings for 30 days', 'Advanced applicant tracking', '24/7 priority support', 'Featured in job listings', 'Applicant recommendations', 'Custom branding'] },
];

const testimonials = [
  {
    name: 'Amal Perera',
    role: 'Computer Science Student, University of Colombo',
    text: 'UniWiz helped me find a part-time web development job that perfectly fits around my class schedule. I\'m gaining real-world experience while earning money to support my studies. The platform is incredibly easy to use!',
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    role: 'HR Manager, TechSolutions Lanka',
    text: 'As a growing tech company, we needed access to bright, motivated talent. UniWiz has been instrumental in helping us find qualified student workers who bring fresh perspectives to our projects. The subscription model gives us great flexibility.',
    rating: 4.5,
  },
];

const howItWorks = {
  student: {
    subtitle: 'Find the perfect part-time job in just a few steps',
    steps: [
      {
        number: 1,
        color: '#dbeafe',
        title: 'Create Your Profile',
        desc: 'Sign up and build your student profile with your skills, availability, and university details.',
      },
      {
        number: 2,
        color: '#dbeafe',
        title: 'Browse Opportunities',
        desc: 'Explore verified job listings that match your skills and schedule preferences.',
      },
      {
        number: 3,
        color: '#dbeafe',
        title: 'Apply & Connect',
        desc: 'Submit applications and communicate directly with potential employers.',
      },
    ],
  },
  employer: {
    subtitle: 'Connect with talented university students quickly and easily',
    steps: [
      {
        number: 1,
        color: '#bbf7d0',
        title: 'Create Company Profile',
        desc: 'Set up your company profile and choose a subscription plan that fits your hiring needs.',
      },
      {
        number: 2,
        color: '#bbf7d0',
        title: 'Post Job Opportunities',
        desc: 'Create detailed job listings specifying skills, hours, and compensation for university students.',
      },
      {
        number: 3,
        color: '#bbf7d0',
        title: 'Review & Hire',
        desc: 'Evaluate student applications, communicate with candidates, and find your perfect match.',
      },
    ],
  },
};

const HomePage = () => {
  const navigate = useNavigate();
  const [howMode, setHowMode] = useState('student');
  return (
    <div style={{ background: '#f8f9fb' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', padding: '0 32px', display: 'flex', alignItems: 'center', height: 64, position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ fontWeight: 700, fontSize: 28, color: '#3b2ff6', marginRight: 32, letterSpacing: 1 }}>UniWiz</div>
        <div style={{ flex: 1 }}>
          <Button type="link" style={{ fontWeight: 500, color: '#222' }} href="#">Home</Button>
          <Button type="link" style={{ fontWeight: 500, color: '#222' }} href="#jobs">Jobs</Button>
          <Button type="link" style={{ fontWeight: 500, color: '#222' }} href="#employers">For Employers</Button>
          <Button type="link" style={{ fontWeight: 500, color: '#222' }} href="#about">About Us</Button>
        </div>
        <Button style={{ marginRight: 12 }} onClick={() => navigate('/login')}>Log In</Button>
        <Button type="primary" onClick={() => navigate('/register/freelancer')}>Sign Up</Button>
      </div>

      {/* Hero Section */}
      <div style={{
        minHeight: 480,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        background: 'linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.0) 80%), url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80) center/cover no-repeat',
        padding: '0 0 0 8vw',
        boxSizing: 'border-box',
        position: 'relative',
      }}>
        <div style={{
          maxWidth: 520,
          width: '100%',
          padding: '64px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}>
          <div style={{ fontSize: 54, fontWeight: 800, color: '#222', lineHeight: 1.1, marginBottom: 16 }}>
            Earn While <span style={{ color: '#2563eb' }}>You Learn</span>
          </div>
          <div style={{ fontSize: 20, color: '#444', marginBottom: 36, fontWeight: 400 }}>
            Connecting Sri Lankan university students with verified part-time and freelance opportunities.
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <Button type="primary" size="large" style={{ minWidth: 160, fontWeight: 600, fontSize: 16 }} onClick={() => navigate('/register/freelancer')}>I'm a Student</Button>
            <Button size="large" style={{ minWidth: 160, fontWeight: 600, fontSize: 16, borderColor: '#2563eb', color: '#2563eb' }} onClick={() => navigate('/register/publisher')}>I'm Hiring</Button>
          </div>
        </div>
      </div>

      {/* Main Content Wrapper for Padding */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Stats Section */}
        <Row gutter={24} justify="center" style={{ margin: '48px 0 32px 0' }}>
          <Col xs={24} md={8}>
            <Card bordered={false} style={{ background: '#eef3fd', textAlign: 'center' }}>
              <div style={{ color: '#3b2ff6', fontWeight: 600 }}>Active Jobs</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#3b2ff6' }}>1,200+</div>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card bordered={false} style={{ background: '#e6faf6', textAlign: 'center' }}>
              <div style={{ color: '#1abc9c', fontWeight: 600 }}>Registered Students</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#1abc9c' }}>5,000+</div>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card bordered={false} style={{ background: '#fff6ed', textAlign: 'center' }}>
              <div style={{ color: '#ff9800', fontWeight: 600 }}>Successful Matches</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#ff9800' }}>3,500+</div>
            </Card>
          </Col>
        </Row>

        {/* Why Choose Section */}
        <div style={{ background: '#f8f9fb', padding: '48px 0 32px 0' }} id="about">
          <div style={{ textAlign: 'center', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Why Choose UniWiz?</div>
          <div style={{ textAlign: 'center', color: '#666', marginBottom: 32 }}>The perfect platform for students and employers to connect</div>
          <Row gutter={24} justify="center">
            <Col xs={24} md={8}>
              <Card bordered style={{ minHeight: 140 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}><Tag color="blue">Verified Opportunities</Tag></div>
                <div>Every job is verified by our team to ensure legitimacy and fair compensation for students.</div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card bordered style={{ minHeight: 140 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}><Tag color="green">Flexible Scheduling</Tag></div>
                <div>Find opportunities that fit around your class schedule and academic commitments.</div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card bordered style={{ minHeight: 140 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}><Tag color="orange">Student-Focused</Tag></div>
                <div>Built specifically for university students with features that support your academic journey.</div>
              </Card>
            </Col>
          </Row>
        </div>

        {/* How It Works Section */}
        <div style={{ background: '#fff', padding: '56px 0 40px 0' }}>
          <div style={{ maxWidth: 950, margin: '0 auto', background: '#fff', borderRadius: 18, boxShadow: '0 4px 24px 0 rgba(0,0,0,0.04)', padding: '40px 24px 32px 24px' }}>
            <div style={{ textAlign: 'center', fontSize: 36, fontWeight: 800, marginBottom: 8, letterSpacing: -1 }}>How It Works</div>
            <div style={{ textAlign: 'center', color: '#666', marginBottom: 32, fontSize: 18, fontWeight: 400 }}>
              {howItWorks[howMode].subtitle}
            </div>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <Button
                type={howMode === 'student' ? 'primary' : 'default'}
                style={{ marginRight: 8, minWidth: 140, fontWeight: 700, fontSize: 16, borderRadius: 8, boxShadow: howMode === 'student' ? '0 2px 8px #2563eb22' : undefined }}
                onClick={() => setHowMode('student')}
              >
                For Students
              </Button>
              <Button
                type={howMode === 'employer' ? 'primary' : 'default'}
                style={{ minWidth: 140, fontWeight: 700, fontSize: 16, borderRadius: 8, boxShadow: howMode === 'employer' ? '0 2px 8px #22c55e22' : undefined }}
                onClick={() => setHowMode('employer')}
              >
                For Employers
              </Button>
            </div>
            <Row gutter={32} justify="center">
              {howItWorks[howMode].steps.map((step) => (
                <Col xs={24} md={8} key={step.number} style={{ textAlign: 'center', marginBottom: 24 }}>
                  <div style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: step.color,
                    color: '#2563eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    fontWeight: 800,
                    margin: '0 auto 18px auto',
                    boxShadow: '0 2px 8px 0 rgba(37,99,235,0.07)',
                  }}>{step.number}</div>
                  <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 10, letterSpacing: -0.5 }}>{step.title}</div>
                  <div style={{ color: '#555', fontSize: 16, lineHeight: 1.6 }}>{step.desc}</div>
                </Col>
              ))}
            </Row>
          </div>
        </div>

        {/* Featured Opportunities */}
        <div style={{ background: '#f8f9fb', padding: '48px 0 32px 0' }} id="jobs">
          <div style={{ textAlign: 'center', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Featured Opportunities</div>
          <div style={{ textAlign: 'center', color: '#666', marginBottom: 32 }}>Discover the latest part-time and freelance jobs for students</div>
          <Row gutter={24} justify="center">
            {featuredJobs.map(job => (
              <Col xs={24} md={8} key={job.id} style={{ marginBottom: 24 }}>
                <Card bordered style={{ minHeight: 220 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Tag color="blue">{job.type}</Tag>
                    <span style={{ color: '#888' }}>{job.location}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{job.title}</div>
                  <div style={{ color: '#666', marginBottom: 8 }}>{job.company}</div>
                  <div style={{ fontWeight: 600, color: '#3b2ff6', marginBottom: 16 }}>{job.salary}</div>
                  <Button type="primary" block onClick={() => navigate('/jobs/' + job.id)}>View Details</Button>
                </Card>
              </Col>
            ))}
          </Row>
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Button type="default" size="large" onClick={() => navigate('/jobs')}>View All Jobs &rarr;</Button>
          </div>
        </div>

        {/* Subscription Plans */}
        <div style={{ background: '#fff', padding: '56px 0 40px 0' }} id="employers">
          <div style={{ maxWidth: 1200, margin: '0 auto', background: '#fff', borderRadius: 18, boxShadow: '0 4px 24px 0 rgba(0,0,0,0.04)', padding: '40px 24px 32px 24px' }}>
            <div style={{ textAlign: 'center', fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: -1 }}>Subscription Plans for Employers</div>
            <div style={{ textAlign: 'center', color: '#666', marginBottom: 32, fontSize: 18, fontWeight: 400 }}>Choose the right plan to connect with talented university students</div>
            <Row gutter={32} justify="center">
              {plans.map(plan => (
                <Col xs={24} md={6} key={plan.key} style={{ marginBottom: 24 }}>
                  <Card
                    title={<span style={{ fontWeight: 700, fontSize: 18 }}>{plan.name}</span>}
                    bordered
                    style={{
                      borderColor: plan.key === 'proplus' ? '#3b2ff6' : '#e5e7eb',
                      borderWidth: 2,
                      borderRadius: 14,
                      boxShadow: '0 2px 12px 0 rgba(37,99,235,0.04)',
                      transition: 'box-shadow 0.2s',
                      minHeight: 370,
                      cursor: 'pointer',
                      ...(plan.key === 'proplus' ? { boxShadow: '0 4px 24px 0 #3b2ff622' } : {}),
                    }}
                    headStyle={{ color: plan.key === 'proplus' ? '#3b2ff6' : '#222', border: 'none', background: 'transparent', fontWeight: 700 }}
                    bodyStyle={{ minHeight: 180, padding: 24 }}
                    hoverable
                  >
                    <div style={{ fontSize: 32, fontWeight: 800, color: '#3b2ff6', marginBottom: 8 }}>
                      {plan.price === 0 ? '$0' : `$${plan.price}`}
                      <span style={{ fontSize: 16, color: '#888', fontWeight: 400 }}>/month</span>
                    </div>
                    <ul style={{ paddingLeft: 18, marginBottom: 24, fontSize: 16, color: '#222', lineHeight: 1.7 }}>
                      {plan.features.map(f => <li key={f}>{f}</li>)}
                    </ul>
                    <Button
                      type={plan.key === 'proplus' ? 'primary' : 'default'}
                      block
                      size="large"
                      style={{
                        fontWeight: 700,
                        fontSize: 16,
                        borderRadius: 8,
                        background: plan.key === 'proplus' ? '#3b2ff6' : '#fff',
                        color: plan.key === 'proplus' ? '#fff' : '#3b2ff6',
                        borderColor: '#3b2ff6',
                        boxShadow: plan.key === 'proplus' ? '0 2px 8px #3b2ff622' : undefined,
                        marginTop: 8,
                        transition: 'all 0.2s',
                      }}
                      onMouseOver={e => {
                        e.currentTarget.style.background = '#3b2ff6';
                        e.currentTarget.style.color = '#fff';
                      }}
                      onMouseOut={e => {
                        if (plan.key !== 'proplus') {
                          e.currentTarget.style.background = '#fff';
                          e.currentTarget.style.color = '#3b2ff6';
                        }
                      }}
                      onClick={() => navigate('/register/publisher')}
                    >
                      {plan.price === 0 ? 'Get Started' : 'Subscribe Now'}
                    </Button>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </div>

        {/* Testimonials */}
        <div style={{ background: '#fff', padding: '48px 0 32px 0' }}>
          <div style={{ textAlign: 'center', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>What Our Users Say</div>
          <div style={{ textAlign: 'center', color: '#666', marginBottom: 32 }}>Success stories from students and employers</div>
          <Row gutter={24} justify="center">
            {testimonials.map((t, i) => (
              <Col xs={24} md={10} key={i} style={{ marginBottom: 24 }}>
                <Card bordered style={{ minHeight: 140 }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{t.name}</div>
                  <div style={{ color: '#888', marginBottom: 8 }}>{t.role}</div>
                  <div style={{ fontStyle: 'italic', marginBottom: 8 }}>{t.text}</div>
                  <div style={{ color: '#ffb400', fontSize: 18 }}>{'★'.repeat(Math.floor(t.rating))}{t.rating % 1 ? '½' : ''}</div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ background: '#3b2ff6', color: '#fff', padding: '48px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Ready to get started?<br />Join UniWiz today.</div>
        <div style={{ marginTop: 24 }}>
          <Button type="primary" size="large" style={{ marginRight: 16, background: '#fff', color: '#3b2ff6', border: 'none' }} onClick={() => navigate('/register/freelancer')}>Sign up as Student</Button>
          <Button type="default" size="large" style={{ background: '#fff', color: '#3b2ff6', border: 'none' }} onClick={() => navigate('/register/publisher')}>Sign up as Employer</Button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#23272f', color: '#fff', padding: '40px 0 16px 0', marginTop: 0 }}>
        <Row gutter={24} justify="center" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Col xs={24} md={6} style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>PLATFORM</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>How it Works</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Browse Jobs</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>For Students</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>For Employers</div>
          </Col>
          <Col xs={24} md={6} style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>SUPPORT</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Help Center</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>FAQs</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Contact Us</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Privacy Policy</div>
          </Col>
          <Col xs={24} md={6} style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>COMPANY</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>About Us</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Blog</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Partnerships</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Careers</div>
          </Col>
          <Col xs={24} md={6} style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>CONNECT</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Facebook</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Twitter</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>Instagram</div>
            <div style={{ color: '#bbb', marginBottom: 6 }}>LinkedIn</div>
          </Col>
        </Row>
        <div style={{ textAlign: 'center', color: '#bbb', marginTop: 32, fontSize: 14 }}>
          © 2025 UniWiz. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default HomePage; 