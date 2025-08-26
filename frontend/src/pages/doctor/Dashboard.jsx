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
  
  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      // Load prescription requests
      const requestsResponse = await DoctorService.getPrescriptionRequests();
      if (requestsResponse.success) {
        setPrescriptionRequests(requestsResponse.data || []);
      }
      
      // Load patients
      const patientsResponse = await DoctorService.getPatients();
      if (patientsResponse.success) {
        setPatients(patientsResponse.data || []);
      }
    } catch (error) {
      uiStore.showNotification('error', 'An error occurred while loading dashboard data');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-primary-600 shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-xl font-bold text-white">MediBolt</span>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <Link to="/doctor/dashboard" className="rounded-md bg-primary-700 px-3 py-2 text-sm font-medium text-white">Dashboard</Link>
                  <Link to="/doctor/patients" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Patients</Link>
                  <Link to="/doctor/prescription-requests" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Prescription Requests</Link>
                  <Link to="/doctor/profile" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Profile</Link>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md bg-primary-700 px-3 py-2 text-sm font-medium text-white hover:bg-primary-800"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          {/* Default route content */}
          <Routes>
            <Route path="/" element={
              <div className="px-4 py-6 sm:px-0">
                <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Doctor Dashboard</h2>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Welcome back, Dr. {authStore.user?.name || 'Doctor'}
                  </p>
                  
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Patients Summary Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Patients</dt>
                              <dd>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">
                                  {isLoading ? '...' : patients.length}
                                </div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/doctor/patients" className="font-medium text-primary-600 hover:text-primary-500">
                            View all
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    {/* Prescription Requests Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Prescription Requests</dt>
                              <dd>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">
                                  {isLoading ? '...' : prescriptionRequests.length}
                                </div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/doctor/prescription-requests" className="font-medium text-primary-600 hover:text-primary-500">
                            View all
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    {/* Profile Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Profile</dt>
                              <dd>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  View and update your profile information
                                </div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/doctor/profile" className="font-medium text-primary-600 hover:text-primary-500">
                            View Profile
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Pending Prescription Requests */}
                  <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Pending Prescription Requests</h3>
                    <div className="mt-4 overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                      {isLoading ? (
                        <div className="flex justify-center py-8">
                          <svg className="h-8 w-8 animate-spin text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </div>
                      ) : prescriptionRequests.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
                          <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6">Patient</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Description</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                              <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                <span className="sr-only">Actions</span>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                            {prescriptionRequests.map((request) => (
                              <tr key={request.id}>
                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 dark:text-white sm:pl-6">
                                  {request.patient_name}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                                  {new Date(request.created_at).toLocaleDateString()}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                                  {request.description}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm">
                                  <span className="inline-flex rounded-full bg-yellow-100 px-2 text-xs font-semibold leading-5 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
                                    Pending
                                  </span>
                                </td>
                                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                  <Link to={`/doctor/prescription-requests/${request.id}`} className="text-primary-600 hover:text-primary-900 dark:hover:text-primary-400">
                                    Review<span className="sr-only">, {request.id}</span>
                                  </Link>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                          No pending prescription requests
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            } />
            {/* Additional routes will be added here */}
            {/* <Route path="/patients" element={<Patients />} /> */}
            {/* <Route path="/prescription-requests" element={<PrescriptionRequests />} /> */}
            {/* <Route path="/profile" element={<Profile />} /> */}
          </Routes>
        </div>
      </main>
    </div>
  );
});

export default DoctorDashboard;
