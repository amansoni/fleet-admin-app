// InspectionsDashboard.jsx
import React from 'react';
import InspectionSheetList from './InspectionSheetList';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Sample test data from user
const data = {
  "inspection_sheets": [
    {
      "id": 1,
      "title": "Litsamaiso Pre-Trip Vehicle Inspection",
      "description": "Checklist adapted from Litsamaiso",
      "status": "Active",
      "created": "2025-10-01",
      "modified": "2025-10-01",
      "assigned_personnel": null,
      "groups": [1, 2, 3, 4, 5, 6, 7, 8],
      "order": 1
    },
    {
      "id": 2,
      "title": "Litsamaiso Post-trip Vehicle Inspection",
      "description": "Checklist adapted from Litsamaiso",
      "status": "Active",
      "created": "2025-10-01",
      "modified": "2025-10-01",
      "assigned_personnel": null,
      "groups": [1, 2, 3, 4, 5, 6, 7, 8],
      "order": 1
    },
  ],
  "inspection_groups": [
    {
      "id": 1,
      "name": "DRIVER SELF CHECK",
      "description": "DRIVER SELF CHECK",
      "order": 1,
      "sheet_id": 1,
      "items": [1, 2]
    },
    {
      "id": 2,
      "name": "GENERAL OUTSIDE",
      "description": "GENERAL OUTSIDE",
      "order": 2,
      "sheet_id": 1,
      "items": [3, 4, 5, 6]
    },
    {
      "id": 3,
      "name": "FRONT OF VEHICLE",
      "description": "FRONT OF VEHICLE",
      "order": 3,
      "sheet_id": 1,
      "items": [7, 8, 9, 10, 11]
    },
    {
      "id": 4,
      "name": "RIGHT SIDE OF VEHICLE",
      "description": "RIGHT SIDE OF VEHICLE",
      "order": 4,
      "sheet_id": 1,
      "items": [12, 13, 14, 15, 16, 17, 18]
    },
    {
      "id": 5,
      "name": "REAR OF VEHICLE",
      "description": "REAR OF VEHICLE",
      "order": 5,
      "sheet_id": 1,
      "items": [19, 20, 21, 22, 23, 24]
    },
    {
      "id": 6,
      "name": "LEFT SIDE OF VEHICLE",
      "description": "LEFT SIDE OF VEHICLE",
      "order": 6,
      "sheet_id": 1,
      "items": [25, 26, 27, 28, 29, 30, 31, 32]
    },
    {
      "id": 7,
      "name": "UNDER THE HOOD",
      "description": "UNDER THE HOOD",
      "order": 7,
      "sheet_id": 1,
      "items": [33, 34, 35]
    },
    {
      "id": 8,
      "name": "INTERIOR",
      "description": "INTERIOR",
      "order": 8,
      "sheet_id": 1,
      "items": [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47]
    }
  ],
  "inspection_items": [
    { "id": 1, "name": "Valid drivers licence and verify correct code C1, C or EC", "object_category": "DRIVER SELF CHECK", "condition_observed": "", "remarks": "", "order": 1, "group_id": 1, "status": "Active" },
    { "id": 2, "name": "PrDP Professional Driving Permit", "object_category": "DRIVER SELF CHECK", "condition_observed": "", "remarks": "", "order": 2, "group_id": 1, "status": "Active" },
    { "id": 3, "name": "Appearance", "object_category": "GENERAL OUTSIDE", "condition_observed": "", "remarks": "", "order": 1, "group_id": 2, "status": "Active" },
    { "id": 4, "name": "Under bus leaks oil, coolant, water, brake fluid, etc", "object_category": "GENERAL OUTSIDE", "condition_observed": "", "remarks": "", "order": 2, "group_id": 2, "status": "Active" },
    { "id": 5, "name": "Spare wheel", "object_category": "GENERAL OUTSIDE", "condition_observed": "", "remarks": "", "order": 3, "group_id": 2, "status": "Active" },
    { "id": 6, "name": "Exhaust smoke", "object_category": "GENERAL OUTSIDE", "condition_observed": "", "remarks": "", "order": 4, "group_id": 2, "status": "Active" },
    { "id": 7, "name": "Valid licence disc including operators disc that corresponds with the licence plate", "object_category": "FRONT OF VEHICLE", "condition_observed": "", "remarks": "", "order": 1, "group_id": 3, "status": "Active" },
    { "id": 8, "name": "Destination Sign", "object_category": "FRONT OF VEHICLE", "condition_observed": "", "remarks": "", "order": 2, "group_id": 3, "status": "Active" },
    { "id": 9, "name": "Windscreen", "object_category": "FRONT OF VEHICLE", "condition_observed": "", "remarks": "", "order": 3, "group_id": 3, "status": "Active" },
    { "id": 10, "name": "Windscreen Wiper Blades", "object_category": "FRONT OF VEHICLE", "condition_observed": "", "remarks": "", "order": 4, "group_id": 3, "status": "Active" },
    { "id": 11, "name": "Park lights, dipped beam, high beam, indicators left and right, hazards", "object_category": "FRONT OF VEHICLE", "condition_observed": "", "remarks": "", "order": 5, "group_id": 3, "status": "Active" },
    { "id": 12, "name": "Right front exterior mirror", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 1, "group_id": 4, "status": "Active" },
    { "id": 13, "name": "Right Side Front Windows", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 2, "group_id": 4, "status": "Active" },
    { "id": 14, "name": "Right front tyre tread, rim and wheel nuts", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 3, "group_id": 4, "status": "Active" },
    { "id": 15, "name": "Right Side Middle Windows", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 4, "group_id": 4, "status": "Active" },
    { "id": 16, "name": "Right Side Rear Windows", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 5, "group_id": 4, "status": "Active" },
    { "id": 17, "name": "Right rear tyre tread, rim and wheel nuts", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 6, "group_id": 4, "status": "Active" },
    { "id": 18, "name": "Reflective tape", "object_category": "RIGHT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 7, "group_id": 4, "status": "Active" },
    { "id": 19, "name": "Rear window", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 1, "group_id": 5, "status": "Active" },
    { "id": 20, "name": "Emergency exit and 100 kmh signs", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 2, "group_id": 5, "status": "Active" },
    { "id": 21, "name": "Reflective tape", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 3, "group_id": 5, "status": "Active" },
    { "id": 22, "name": "Chevron board", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 4, "group_id": 5, "status": "Active" },
    { "id": 23, "name": "Tail lights, brake lights, indicators left and right, hazards and reverse lights", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 5, "group_id": 5, "status": "Active" },
    { "id": 24, "name": "Exhaust pipe", "object_category": "REAR OF VEHICLE", "condition_observed": "", "remarks": "", "order": 6, "group_id": 5, "status": "Active" },
    { "id": 25, "name": "Left rear tyre tread, rim and wheel nuts including inner tyre if applicable", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 1, "group_id": 6, "status": "Active" },
    { "id": 26, "name": "Rear Side windows", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 2, "group_id": 6, "status": "Active" },
    { "id": 27, "name": "Engine access flap ?", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 3, "group_id": 6, "status": "Active" },
    { "id": 28, "name": "Wheel Chair roll-out ramp", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 4, "group_id": 6, "status": "Active" },
    { "id": 29, "name": "Fuel tank filler cap if situated on left side", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 5, "group_id": 6, "status": "Active" },
    { "id": 30, "name": "Left front tyre tread, rim and wheel nuts", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 6, "group_id": 6, "status": "Active" },
    { "id": 31, "name": "Left front exterior rear-view mirror", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 7, "group_id": 6, "status": "Active" },
    { "id": 32, "name": "Left front door", "object_category": "LEFT SIDE OF VEHICLE", "condition_observed": "", "remarks": "", "order": 8, "group_id": 6, "status": "Active" },
    { "id": 33, "name": "Battery, belts, hoses, wiring", "object_category": "UNDER THE HOOD", "condition_observed": "", "remarks": "", "order": 1, "group_id": 7, "status": "Active" },
    { "id": 34, "name": "Fluid levels", "object_category": "UNDER THE HOOD", "condition_observed": "", "remarks": "", "order": 2, "group_id": 7, "status": "Active" },
    { "id": 35, "name": "Fluid leaks", "object_category": "UNDER THE HOOD", "condition_observed": "", "remarks": "", "order": 3, "group_id": 7, "status": "Active" },
    { "id": 36, "name": "Fire extinguisher and first aid kit", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 1, "group_id": 8, "status": "Active" },
    { "id": 37, "name": "Emergency reflective vest, emergency triangle, wheel spanner, spare fuses", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 2, "group_id": 8, "status": "Active" },
    { "id": 38, "name": "Seats, floors, seat belts and general appearance", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 3, "group_id": 8, "status": "Active" },
    { "id": 39, "name": "Divider behind driver", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 4, "group_id": 8, "status": "Active" },
    { "id": 40, "name": "Emergency exits and passenger certification markings", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 5, "group_id": 8, "status": "Active" },
    { "id": 41, "name": "Dash gauges, lights, and warning lights", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 6, "group_id": 8, "status": "Active" },
    { "id": 42, "name": "Steering wheel play", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 7, "group_id": 8, "status": "Active" },
    { "id": 43, "name": "Driver seat seat belt", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 8, "group_id": 8, "status": "Active" },
    { "id": 44, "name": "Foot brake", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 9, "group_id": 8, "status": "Active" },
    { "id": 45, "name": "Park brake", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 10, "group_id": 8, "status": "Active" },
    { "id": 46, "name": "Windscreen washers test", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 11, "group_id": 8, "status": "Active" },
    { "id": 47, "name": "Hooter Test", "object_category": "INTERIOR", "condition_observed": "", "remarks": "", "order": 12, "group_id": 8, "status": "Active" }
  ]
};

/**
 * Main dashboard page for vehicle inspections.
 * Displays all inspection sheets and allows management.
 */

const statusList = ["Active", "Inactive", "Pending", "Completed"];

function countByStatus(items, status) {
  return items.filter(i => i.status === status).length;
}

// ...existing code...

const InspectionsDashboard = () => {
  // Sheet cards
  const sheetCards = data.inspection_sheets.map(sheet => {
    const groups = data.inspection_groups.filter(g => g.sheet_id === sheet.id);
    const groupIds = groups.map(g => g.id);
    const items = data.inspection_items.filter(i => groupIds.includes(i.group_id));
    return (
      <Grid item xs={12} sm={6} md={4} key={sheet.id}>
        <Card elevation={3} sx={{ minHeight: 180 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>{sheet.title}</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>{sheet.description}</Typography>
            <Typography variant="body2"><strong>Status:</strong> {sheet.status}</Typography>
            <Box sx={{ mt: 1 }}>
              {statusList.map(status => (
                <Typography key={status} variant="body2">
                  <strong>{status}:</strong> {countByStatus(items, status)} items
                </Typography>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    );
  });

  // Group cards
  const groupCards = data.inspection_groups.map(group => {
    const items = data.inspection_items.filter(i => i.group_id === group.id);
    return (
      <Grid item xs={12} sm={6} md={4} key={group.id}>
        <Card elevation={2} sx={{ minHeight: 160 }}>
          <CardContent>
            <Typography variant="subtitle1" gutterBottom>{group.name}</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>{group.description}</Typography>
            <Typography variant="body2"><strong>Sheet:</strong> {data.inspection_sheets.find(s => s.id === group.sheet_id)?.title}</Typography>
            <Box sx={{ mt: 1 }}>
              {statusList.map(status => (
                <Typography key={status} variant="body2">
                  <strong>{status}:</strong> {countByStatus(items, status)} items
                </Typography>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    );
  });

  // Item cards
  const itemCards = data.inspection_items.map(item => {
    const group = data.inspection_groups.find(g => g.id === item.group_id);
    const sheet = group ? data.inspection_sheets.find(s => s.id === group.sheet_id) : null;
    return (
      <Grid item xs={12} sm={6} md={4} key={item.id}>
        <Card elevation={1} sx={{ minHeight: 140 }}>
          <CardContent>
            <Typography variant="subtitle2" gutterBottom>{item.name}</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>{item.object_category}</Typography>
            <Typography variant="body2"><strong>Status:</strong> {item.status}</Typography>
            <Typography variant="body2"><strong>Group:</strong> {group?.name}</Typography>
            <Typography variant="body2"><strong>Sheet:</strong> {sheet?.title}</Typography>
          </CardContent>
        </Card>
      </Grid>
    );
  });

  return (
    <Box className="inspections-dashboard" sx={{ px: { xs: 1, md: 3 }, py: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Administration Inspection Sheets</Typography>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Sheets Overview</Typography>
        <Grid container spacing={3}>
          {sheetCards}
        </Grid>
      </Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Groups Overview</Typography>
        <Grid container spacing={3}>
          {groupCards}
        </Grid>
      </Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Items Overview</Typography>
        <Grid container spacing={3}>
          {itemCards}
        </Grid>
      </Box>
      <InspectionSheetList
        sheets={data.inspection_sheets}
        groups={data.inspection_groups}
        items={data.inspection_items}
      />
    </Box>
  );
};

export default InspectionsDashboard;
