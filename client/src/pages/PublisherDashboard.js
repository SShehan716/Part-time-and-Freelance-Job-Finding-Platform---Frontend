import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, notification, Spin, Alert } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const PublisherDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/publisher/jobs');
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError('Failed to load jobs');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleEdit = (job) => {
    navigate(`/publisher/jobs/${job.id}/edit`);
  };

  const handleDelete = async (job) => {
    setDeleting(job.id);
    try {
      await api.delete(`/publisher/jobs/${job.id}`);
      setJobs(jobs.filter(j => j.id !== job.id));
      notification.success({ message: 'Job deleted successfully!' });
    } catch (err) {
      notification.error({ message: 'Failed to delete job' });
    }
    setDeleting(null);
  };

  const columns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Budget', dataIndex: 'budget', key: 'budget', render: v => `$${v}` },
    { title: 'Duration', dataIndex: 'duration', key: 'duration' },
    { title: 'Skills', dataIndex: 'skills', key: 'skills', render: skills => skills && skills.join(', ') },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, job) => (
        <>
          <Button type="link" onClick={() => handleEdit(job)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete this job?"
            onConfirm={() => handleDelete(job)}
            okButtonProps={{ loading: deleting === job.id }}
          >
            <Button type="link" danger loading={deleting === job.id}>
              Delete
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => navigate('/publisher/jobs/new')}>
        Create New Job
      </Button>
      <Table
        columns={columns}
        dataSource={jobs}
        rowKey="id"
        pagination={false}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default PublisherDashboard; 