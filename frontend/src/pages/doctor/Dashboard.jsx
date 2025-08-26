import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';
import { DoctorService } from '../../services/DoctorService';

// Import doctor-specific pages (to be created later)
// import Patients from './Patients';
// import PrescriptionRequests from './PrescriptionRequests';
// import Profile from './Profile';

const DoctorDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const navigate = useNavigate();
  const [prescriptionRequests, setPrescriptionRequests] = useState([]);
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    document.title = 'Doctor Dashboard | MediBolt';
    loadDashboardData();
  }, []);
  
  // const loadDashboardData = async () => {
  //   setIsLoading(true);
  //   try {
  //     // Load prescription requests
  //     const requestsResponse = await DoctorService.getPrescriptionRequests();
  //     if (requestsResponse.success) {
  //       setPrescriptionRequests(requestsResponse.data || []);
  //     }
      
  //     // Load patients
  //     const patientsResponse = await DoctorService.getPatients();
  //     if (patientsResponse.success) {
  //       setPatients(patientsResponse.data || []);
  //     }
  //   } catch (error) {
  //     uiStore.showNotification('error', 'An error occurred while loading dashboard data');
  //     console.error(error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  
  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
     
    </div>
  );
});

export default DoctorDashboard;
