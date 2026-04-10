import React, { useState, useEffect } from 'react';
import api from './api/axiosConfig';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';
import './index.css';

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle Add / Update
  const handleFormSubmit = async (formData) => {
    if (formData === null) {
      // Cancel edit mode
      setSelectedStudent(null);
      return;
    }

    try {
      if (selectedStudent) {
        // Update
        const response = await api.put(`/students/${selectedStudent.id}`, formData);
        setStudents(students.map((student) => 
          student.id === selectedStudent.id ? response.data : student
        ));
        setSelectedStudent(null);
      } else {
        // Create
        const response = await api.post('/students', formData);
        setStudents([...students, response.data]);
      }
    } catch (error) {
      console.error('Error saving student:', error);
    }
  };

  // Handle Edit Set
  const handleEdit = (student) => {
    setSelectedStudent(student);
  };

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      setStudents(students.filter((student) => student.id !== id));
      if (selectedStudent && selectedStudent.id === id) {
        setSelectedStudent(null);
      }
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Management System</h1>
      </header>
      <main className="app-content">
        <AddStudent 
          onSubmit={handleFormSubmit} 
          selectedStudent={selectedStudent} 
        />
        <StudentList 
          students={students} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      </main>
    </div>
  );
}

export default App;
