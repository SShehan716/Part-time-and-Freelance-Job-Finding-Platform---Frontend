import React, { useEffect, useState } from 'react';
import { Tabs, Table, Button, notification, Spin, Alert, Popconfirm } from 'antd';
import api from '../services/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [payments, setPayments] = useState([]); // Placeholder for future
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      api.get('/admin/users'),
      api.get('/admin/jobs'),
      // api.get('/admin/payments'), // Uncomment if payments endpoint is available
    ])
      .then(([usersRes, jobsRes]) => {
        setUsers(usersRes.data.users || []);
        setJobs(jobsRes.data.jobs || []);
        // setPayments(paymentsRes.data.payments || []);
      })
      .catch(() => setError('Failed to load admin data'))
      .finally(() => setLoading(false));
  }, []);

  const handleApproveJob = async (jobId, approve) => {
    setActionLoading(jobId + (approve ? '-approve' : '-reject'));
    try {
      await api.post('/admin/approve-job', { jobId, approve });
      setJobs(jobs => jobs.map(j => j.id === jobId ? { ...j, status: approve ? 'approved' : 'rejected' } : j));
      notification.success({ message: `Job ${approve ? 'approved' : 'rejected'} successfully!` });
    } catch {
      notification.error({ message: 'Failed to update job status' });
    }
    setActionLoading(null);
  };

  const handleVerifyPayment = async (paymentId) => {
    setActionLoading('payment-' + paymentId);
    try {
      await api.post('/admin/verify-payment', { paymentId });
      notification.success({ message: 'Payment verified successfully!' });
      // Optionally update payment status in state
    } catch {
      notification.error({ message: 'Failed to verify payment' });
    }
    setActionLoading(null);
  };

  const userColumns = [
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Role', dataIndex: 'role', key: 'role', render: r => Array.isArray(r) ? r.join(', ') : r },
    { title: 'Name', dataIndex: 'name', key: 'name' },
  ];

  const jobColumns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Publisher', dataIndex: 'publisher', key: 'publisher' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, job) => (
        <>
          <Popconfirm
            title="Approve this job?"
            onConfirm={() => handleApproveJob(job.id, true)}
            okButtonProps={{ loading: actionLoading === job.id + '-approve' }}
          >
            <Button type="link" disabled={job.status === 'approved'}>
              Approve
            </Button>
          </Popconfirm>
          <Popconfirm
            title="Reject this job?"
            onConfirm={() => handleApproveJob(job.id, false)}
            okButtonProps={{ loading: actionLoading === job.id + '-reject' }}
          >
            <Button type="link" danger disabled={job.status === 'rejected'}>
              Reject
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const paymentColumns = [
    { title: 'Payment ID', dataIndex: 'id', key: 'id' },
    { title: 'User', dataIndex: 'user', key: 'user' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, payment) => (
        <Button
          type="link"
          onClick={() => handleVerifyPayment(payment.id)}
          loading={actionLoading === 'payment-' + payment.id}
          disabled={payment.status === 'verified'}
        >
          Verify
        </Button>
      ),
    },
  ];

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <Tabs defaultActiveKey="users">
      <Tabs.TabPane tab="Users" key="users">
        <Table columns={userColumns} dataSource={users} rowKey="email" pagination={false} scroll={{ x: 'max-content' }} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Jobs" key="jobs">
        <Table columns={jobColumns} dataSource={jobs} rowKey="id" pagination={false} scroll={{ x: 'max-content' }} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Payments" key="payments">
        <Table columns={paymentColumns} dataSource={payments} rowKey="id" pagination={false} scroll={{ x: 'max-content' }} />
      </Tabs.TabPane>
    </Tabs>
  );
};

export default AdminDashboard; 