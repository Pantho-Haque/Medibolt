import React, { useState, useEffect } from 'react';
import { useStores } from '../../stores/StoreContext';
import { PatientService } from '../../services/PatientService';
import LoadingSpinner from '../ui/LoadingSpinner';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';

const PrescriptionRequests = () => {
  const { uiStore } = useStores();
  const [prescriptionRequests, setPrescriptionRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPrescriptionRequests();
  }, []);

  const fetchPrescriptionRequests = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await PatientService.getAllPrescriptionRequests();
      if (response.success) {
        setPrescriptionRequests((response.data.data || []).reverse());
      } else {
        setError(response.message || 'Failed to fetch prescription requests');
        uiStore?.addNotification('Failed to fetch prescription requests', 'error');
      }
    } catch (err) {
      setError('An error occurred while fetching prescription requests');
      uiStore?.addNotification('An error occurred while fetching prescription requests', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelRequest = async (requestId) => {
    setDeletingId(requestId);
    try {
      const response = await PatientService.cancelPrescriptionRequest(requestId);
      if (response.success) {
        setPrescriptionRequests(prescriptionRequests.filter(req => req.reqPrescription_id !== requestId));
        uiStore?.addNotification('Prescription request canceled successfully', 'success');
      } else {
        uiStore?.addNotification(response.message || 'Failed to cancel prescription request', 'error');
      }
    } catch (err) {
      uiStore?.addNotification('An error occurred while canceling the prescription request', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const navigateToDoctorProfile = (doctorId) => {
    navigate(`/doctors/${doctorId}`);
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-600 ring-1 ring-green-500/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/30">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-500/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/30">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            Rejected
          </span>
        );
      case 'canceled':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-500 ring-1 ring-gray-400/30 dark:bg-gray-800/30 dark:text-gray-400 dark:ring-gray-500/30">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-2.293-7.293a1 1 0 011.414 0L10 11.586l.879-.879a1 1 0 111.414 1.414l-1.293 1.293a1 1 0 01-1.414 0l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Canceled
          </span>
        );
      default: // pending
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-600 ring-1 ring-amber-500/20 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-500/30">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Pending
          </span>
        );
    }
  };


  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Prescription Requests</h2>
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Prescription Requests</h2>
        <div className="bg-red-50 dark:bg-red-900/30 p-4 rounded-md text-red-800 dark:text-red-300">
          <p>{error}</p>
          <button 
            onClick={fetchPrescriptionRequests}
            className="mt-2 text-sm font-medium text-red-700 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white">Prescription Requests</h2>
        <button 
          onClick={fetchPrescriptionRequests}
          className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 flex items-center"
        >
          <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>
      
      {prescriptionRequests.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No prescription requests</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">You haven't made any prescription requests yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {prescriptionRequests.map((request, index) => (
            <div 
              key={request.id || index} 
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-shadow hover:shadow-md"
            >
              <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div className="mb-2 sm:mb-0">
                    <h3 className="text-base font-medium text-gray-900 dark:text-white">
                      {request.doctor_name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {request.doctor_speciality || 'Specialty not specified'}
                    </p>
                  </div>
                  <div>
                    {getStatusBadge(request.status)}
                  </div>
                </div>
                
                <div className="mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-3 sm:mb-0">
                    <span className="font-medium">Email:</span> {request.doctor_email}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      onClick={() => navigateToDoctorProfile(request.doctor_id)}
                      variant="secondary"
                      size="sm"
                    >
                      Doctor Profile
                    </Button>
                    
                    {request.status.toLowerCase() === 'pending' && (
                      <Button 
                        onClick={() =>{
                          handleCancelRequest(request.reqPrescription_id)
                        }}
                        variant="danger"
                        size="sm"
                        disabled={deletingId === request.reqPrescription_id}
                      >
                        {deletingId === request.reqPrescription_id ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Canceling...
                          </>
                        ) : 'Cancel Request'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrescriptionRequests;
