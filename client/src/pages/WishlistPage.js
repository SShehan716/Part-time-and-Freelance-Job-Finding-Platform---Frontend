import React, { useEffect, useState } from 'react';
import { Spin, Alert, notification, Empty, Button } from 'antd';
import api from '../services/api';
import JobCard from '../components/JobCard';

const WishlistPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [removing, setRemoving] = useState(null);

  const fetchWishlist = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/users/me/wishlist');
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError('Failed to load wishlist');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (job) => {
    setRemoving(job.id);
    try {
      await api.delete(`/users/me/wishlist/${job.id}`);
      setJobs(jobs.filter(j => j.id !== job.id));
      notification.success({
        message: 'Removed from Wishlist',
        description: `"${job.title}" has been removed from your wishlist.`,
        placement: 'topRight',
      });
    } catch (err) {
      notification.error({
        message: 'Failed to Remove',
        description: `Could not remove "${job.title}" from wishlist.`,
        placement: 'topRight',
      });
    }
    setRemoving(null);
  };

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div>
      {jobs.length === 0 ? (
        <Empty description="No saved jobs in your wishlist." style={{ margin: '80px 0' }} />
      ) : (
        jobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onApply={null}
            onSave={null}
          >
            <Button
              danger
              loading={removing === job.id}
              onClick={() => handleRemove(job)}
              style={{ marginTop: 8 }}
            >
              Remove
            </Button>
          </JobCard>
        ))
      )}
    </div>
  );
};

export default WishlistPage; 