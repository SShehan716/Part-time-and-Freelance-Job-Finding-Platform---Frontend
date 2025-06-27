import React from 'react';
import { Card, Tag, Button, Space } from 'antd';

const JobCard = ({ job, onApply, onSave }) => {
  return (
    <Card
      title={job.title}
      extra={<span style={{ fontWeight: 500 }}>{job.publisher}</span>}
      style={{ marginBottom: 16 }}
    >
      <div style={{ marginBottom: 8 }}>
        {job.tags && job.tags.map(tag => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div style={{ marginBottom: 16, fontWeight: 500 }}>
        Budget: ${job.budget}
      </div>
      <Space>
        <Button type="primary" onClick={() => onApply && onApply(job)}>
          Apply
        </Button>
        <Button onClick={() => onSave && onSave(job)}>
          Save
        </Button>
      </Space>
    </Card>
  );
};

export default JobCard; 