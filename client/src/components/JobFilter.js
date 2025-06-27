import React, { useState } from 'react';
import { Row, Col, Select, Slider, Button } from 'antd';

const { Option } = Select;

const categories = [
  'Design',
  'Development',
  'Marketing',
  'Writing',
  'Business',
];

const skills = [
  'React',
  'Node.js',
  'UI/UX',
  'SEO',
  'Copywriting',
  'Project Management',
];

const JobFilter = ({ onChange }) => {
  const [category, setCategory] = useState(undefined);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [budget, setBudget] = useState([0, 1000]);

  const handleFilterChange = (changed = {}) => {
    const newFilters = {
      category: changed.category !== undefined ? changed.category : category,
      skills: changed.skills !== undefined ? changed.skills : selectedSkills,
      budget: changed.budget !== undefined ? changed.budget : budget,
    };
    setCategory(newFilters.category);
    setSelectedSkills(newFilters.skills);
    setBudget(newFilters.budget);
    if (onChange) onChange(newFilters);
  };

  const handleReset = () => {
    setCategory(undefined);
    setSelectedSkills([]);
    setBudget([0, 1000]);
    if (onChange) onChange({ category: undefined, skills: [], budget: [0, 1000] });
  };

  return (
    <div style={{ marginBottom: 24 }}>
      <Row gutter={16} align="middle">
        <Col xs={24} md={6}>
          <Select
            placeholder="Category"
            value={category}
            onChange={val => handleFilterChange({ category: val })}
            style={{ width: '100%' }}
            allowClear
          >
            {categories.map(cat => (
              <Option key={cat} value={cat}>{cat}</Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} md={10}>
          <Select
            mode="multiple"
            placeholder="Skills"
            value={selectedSkills}
            onChange={val => handleFilterChange({ skills: val })}
            style={{ width: '100%' }}
            allowClear
          >
            {skills.map(skill => (
              <Option key={skill} value={skill}>{skill}</Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} md={6}>
          <Slider
            range
            min={0}
            max={2000}
            step={50}
            value={budget}
            onChange={val => handleFilterChange({ budget: val })}
            marks={{ 0: '$0', 1000: '$1000', 2000: '$2000+' }}
          />
        </Col>
        <Col xs={24} md={2}>
          <Button onClick={handleReset} style={{ width: '100%' }}>
            Reset
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default JobFilter; 