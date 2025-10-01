// InspectionItemList.jsx
import React, { useState } from 'react';
import InspectionItemForm from './InspectionItemForm';
/**
 * Displays and manages items within an inspection group.
 * Supports ordering via up/down controls and drag-and-drop.
 */
export default function InspectionItemList({ group, items: itemsProp = [], setItems }) {
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);
  // Only show items for this group
  const items = itemsProp.filter(i => i.group_id === group.id);

  // CRUD
  const handleAdd = () => { setEditingItem(null); setShowForm(true); };
  const handleEdit = item => { setEditingItem(item); setShowForm(true); };
  const handleDelete = id => {
    if (window.confirm('Delete this item?')) {
      setItems(itemsProp.filter(i => i.id !== id));
    }
  };
  const handleSave = form => {
    if (editingItem) {
      setItems(itemsProp.map(i => i.id === editingItem.id ? { ...i, ...form } : i));
    } else {
      const newId = Math.max(...itemsProp.map(i => i.id), 0) + 1;
      setItems([...itemsProp, { ...form, id: newId, group_id: group.id }]);
    }
    setShowForm(false);
  };
  // Ordering
  const moveItem = (idx, dir) => {
    const newItems = [...items];
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= newItems.length) return;
    [newItems[idx], newItems[swapIdx]] = [newItems[swapIdx], newItems[idx]];
    // Update order and propagate to parent state
    const updated = newItems.map((i, j) => ({ ...i, order: j + 1 }));
    // Merge back into all items
    const merged = itemsProp.map(i => i.group_id === group.id ? updated.find(u => u.id === i.id) || i : i);
    setItems(merged);
  };
  // Drag-and-drop
  const handleDragStart = idx => setDragIdx(idx);
  const handleDrop = idx => {
    if (dragIdx === null || dragIdx === idx) return;
    const newItems = [...items];
    const [dragged] = newItems.splice(dragIdx, 1);
    newItems.splice(idx, 0, dragged);
    const updated = newItems.map((i, j) => ({ ...i, order: j + 1 }));
    const merged = itemsProp.map(i => i.group_id === group.id ? updated.find(u => u.id === i.id) || i : i);
    setItems(merged);
    setDragIdx(null);
  };

  return (
    <div>
      <h4>Items</h4>
      <button onClick={handleAdd}>Add Item</button>
      {items.sort((a, b) => a.order - b.order).map((item, idx) => (
        <div key={item.id}
          style={{ margin: '0.3rem 0', border: '1px solid #bbb', borderRadius: 4, padding: 8 }}
          draggable
          onDragStart={() => handleDragStart(idx)}
          onDragOver={e => e.preventDefault()}
          onDrop={() => handleDrop(idx)}
        >
          <div>
            <strong>{item.name}</strong> ({item.object_category}, {item.status})
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
            <button onClick={() => moveItem(idx, 'up')} disabled={idx === 0}>↑</button>
            <button onClick={() => moveItem(idx, 'down')} disabled={idx === items.length - 1}>↓</button>
          </div>
          <div>Condition: {item.condition_observed} | Remarks: {item.remarks}</div>
        </div>
      ))}
      {showForm && (
        <InspectionItemForm
          item={editingItem}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
