import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';
import { HospitalService } from '../../services/HospitalService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
// Custom date formatter
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid date';
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    return `${month} ${day}, ${year} ${hours}:${minutes} ${ampm}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
};

const HospitalDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const { user } = authStore;
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [statistics, setStatistics] = useState({
    totalDoctors: 0,
    authorizedDoctors: 0,
    pendingDoctors: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  useEffect(() => {
    document.title = 'Hospital Dashboard | MediBolt';
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      // Get all doctors for this hospital
      const hospitalId = user?.id; // Assuming the hospital ID is in the user object
      const doctorsResponse = await HospitalService.getDoctorsByHospitalId(hospitalId);
      const doctorsList = doctorsResponse.data.data || [];
      
      setDoctors(doctorsList);
      setStatistics({
        totalDoctors: doctorsList.length,
        authorizedDoctors: doctorsList.filter(doctor => doctor.authorized).length,
        pendingDoctors: doctorsList.filter(doctor => !doctor.authorized).length
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reuse the formatDate function from above

  const closeModal = () => {
    setSelectedDoctor(null);
  };

  const handleAuthorizeDoctor = async (doctorId) => {
    try {
      await HospitalService.authorizeDoctor(doctorId);
      // Reload data after authorization
      loadDashboardData();
    } catch (error) {
      console.error('Error authorizing doctor:', error);
    }
  };

  const statisticsView = [
    {
      label: 'Total Doctors',
      value: statistics.totalDoctors,
      icon: '👨‍⚕️',
      color: 'blue',
    },
    {
      label: 'Authorized Doctors',
      value: statistics.authorizedDoctors,
      icon: '✅',
      color: 'green',
    },
    {
      label: 'Pending Authorization',
      value: statistics.pendingDoctors,
      icon: '⏳',
      color: 'yellow',
    },
  ];

  // Fixed palette to avoid dynamic class names being purged by Tailwind
  const palette = {
    green: {
      card: 'from-green-50 to-green-100 dark:from-green-900 dark:to-green-800',
      icon: 'from-green-500 to-green-600',
      footerBg: 'bg-green-100 dark:bg-green-800',
      text: 'text-green-600 dark:text-green-200',
      hoverText: 'hover:text-green-800 dark:hover:text-green-100',
    },
    yellow: {
      card: 'from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800',
      icon: 'from-yellow-500 to-yellow-600',
      footerBg: 'bg-yellow-100 dark:bg-yellow-800',
      text: 'text-yellow-600 dark:text-yellow-200',
      hoverText: 'hover:text-yellow-800 dark:hover:text-yellow-100',
    },
    blue: {
      card: 'from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800',
      icon: 'from-blue-500 to-blue-600',
      footerBg: 'bg-blue-100 dark:bg-blue-800',
      text: 'text-blue-600 dark:text-blue-200',
      hoverText: 'hover:text-blue-800 dark:hover:text-blue-100',
    },
    red: {
      card: 'from-red-50 to-red-100 dark:from-red-900 dark:to-red-800',
      icon: 'from-red-500 to-red-600',
      footerBg: 'bg-red-100 dark:bg-red-800',
      text: 'text-red-600 dark:text-red-200',
      hoverText: 'hover:text-red-800 dark:hover:text-red-100',
    },
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const openModal = (doctor) => {
    setSelectedDoctor(doctor);
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow mx-auto rounded-lg">
      {/* Doctor Details Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75 dark:bg-gray-900 dark:opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                  Doctor Details
                </h3>
                <div className="mt-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">{selectedDoctor.name || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">{selectedDoctor.email || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Speciality</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">{selectedDoctor.speciality || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">License Number</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">{selectedDoctor.license_number || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Experience</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {selectedDoctor.experience_years ? `${selectedDoctor.experience_years} years` : 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">{selectedDoctor.phone || 'N/A'}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Bio</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white whitespace-pre-line">
                        {selectedDoctor.bio || 'No bio available'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</p>
                      <span className={`mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        selectedDoctor.authorized 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {selectedDoctor.authorized ? 'Authorized' : 'Pending Authorization'}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Member Since</p>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {formatDate(selectedDoctor.created_at)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                {!selectedDoctor.authorized && (
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => {
                      handleAuthorizeDoctor(selectedDoctor.id);
                      closeModal();
                    }}
                  >
                    Authorize Doctor
                  </button>
                )}
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-600 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Hospital Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-8 sm:px-6 rounded-t-lg">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          <div className="flex-shrink-0 mb-4 md:mb-0">
            <div className="h-24 w-24 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold shadow-lg border-4 border-white">
              {user?.name ? user.name.charAt(0) : 'H'}
            </div>
          </div>
          <div className="md:ml-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-baseline md:space-x-4">
              <h2 className="text-2xl font-bold text-white">
                {user?.name || 'Hospital'}
              </h2>
              <span className="text-blue-100 text-sm">
                License: {user?.license_number || 'N/A'}
              </span>
            </div>
            <p className="text-blue-100 mt-1">
              {user?.address || 'Address not available'}
            </p>
            {user?.website && (
              <a 
                href={user.website.startsWith('http') ? user.website : `https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-100 hover:text-white text-sm flex items-center mt-1"
              >
                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                </svg>
                {user.website}
              </a>
            )}
            <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-200 text-blue-800">
                {statistics.totalDoctors} Doctors
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-200 text-indigo-800">
                Established: {user?.established_year || 'N/A'}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-indigo-800">
                Member since {formatDate(user?.created_at)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hospital Profile Details */}
      <div className="px-4 py-5 sm:p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-gray-500 dark:text-gray-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                  <a href={`mailto:${user?.email}`} className="text-sm text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                    {user?.email || 'N/A'}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-gray-500 dark:text-gray-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                  <a href={`tel:${user?.phone?.replace(/\D/g, '')}`} className="text-sm text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                    {user?.phone || 'N/A'}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-gray-500 dark:text-gray-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Address</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {user?.address || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Hospital Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">License Number</p>
                  <p className="text-sm text-gray-900 dark:text-white">{user?.license_number || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Established</p>
                  <p className="text-sm text-gray-900 dark:text-white">{user?.established_year || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pharmacy</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {user?.pharmacy_available ? 'Available' : 'Not Available'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Lab Services</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {user?.lab_services ? 'Available' : 'Not Available'}
                  </p>
                </div>
              </div>
            </div>

            {user?.accreditation && (
              <div>
                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Accreditation</h4>
                <div className="space-y-2">
                  {JSON.parse(user.accreditation).map((acc, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-900 dark:text-white">
                      <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                      {acc.body} (Valid until: {new Date(acc.valid_until).toLocaleDateString()})
                    </div>
                  ))}
                </div>
              </div>
            )}

            {user?.coordinates && (
              <div>
                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Location</h4>
                <a 
                  href={`https://www.google.com/maps?q=${JSON.parse(user.coordinates).lat},${JSON.parse(user.coordinates).lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
                >
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  View on Map
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Dashboard Overview
        </h3>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {statisticsView.map((statistic, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${
                palette[statistic.color].card
              } overflow-hidden shadow rounded-lg transform transition-all duration-300 hover:scale-105`}
            >
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div
                    className={`flex-shrink-0 bg-gradient-to-r ${
                      palette[statistic.color].icon
                    } rounded-md p-3 shadow-md`}
                  >
                    <div className="h-6 w-6 text-white flex items-center justify-center">
                      {statistic.icon}
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dt className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                      {statistic.label}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                        {statistic.value}
                      </div>
                      {statistic.value > 0 &&
                        statistic.label === 'Pending Authorization' && (
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            Needs attention
                          </span>
                        )}
                    </dd>
                  </div>
                </div>
              </div>
              <div
                className={`${
                  palette[statistic.color].footerBg
                } px-4 py-2 text-center`}
              >
                <Link
                  to={`/hospitals/${user?.id}`}
                  className={`text-sm font-medium ${
                    palette[statistic.color].text
                  } ${palette[statistic.color].hoverText}`}
                >
                  View all doctors
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Doctors */}
      <div className="px-4 py-5 sm:p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Recent Doctors
          </h3>
          <Link
            to={`/hospitals/${user?.id}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View all
          </Link>
        </div>

        {doctors.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No doctors found for this hospital.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >
                    Speciality
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                {doctors.slice(0, 5).map((doctor) => (
                  <tr key={doctor.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300">
                          {doctor.name ? doctor.name.charAt(0) : 'D'}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {doctor.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {doctor.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {doctor.speciality || 'Not specified'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          doctor.authorized
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        }`}
                      >
                        {doctor.authorized ? 'Authorized' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {!doctor.authorized && (
                        <button
                          onClick={() => handleAuthorizeDoctor(doctor.id)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                        >
                          Authorize
                        </button>
                      )}
                      <button
                        onClick={() => openModal(doctor)}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
});

export default HospitalDashboard;
