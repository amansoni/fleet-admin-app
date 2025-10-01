// InspectionGroupForm.jsx
import React, { useState } from 'react';
/**
 * Form for creating or editing an inspection group.
 * Validates required fields.
 */
export default function InspectionGroupForm({ group, onSave, onCancel }) {
  const [form, setForm] = useState(group || {
    name: '',
    description: '',
    order: 1,
    status: 'active',
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name) return alert('Name is required');
    onSave(form);
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <label>Name* <input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Description <textarea name="description" value={form.description} onChange={handleChange} /></label>
        <label>Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
        <label>Order <input name="order" type="number" value={form.order} onChange={handleChange} /></label>
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
