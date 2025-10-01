// CourseList.jsx

import React, { useState } from 'react';
import CourseForm from './CourseForm';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Modal from '@mui/material/Modal';

const initialCourses = [
  {
    name: 'Defensive Driving',
    description: 'Learn safe driving techniques and hazard awareness',
    duration: 8,
    required: true,
    enrolled: 3
  },
  {
    name: 'Vehicle Safety Check',
    description: 'Pre-trip vehicle inspection procedures',
    duration: 4,
    required: true,
    enrolled: 2
  },
  {
    name: 'First Aid Training',
    description: 'Basic first aid and emergency response',
    duration: 6,
    required: false,
    enrolled: 1
  },
  {
    name: 'Cargo Handling',
    description: 'Proper loading and securing of cargo',
    duration: 3,
    required: false,
    enrolled: 0
  }
];

// Removed unused modalBackdropStyle variable

const CourseList = () => {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState('');
  const [editingIdx, setEditingIdx] = useState(null);
  const [adding, setAdding] = useState(false);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase()) ||
    course.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = idx => setEditingIdx(idx);
  const handleDelete = idx => {
    if (window.confirm('Delete this course?')) {
      setCourses(courses => courses.filter((_, i) => i !== idx));
    }
  };
  const handleSave = updated => {
    if (editingIdx !== null) {
      setCourses(courses => courses.map((c, i) => i === editingIdx ? { ...c, ...updated } : c));
      setEditingIdx(null);
    } else if (adding) {
      setCourses(courses => [...courses, { ...updated, enrolled: 0 }]);
      setAdding(false);
    }
  };
  const handleCancel = () => {
    setEditingIdx(null);
    setAdding(false);
  };

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Courses Management</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc', fontSize: '1rem', marginRight: 16 }}
        />
        <Button variant="contained" color="primary" onClick={() => setAdding(true)}>
          Add Course
        </Button>
      </Box>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>NAME</TableCell>
              <TableCell>DESCRIPTION</TableCell>
              <TableCell align="center">DURATION (HRS)</TableCell>
              <TableCell align="center">REQUIRED</TableCell>
              <TableCell align="center">ENROLLED</TableCell>
              <TableCell align="center">ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCourses.map((course, idx) => (
              <TableRow key={idx}>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.description}</TableCell>
                <TableCell align="center">{course.duration}</TableCell>
                <TableCell align="center">
                  <Typography variant="body2" sx={{ fontWeight: 'bold', color: course.required ? 'primary.main' : 'text.secondary' }}>
                    {course.required ? 'Required' : 'Optional'}
                  </Typography>
                </TableCell>
                <TableCell align="center">{course.enrolled}</TableCell>
                <TableCell align="center">
                  <Button size="small" variant="outlined" sx={{ mr: 1 }} onClick={() => handleEdit(idx)}>Edit</Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(idx)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Modal open={editingIdx !== null || adding} onClose={handleCancel}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', bgcolor: 'background.paper', boxShadow: 24, borderRadius: 2, p: 4, minWidth: 400 }}>
          <CourseForm
            course={editingIdx !== null ? courses[editingIdx] : undefined}
            onCancel={handleCancel}
            onSave={handleSave}
          />
        </Box>
      </Modal>
    </Box>
  );
};

export default CourseList;
