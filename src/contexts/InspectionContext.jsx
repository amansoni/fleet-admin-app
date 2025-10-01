// InspectionContext.jsx
import React, { createContext, useState } from 'react';

export const InspectionContext = createContext();

export const InspectionProvider = ({ children }) => {
  const [inspections, setInspections] = useState([]);
  return (
    <InspectionContext.Provider value={{ inspections, setInspections }}>
      {children}
    </InspectionContext.Provider>
  );
};
