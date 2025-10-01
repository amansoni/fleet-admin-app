// InspectionGroupList.jsx
import React, { useState } from 'react';
import InspectionGroupForm from './InspectionGroupForm';
import InspectionItemList from './InspectionItemList';
/**
 * Displays and manages groups within an inspection sheet.
 * Supports ordering via up/down controls and drag-and-drop.
 */
export default function InspectionGroupList({ sheet, groups: groupsProp = [], setGroups, items = [], setItems }) {
  const [editingGroup, setEditingGroup] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);
  // Only show groups for this sheet
  const groups = groupsProp.filter(g => g.sheet_id === sheet.id);

  // CRUD
  const handleAdd = () => { setEditingGroup(null); setShowForm(true); };
  const handleEdit = group => { setEditingGroup(group); setShowForm(true); };
  const handleDelete = id => {
    if (window.confirm('Delete this group?')) {
      setGroups(groupsProp.filter(g => g.id !== id));
    }
  };
  const handleSave = form => {
    if (editingGroup) {
      setGroups(groupsProp.map(g => g.id === editingGroup.id ? { ...g, ...form } : g));
    } else {
      const newId = Math.max(...groupsProp.map(g => g.id), 0) + 1;
      setGroups([...groupsProp, { ...form, id: newId, sheet_id: sheet.id, items: [] }]);
    }
    setShowForm(false);
  };
  // Ordering
  const moveGroup = (idx, dir) => {
    const newGroups = [...groups];
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= newGroups.length) return;
    [newGroups[idx], newGroups[swapIdx]] = [newGroups[swapIdx], newGroups[idx]];
    // Update order and propagate to parent state
    const updated = newGroups.map((g, i) => ({ ...g, order: i + 1 }));
    // Merge back into all groups
    const merged = groupsProp.map(g => g.sheet_id === sheet.id ? updated.find(u => u.id === g.id) || g : g);
    setGroups(merged);
  };
  // Drag-and-drop
  const handleDragStart = idx => setDragIdx(idx);
  const handleDrop = idx => {
    if (dragIdx === null || dragIdx === idx) return;
    const newGroups = [...groups];
    const [dragged] = newGroups.splice(dragIdx, 1);
    newGroups.splice(idx, 0, dragged);
    const updated = newGroups.map((g, i) => ({ ...g, order: i + 1 }));
    const merged = groupsProp.map(g => g.sheet_id === sheet.id ? updated.find(u => u.id === g.id) || g : g);
    setGroups(merged);
    setDragIdx(null);
  };

  return (
    <div>
      <h3>Groups</h3>
      <button onClick={handleAdd}>Add Group</button>
      {groups.sort((a, b) => a.order - b.order).map((group, idx) => (
        <div key={group.id}
          style={{ margin: '0.5rem 0', border: '1px solid #888', borderRadius: 6, padding: 10 }}
          draggable
          onDragStart={() => handleDragStart(idx)}
          onDragOver={e => e.preventDefault()}
          onDrop={() => handleDrop(idx)}
        >
          <div>
            <strong>{group.name}</strong>
            <button onClick={() => handleEdit(group)}>Edit</button>
            <button onClick={() => handleDelete(group.id)}>Delete</button>
            <button onClick={() => moveGroup(idx, 'up')} disabled={idx === 0}>↑</button>
            <button onClick={() => moveGroup(idx, 'down')} disabled={idx === groups.length - 1}>↓</button>
          </div>
          <div>{group.description}</div>
          <InspectionItemList
            group={group}
            items={items.filter(i => i.group_id === group.id)}
            setItems={setItems}
          />
        </div>
      ))}
      {showForm && (
        <InspectionGroupForm
          group={editingGroup}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
