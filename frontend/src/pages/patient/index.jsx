import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import PatientLayout from './layout';
import Dashboard from './Dashboard';
import MedicalRecords from './MedicalRecords';
import Prescriptions from './Prescriptions';

// Import other patient pages as needed
// import Prescriptions from './Prescriptions';
// import DiagnosticsReports from './DiagnosticsReports';

const PatientRoutes = observer(() => {
  return (
    <PatientLayout>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="medical-records" element={<MedicalRecords />} />
        {/* Add other routes as they are implemented */}
        <Route path="prescriptions" element={<Prescriptions />} />
        {/* <Route path="diagnostics" element={<DiagnosticsReports />} /> */}
      </Routes>
    </PatientLayout>
  );
});

export default PatientRoutes;
