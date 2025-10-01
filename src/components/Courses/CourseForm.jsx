// CourseForm.jsx
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';

const initialCourse = {
  name: 'Defensive Driving',
  description: 'Learn safe driving techniques and hazard awareness',
  duration: 8,
  required: true
};

const CourseForm = ({ course = initialCourse, onCancel, onSave }) => {
  const [form, setForm] = useState(course);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (onSave) onSave(form);
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, maxWidth: 600, mx: 'auto', p: 4, boxShadow: 3 }}>
      <Typography variant="h6" sx={{ mb: 3 }}>Edit Course</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          id="name"
          name="name"
          label="Name *"
          required
          value={form.name}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          id="description"
          name="description"
          label="Description *"
          required
          multiline
          minRows={3}
          value={form.description}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
          <TextField
            id="duration"
            name="duration"
            label="Duration (hours) *"
            type="number"
            min={1}
            required
            value={form.duration}
            onChange={handleChange}
            sx={{ flex: 1 }}
          />
          <FormControlLabel
            control={
              <Checkbox
                name="required"
                checked={form.required}
                onChange={handleChange}
                color="primary"
              />
            }
            label="Required Course"
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
          <Button type="button" variant="outlined" color="secondary" onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">Save</Button>
        </Box>
      </form>
    </Box>
  );
};

export default CourseForm;
