// InspectionSheetList.jsx
import React, { useState } from 'react';
import InspectionSheetForm from './InspectionSheetForm';
import InspectionGroupList from './InspectionGroupList';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

/**
 * Displays a list of inspection sheets with CRUD and ordering controls.
 */



export default function InspectionSheetList({ sheets: sheetsProp = [], groups: groupsProp = [], items: itemsProp = [] }) {
  const [sheets, setSheets] = useState(sheetsProp);
  const [groups, setGroups] = useState(groupsProp);
  const [items, setItems] = useState(itemsProp);
  const [editingSheet, setEditingSheet] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // CRUD handlers
  const handleAdd = () => { setEditingSheet(null); setShowForm(true); };
  const handleEdit = sheet => { setEditingSheet(sheet); setShowForm(true); };
  const handleDelete = id => {
    if (window.confirm('Delete this sheet?')) {
      setSheets(sheets => sheets.filter(s => s.id !== id));
    }
  };
  const handleSave = form => {
    if (editingSheet) {
      setSheets(sheets => sheets.map(s => s.id === editingSheet.id ? { ...s, ...form } : s));
    } else {
      const newId = Math.max(...sheets.map(s => s.id), 0) + 1;
      setSheets([...sheets, { ...form, id: newId, groups: [], created: new Date().toISOString().slice(0,10), modified: new Date().toISOString().slice(0,10) }]);
    }
    setShowForm(false);
  };
  // Ordering
  const moveSheet = (idx, dir) => {
    const newSheets = [...sheets];
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= newSheets.length) return;
    [newSheets[idx], newSheets[swapIdx]] = [newSheets[swapIdx], newSheets[idx]];
    setSheets(newSheets.map((s, i) => ({ ...s, order: i + 1 })));
  };
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Inspection Sheets</Typography>
      <Button variant="contained" color="primary" sx={{ mb: 2 }} onClick={handleAdd}>Add Sheet</Button>
      {sheets.sort((a, b) => a.order - b.order).map((sheet, idx) => (
        <Card key={sheet.id} sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="h6">{sheet.title}</Typography>
              <Box>
                <Button size="small" variant="outlined" sx={{ mr: 1 }} onClick={() => handleEdit(sheet)}>Edit</Button>
                <Button size="small" variant="outlined" color="error" sx={{ mr: 1 }} onClick={() => handleDelete(sheet.id)}>Delete</Button>
                <Button size="small" variant="outlined" sx={{ mr: 1 }} onClick={() => moveSheet(idx, 'up')} disabled={idx === 0}>↑</Button>
                <Button size="small" variant="outlined" onClick={() => moveSheet(idx, 'down')} disabled={idx === sheets.length - 1}>↓</Button>
              </Box>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{sheet.description}</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}><strong>Status:</strong> {sheet.status}</Typography>
            <InspectionGroupList
              sheet={sheet}
              groups={groups}
              setGroups={setGroups}
              items={items}
              setItems={setItems}
            />
          </CardContent>
        </Card>
      ))}
      {showForm && (
        <InspectionSheetForm
          sheet={editingSheet}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </Box>
  );
}
