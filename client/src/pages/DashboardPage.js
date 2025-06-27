import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Spin, Alert } from 'antd';
import api from '../services/api';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get('/dashboard-stats')
      .then(res => setStats(res.data))
      .catch(() => setError('Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div>
      <Row gutter={24} justify="center">
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Total Jobs" value={stats?.totalJobs ?? 0} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Applications Pending" value={stats?.applicationsPending ?? 0} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Saved Jobs" value={stats?.savedJobs ?? 0} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage; 