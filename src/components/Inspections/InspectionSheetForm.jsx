// InspectionSheetForm.jsx
import React, { useState } from 'react';
/**
 * Form for creating or editing an inspection sheet.
 * Validates required fields.
 */
export default function InspectionSheetForm({ sheet, onSave, onCancel }) {
  const [form, setForm] = useState(sheet || {
    title: '',
    description: '',
    status: 'active',
    assignedPersonnel: '',
    order: 1,
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title) return alert('Title is required');
    onSave(form);
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <label>Title* <input name="title" value={form.title} onChange={handleChange} required /></label>
        <label>Description <textarea name="description" value={form.description} onChange={handleChange} /></label>
        <label>Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
        <label>Assigned Personnel <input name="assignedPersonnel" value={form.assignedPersonnel} onChange={handleChange} /></label>
        <label>Order <input name="order" type="number" value={form.order} onChange={handleChange} /></label>
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
