import React, { useEffect, useState } from 'react';
import { Pagination, Spin, Alert, notification } from 'antd';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { useNavigate } from 'react-router-dom';

const PAGE_SIZE = 5;

const JobListPage = () => {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchJobs = async (pageNum = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/jobs', { params: { page: pageNum, pageSize: PAGE_SIZE } });
      setJobs(res.data.jobs);
      setTotal(res.data.total);
    } catch (err) {
      // TEMP: Mock data if API fails and mocks are enabled
      if (process.env.REACT_APP_USE_MOCKS === 'true') {
        const mockJobs = Array.from({ length: PAGE_SIZE }, (_, i) => ({
          id: (pageNum - 1) * PAGE_SIZE + i + 1,
          title: `Job Title ${(pageNum - 1) * PAGE_SIZE + i + 1}`,
          publisher: 'Mock Publisher',
          tags: ['Remote', 'Part-time'],
          budget: 100 + i * 10,
        }));
        setJobs(mockJobs);
        setTotal(20);
      } else {
        setError('Failed to load jobs');
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs(page);
    // eslint-disable-next-line
  }, [page]);

  const handleApply = (job) => {
    notification.success({
      message: 'Application Sent',
      description: `You have applied to "${job.title}" successfully!`,
      placement: 'topRight',
    });
  };

  const handleSave = (job) => {
    notification.info({
      message: 'Job Saved',
      description: `"${job.title}" has been added to your saved jobs.`,
      placement: 'topRight',
    });
  };

  const handleCardClick = (job) => {
    navigate(`/jobs/${job.id}`);
  };

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div>
      {jobs.map(job => (
        <div key={job.id} style={{ cursor: 'pointer' }} onClick={() => handleCardClick(job)}>
          <JobCard job={job} onApply={handleApply} onSave={handleSave} />
        </div>
      ))}
      <Pagination
        current={page}
        pageSize={PAGE_SIZE}
        total={total}
        onChange={setPage}
        style={{ marginTop: 24, textAlign: 'center' }}
      />
    </div>
  );
};

export default JobListPage; 