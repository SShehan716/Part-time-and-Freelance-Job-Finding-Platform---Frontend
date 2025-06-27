import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Tag, Upload, notification, Spin, Alert, Row, Col } from 'antd';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import api from '../services/api';

const ProfilePage = () => {
  const [form] = Form.useForm();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [skills, setSkills] = useState([]);
  const [inputSkill, setInputSkill] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get('/users/me/profile')
      .then(res => {
        setProfile(res.data);
        setSkills(res.data.skills || []);
        form.setFieldsValue({
          name: res.data.name,
          skills: res.data.skills || [],
        });
      })
      .catch(() => setError('Failed to load profile'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, []);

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

  const handleResumeUpload = async ({ file }) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('resume', file);
    try {
      await api.post('/users/me/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      notification.success({ message: 'Resume uploaded successfully!' });
    } catch (err) {
      notification.error({ message: 'Failed to upload resume' });
    }
    setUploading(false);
  };

  const handleFinish = async (values) => {
    setSaving(true);
    try {
      await api.put('/users/me/profile', {
        name: values.name,
        skills: skills,
      });
      notification.success({ message: 'Profile updated successfully!' });
    } catch (err) {
      notification.error({ message: 'Failed to update profile' });
    }
    setSaving(false);
  };

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '80px auto' }} />;
  if (error) return <Alert type="error" message={error} style={{ margin: '40px auto', maxWidth: 400 }} />;

  return (
    <div style={{ maxWidth: 500, margin: '0 auto' }}>
      <h2>Edit Profile</h2>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ name: profile?.name, skills: profile?.skills || [] }}
        onFinish={handleFinish}
      >
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}> 
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Resume">
              <Upload
                customRequest={handleResumeUpload}
                showUploadList={false}
                accept=".pdf,.doc,.docx"
                disabled={uploading}
              >
                <Button icon={<UploadOutlined />} loading={uploading}>
                  Upload Resume
                </Button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>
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
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={saving} block>
            Save Profile
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProfilePage; 