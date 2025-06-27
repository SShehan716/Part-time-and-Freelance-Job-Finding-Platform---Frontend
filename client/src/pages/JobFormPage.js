import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Tag, InputNumber, notification, Spin, Alert } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const JobFormPage = () => {
  const [form] = Form.useForm();
  const [skills, setSkills] = useState([]);
  const [inputSkill, setInputSkill] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [job, setJob] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      api.get(`/publisher/jobs/${id}`)
        .then(res => {
          setJob(res.data);
          setSkills(res.data.skills || []);
          form.setFieldsValue({
            title: res.data.title,
            description: res.data.description,
            budget: res.data.budget,
            duration: res.data.duration,
          });
        })
        .catch(() => setError('Failed to load job'))
        .finally(() => setLoading(false));
    }
    // eslint-disable-next-line
  }, [id]);

  const handleSkillInputConfirm = () => {
    if (inputSkill && !skills.includes(inputSkill)) {
      const newSkills = [...skills, inputSkill];
      setSkills(newSkills);
      form.setFieldsValue({ skills: newSkills });
    }
    setInputSkill('');
  };

  const handleRemoveSkill = (removedSkill) => {
    const newSkills = skills.filter(skill => skill !== removedSkill);
    setSkills(newSkills);
    form.setFieldsValue({ skills: newSkills });
  };

  const handleFinish = async (values) => {
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/publisher/jobs/${id}`, { ...values, skills });
        notification.success({ message: 'Job updated successfully!' });
      } else {
        await api.post('/publisher/jobs', { ...values, skills });
        notification.success({ message: 'Job created successfully!' });
      }
      navigate('/publisher');
    } catch (err) {
      notification.error({ message: 'Failed to save job' });
    }
    setLoading(false);
  };

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h2>{isEdit ? 'Edit Job' : 'Create Job'}</h2>
      <Form
        form={form}
        layout="vertical"
        initialValues={job || {}}
        onFinish={handleFinish}
      >
        <Form.Item label="Title" name="title" rules={[{ required: true, message: 'Please enter job title' }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description" rules={[{ required: true, message: 'Please enter job description' }]}> 
          <Input.TextArea rows={4} />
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
              suffix={<PlusOutlined onClick={handleSkillInputConfirm} />}
            />
            <Button icon={<PlusOutlined />} onClick={handleSkillInputConfirm} style={{ marginBottom: 8 }}>
              Add
            </Button>
          </div>
        </Form.Item>
        <Form.Item label="Budget" name="budget" rules={[{ required: true, message: 'Please enter budget' }]}> 
          <InputNumber min={0} style={{ width: '100%' }} prefix="$" />
        </Form.Item>
        <Form.Item label="Duration" name="duration" rules={[{ required: true, message: 'Please enter duration' }]}> 
          <Input placeholder="e.g. 2 weeks, 1 month" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            {isEdit ? 'Update Job' : 'Create Job'}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default JobFormPage; 