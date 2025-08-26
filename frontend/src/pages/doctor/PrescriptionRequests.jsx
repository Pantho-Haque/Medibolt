import React, { useState, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { DoctorService } from '../../services/DoctorService';
import { useStores } from '../../stores/StoreContext.jsx';
import { Link } from 'react-router-dom';

const PrescriptionRequests = observer(() => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedRequest, setExpandedRequest] = useState(null);
  const [expandedRecords, setExpandedRecords] = useState(null);
  const { uiStore } = useStores();

  useEffect(() => {
    document.title = 'Prescription Requests | MediBolt';
    loadPrescriptionRequests();
  }, []);

  const loadPrescriptionRequests = async () => {
    setLoading(true);
    try {
      const response = await DoctorService.getPrescriptionRequests();
      if (response.success) {
        setRequests(response.data.data || []);
      } else {
        setError(response.message || 'Failed to load prescription requests');
      }
    } catch (err) {
      setError('An error occurred while fetching prescription requests');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async (requestId) => {
    // Show confirmation dialog before rejecting
    if (!confirm("Are you sure you want to reject this prescription request?")) {
      return;
    }
    
    try {
      setLoading(true);
      const response = await DoctorService.rejectPrescriptionRequest(requestId);
      if (response.success) {
        uiStore.addNotification('Prescription request rejected', 'success');
        loadPrescriptionRequests();
      } else {
        uiStore.addNotification(response.message || 'Failed to reject request', 'error');
      }
    } catch (err) {
      uiStore.addNotification('An error occurred', 'error');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleRequestDetails = (id) => {
    setExpandedRequest(expandedRequest === id ? null : id);
    setExpandedRecords(null); // Close records when toggling request
  };

  const toggleMedicalRecords = (id) => {
    setExpandedRecords(expandedRecords === id ? null : id);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderMedicalRecords = (request) => {
    if (!request.patient_medical_records) return null;
    
    let records = [];
    try {
      records = JSON.parse(request.patient_medical_records);
    } catch (err) {
      console.error('Error parsing medical records:', err);
      return <p className="text-red-500">Error loading medical records</p>;
    }

    if (!records.length) return <p>No medical records available</p>;

    return (
      <div className="mt-4 space-y-4">
        <h4 className="text-lg font-medium">Medical Records</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {records.map((record) => (
            <div key={record.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
              <h5 className="font-medium text-gray-900 dark:text-white">{record.title}</h5>
              <p className="text-sm text-gray-500 dark:text-gray-400">{record.description}</p>
              <p className="text-sm">Type: {record.record_type}</p>
              <p className="text-sm">Date: {formatDate(record.issue_date)}</p>
              {record.file_link && (
                <a 
                  href={record.file_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View Document
                  <svg className="ml-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path>
                    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"></path>
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 max-w-[90%] mx-auto">
        <div className="animate-pulse flex flex-col space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 max-w-[90%] mx-auto">
        <div className="text-center py-8">
          <div className="text-red-500 text-xl mb-4">Error loading prescription requests</div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button 
            onClick={loadPrescriptionRequests}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 max-w-[90%] mx-auto">
        <div className="text-center py-12">
          <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No prescription requests</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">You don't have any pending prescription requests at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 max-w-[90%] mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Prescription Requests</h2>
      
      <div className="space-y-6">
        {requests.map((request) => (
          <div 
            key={request.id} 
            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-all duration-300"
          >
            {/* Request Header - Always visible */}
            <div 
              className="bg-gray-50 dark:bg-gray-700 p-4 cursor-pointer flex justify-between items-center"
              onClick={() => toggleRequestDetails(request.id)}
            >
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  {request.patient_name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Requested on {formatDate(request.created_at)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs rounded-full ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
                <svg 
                  className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform ${expandedRequest === request.id ? 'transform rotate-180' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            
            {/* Expanded Details */}
            {expandedRequest === request.id && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-lg font-medium mb-2">Patient Information</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Email:</span> {request.patient_email}</p>
                      <p><span className="font-medium">Gender:</span> {request.patient_gender}</p>
                      <p><span className="font-medium">Blood Group:</span> {request.patient_blood_group}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-medium mb-2">Medical Information</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Current Problem:</span> {request.current_problem}</p>
                      <p><span className="font-medium">Allergies:</span> {request.patient_allergies || 'None'}</p>
                      <p><span className="font-medium">Chronic Conditions:</span> {request.patient_chronic_conditions || 'None'}</p>
                      <p><span className="font-medium">Current Medications:</span> {request.patient_current_medications || 'None'}</p>
                    </div>
                  </div>
                </div>
                
                {/* Medical Records Toggle */}
                <div className="mt-4">
                  <button 
                    onClick={() => toggleMedicalRecords(request.id)}
                    className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {expandedRecords === request.id ? 'Hide Medical Records' : 'View Medical Records'}
                    <svg 
                      className={`ml-1 w-4 h-4 transition-transform ${expandedRecords === request.id ? 'transform rotate-180' : ''}`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                
                {/* Medical Records Content */}
                {expandedRecords === request.id && renderMedicalRecords(request)}
                
                {/* Action Buttons */}
                {request.status === 'pending' && (
                  <div className="mt-6 flex space-x-4">
                    <Link 
                      to={`/doctor/prescribe/${request.id}`}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                      Create Prescription
                    </Link>
                    <button 
                      onClick={() => handleReject(request.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Reject Request
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});

export default PrescriptionRequests;
