import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { useStores } from "../../stores/StoreContext.jsx";
import { DoctorService } from "../../services/DoctorService";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

const DoctorDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const { user } = authStore;
  const [stats, setStats] = useState({
    totalPrescriptions: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    rejectedRequests: 0,
  });

  useEffect(() => {
    document.title = "Doctor Dashboard | MediBolt";
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const prescriptions = await DoctorService.getPrescriptions();
      const requests = await DoctorService.getPrescriptionRequests();
      setStats({
        totalPrescriptions: prescriptions.data.data.length,
        pendingRequests: requests.data.data.filter(
          (request) => request.status === "pending"
        ).length,
        approvedRequests: requests.data.data.filter(
          (request) => request.status === "approved"
        ).length,
        rejectedRequests: requests.data.data.filter(
          (request) => request.status === "rejected"
        ).length,
      });
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
  };
  // Format date to be more readable
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const statisticsView = [
    {
      label: "Total Prescriptions",
      value: stats.totalPrescriptions,
      icon: "💊",
      color: "green",
    },
    {
      label: "Pending Requests",
      value: stats.pendingRequests,
      icon: "📋",
      color: "yellow",
    },
    {
      label: "Approved Requests",
      value: stats.approvedRequests,
      icon: "✅",
      color: "blue",
    },
    {
      label: "Rejected Requests",
      value: stats.rejectedRequests,
      icon: "❌",
      color: "red",
    },
  ];

  // Fixed palette to avoid dynamic class names being purged by Tailwind
  const palette = {
    green: {
      card: "from-green-50 to-green-100 dark:from-green-900 dark:to-green-800",
      icon: "from-green-500 to-green-600",
      footerBg: "bg-green-100 dark:bg-green-800",
      text: "text-green-600 dark:text-green-200",
      hoverText: "hover:text-green-800 dark:hover:text-green-100",
    },
    yellow: {
      card: "from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800",
      icon: "from-yellow-500 to-yellow-600",
      footerBg: "bg-yellow-100 dark:bg-yellow-800",
      text: "text-yellow-600 dark:text-yellow-200",
      hoverText: "hover:text-yellow-800 dark:hover:text-yellow-100",
    },
    blue: {
      card: "from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800",
      icon: "from-blue-500 to-blue-600",
      footerBg: "bg-blue-100 dark:bg-blue-800",
      text: "text-blue-600 dark:text-blue-200",
      hoverText: "hover:text-blue-800 dark:hover:text-blue-100",
    },
    red: {
      card: "from-red-50 to-red-100 dark:from-red-900 dark:to-red-800",
      icon: "from-red-500 to-red-600",
      footerBg: "bg-red-100 dark:bg-red-800",
      text: "text-red-600 dark:text-red-200",
      hoverText: "hover:text-red-800 dark:hover:text-red-100",
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow mx-auto rounded-lg">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-8 sm:px-6 rounded-t-lg">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          <div className="flex-shrink-0 mb-4 md:mb-0">
            <div className="h-24 w-24 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold shadow-lg border-4 border-white">
              {user?.name ? user.name.charAt(0) : "D"}
            </div>
          </div>
          <div className="md:ml-6 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">
              {user?.name || "Doctor"}
            </h2>
            <p className="text-blue-100">
              {user?.speciality || "Medical Professional"} • License #
              {user?.license_number || "N/A"}
            </p>
            <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-200 text-blue-800">
                {user?.experience_years || "0"} Years Experience
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-200 text-indigo-800">
                {user?.authorized ? "Authorized" : "Authorization Pending"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Doctor Profile Details */}
      <div className="px-4 py-5 sm:p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Personal Information
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                  Email
                </label>
                <div className="mt-1 text-sm text-gray-900 dark:text-white flex items-center">
                  <svg
                    className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {user?.email || "N/A"}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                  Phone
                </label>
                <div className="mt-1 text-sm text-gray-900 dark:text-white flex items-center">
                  <svg
                    className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  {user?.phone || "N/A"}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Professional Details
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                  Member Since
                </label>
                <div className="mt-1 text-sm text-gray-900 dark:text-white">
                  {formatDate(user?.created_at)}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                  Bio
                </label>
                <div className="mt-1 text-sm text-gray-900 dark:text-white italic">
                  "{user?.bio || "No bio available"}"
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Dashboard Overview
        </h3>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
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
                        statistic.label === "Pending Requests" && (
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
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
                <a
                  href={
                    statistic.label === "Approved Requests" ||
                    statistic.label === "Total Prescriptions"
                      ? "/doctor/prescriptions"
                      : "/doctor/prescription-requests"
                  }
                  className={`text-sm font-medium ${
                    palette[statistic.color].text
                  } ${palette[statistic.color].hoverText}`}
                >
                  View all {statistic.label.toLowerCase()}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default DoctorDashboard;
