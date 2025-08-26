import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import DoctorLayout from './layout';
import Dashboard from './Dashboard';
import PrescriptionRequests from './PrescriptionRequests';
import Prescribe from './Prescribe';
import Prescriptions from './Prescriptions';

const DoctorRoutes = observer(() => {
  return (
    <DoctorLayout>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="prescription-requests" element={<PrescriptionRequests />} />
        <Route path="prescribe/:prescriptionId" element={<Prescribe />} />
        <Route path="prescriptions" element={<Prescriptions />} />
      </Routes>
    </DoctorLayout>
  );
});

export default DoctorRoutes;
