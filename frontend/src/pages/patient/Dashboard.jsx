import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { useStores } from "../../stores/StoreContext.jsx";
import { PatientService } from "../../services/PatientService";
import PrescriptionRequests from "../../components/pages/PrescriptionRequests";

const PatientDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const { user } = authStore;
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [diagnostics, setDiagnostics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "Patient Dashboard | MediBolt";
    loadMedicalRecords();
  }, []);

  const loadMedicalRecords = async () => {
    setIsLoading(true);
    try {
      const response = await PatientService.getMedicalRecords();

      if (response.success) {
        if (response.data && response.data.data) {
          setMedicalRecords(response.data.data);
        } else if (Array.isArray(response.data)) {
          setMedicalRecords(response.data);
        } else {
          setMedicalRecords([]);
        }
      } else {
        uiStore.addNotification(
          response.message || "Failed to load medical records",
          "error"
        );
      }
    } catch (error) {
      console.log(error);
      uiStore.addNotification(
        "An error occurred while loading medical records",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Function to format date in a readable format
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Compute age from date of birth
  const getAge = (dateString) => {
    if (!dateString) return "—";
    const dob = new Date(dateString);
    const diff = Date.now() - dob.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  };

  const tabs = [
    {
      name: "Medical Records",
      count: medicalRecords.length,
      svg: (
        <svg
          className="h-6 w-6 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      name: "Prescriptions",
      count: prescriptions.length,
      svg: (
        <svg
          className="h-6 w-6 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
    // {
    //   name: "Diagnostics",
    //   count: diagnostics.length,
    //   svg: (
    //     <svg
    //       className="h-6 w-6 text-white"
    //       xmlns="http://www.w3.org/2000/svg"
    //       fill="none"
    //       viewBox="0 0 24 24"
    //       stroke="currentColor"
    //     >
    //       <path
    //         strokeLinecap="round"
    //         strokeLinejoin="round"
    //         strokeWidth={2}
    //         d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    //       />
    //     </svg>
    //   ),
    // },
  ];
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Patient Dashboard
      </h2>

      {/* Profile Hero */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center text-3xl font-semibold">
              {user?.name?.charAt(0) || "P"}
            </div>
            <div>
              <div className="text-2xl font-semibold">{user?.name || "Patient"}</div>
              <div className="text-white/90">{user?.email}</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm">
                  Age: {getAge(user?.date_of_birth)}
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm capitalize">
                  {user?.gender || "—"}
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm">
                  Blood: {user?.blood_group || "—"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="text-white/90">{user?.phone}</div>
            <div className="text-white/80 max-w-md truncate">{user?.address}</div>
            <div className="mt-2 flex gap-3">
              <Link
                to="/patient/medical-records"
                className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-white/90 shadow"
              >
                View Medical Records
              </Link>
            </div>
          </div>
        </div>

        {/* Health quick facts */}
        <div className="mt-6 flex flex-wrap gap-2">
          {user?.allergies && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              Allergies: {user.allergies}
            </span>
          )}
          {user?.chronic_conditions && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              Chronic: {user.chronic_conditions}
            </span>
          )}
          {user?.current_medications && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              Meds: {user.current_medications}
            </span>
          )}
          {user?.insurance_info && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              Insurance: {user.insurance_info}
            </span>
          )}
        </div>
      </div>

      {/* Summary Cards (kept) */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        {tabs.map((tab,i) => (
          <div key={i} className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                  {tab.svg}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                      {tab.name}
                    </dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900 dark:text-white">
                        {tab.count}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PrescriptionRequests />
        {/* TODO: List of Requested prescriptions */}
      {/* Recent Medical Records */}
      {/* <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
            Recent Medical Records
          </h3>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <svg
                className="animate-spin h-8 w-8 text-primary-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
          ) : medicalRecords.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      Type
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      Title
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      Description
                    </th>
                    <th scope="col" className="relative px-6 py-3">
                      <span className="sr-only">View</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {medicalRecords.map((record, index) => (
                    <tr key={record.id || index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {record.issue_date
                          ? new Date(record.issue_date).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {record.record_type || "Unknown"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {record.title || "Untitled"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {record.description || "No description"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {record.file_link ? (
                          <a
                            href={record.file_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            View
                            <span className="sr-only">
                              , {record.title || "record"}
                            </span>
                          </a>
                        ) : (
                          <span className="text-gray-400">No file</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No medical records found
            </div>
          )}
        </div>
      </div> */}
    </div>
  );
});

export default PatientDashboard;
