import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import HospitalLayout from './layout';
import Dashboard from './Dashboard';

const HospitalRoutes = observer(() => {
  return (
    <HospitalLayout>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
      </Routes>
    </HospitalLayout>
  );
});

export default HospitalRoutes;
