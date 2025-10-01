// InspectionItemForm.jsx
import React, { useState } from 'react';
/**
 * Form for creating or editing an inspection item.
 * Validates required fields.
 */
export default function InspectionItemForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item || {
    name: '',
    objectCategory: '',
    conditionObserved: '',
    remarks: '',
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
        <label>Object Category <input name="objectCategory" value={form.objectCategory} onChange={handleChange} /></label>
        <label>Condition Observed <input name="conditionObserved" value={form.conditionObserved} onChange={handleChange} /></label>
        <label>Remarks <textarea name="remarks" value={form.remarks} onChange={handleChange} /></label>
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
