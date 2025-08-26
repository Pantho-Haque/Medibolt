import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';
import { HospitalService } from '../../services/HospitalService';

// Import hospital-specific pages (to be created later)
// import Doctors from './Doctors';
// import Patients from './Patients';
// import Profile from './Profile';

const HospitalDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [statistics, setStatistics] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalRecords: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    document.title = 'Hospital Dashboard | MediBolt';
    loadDashboardData();
  }, []);
  
  
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      
    </div>
  );
});

export default HospitalDashboard;
