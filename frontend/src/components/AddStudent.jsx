import React, { useState, useEffect } from 'react';

const AddStudent = ({ onSubmit, selectedStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: ''
  });

  useEffect(() => {
    if (selectedStudent) {
      setFormData({
        name: selectedStudent.name,
        email: selectedStudent.email,
        course: selectedStudent.course
      });
    } else {
      setFormData({ name: '', email: '', course: '' });
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!selectedStudent) {
      setFormData({ name: '', email: '', course: '' });
    }
  };

  return (
    <div className="form-container">
      <h2>{selectedStudent ? 'Update Student' : 'Add New Student'}</h2>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required
            placeholder="John Doe"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required
            placeholder="john@example.com"
          />
        </div>
        <div className="form-group">
          <label>Course</label>
          <input 
            type="text" 
            name="course" 
            value={formData.course} 
            onChange={handleChange} 
            required
            placeholder="Computer Science"
          />
        </div>
        <button type="submit" className="btn-submit">
          {selectedStudent ? 'Update Record' : 'Save Record'}
        </button>
        {selectedStudent && (
          <button type="button" className="btn-cancel" onClick={() => onSubmit(null)}>Cancel</button>
        )}
      </form>
    </div>
  );
};

export default AddStudent;
