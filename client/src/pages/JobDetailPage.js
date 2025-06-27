import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Tag, Button, Modal, Form, Input, notification, Spin, Alert } from 'antd';
import api from '../services/api';

const JobDetailPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/jobs/${id}`)
      .then(res => setJob(res.data))
      .catch(() => setError('Failed to load job details'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleProposal = async (values) => {
    setSubmitting(true);
    try {
      await api.post(`/jobs/${id}/apply`, values);
      setModalOpen(false);
      notification.success({ message: 'Proposal submitted successfully!' });
    } catch (err) {
      notification.error({ message: 'Failed to submit proposal' });
    }
    setSubmitting(false);
  };

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;
  if (!job) return null;

  return (
    <div>
      <Card
        title={job.title}
        extra={<span style={{ fontWeight: 500 }}>{job.publisher}</span>}
        style={{ marginBottom: 24 }}
      >
        <div style={{ marginBottom: 8 }}>
          {job.tags && job.tags.map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div style={{ marginBottom: 8 }}><b>Budget:</b> ${job.budget}</div>
        <div style={{ marginBottom: 8 }}><b>Description:</b> {job.description}</div>
        <div style={{ marginBottom: 8 }}><b>Category:</b> {job.category}</div>
        <div style={{ marginBottom: 8 }}><b>Skills:</b> {job.skills && job.skills.join(', ')}</div>
        <Button type="primary" onClick={() => setModalOpen(true)}>
          Apply / Send Proposal
        </Button>
      </Card>
      <Modal
        title="Submit Proposal"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form layout="vertical" onFinish={handleProposal}>
          <Form.Item
            label="Cover Letter"
            name="coverLetter"
            rules={[{ required: true, message: 'Please enter your cover letter' }]}
          >
            <Input.TextArea rows={4} placeholder="Write your proposal..." />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={submitting} block>
              Submit Proposal
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default JobDetailPage; 