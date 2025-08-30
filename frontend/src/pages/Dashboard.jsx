import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../stores/StoreContext.jsx';

const Dashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const { user,role , isLoggedIn} = authStore;
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Dashboard | MediBolt';
  }, []);
  
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 pb-32 pt-12">
        <div className="absolute inset-0 overflow-hidden">
          <svg
            className="absolute bottom-0 left-0 right-0 transform translate-y-1/2"
            viewBox="0 0 1440 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillOpacity="0.07"
              fill="currentColor"
              d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
            <path
              fillOpacity="0.05"
              fill="currentColor"
              d="M0,96L48,128C96,160,192,224,288,240C384,256,480,224,576,213.3C672,203,768,213,864,202.7C960,192,1056,160,1152,128C1248,96,1344,64,1392,48L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {isLoggedIn ? (
            <div className="absolute right-4 top-4 sm:right-6 lg:right-8">
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate(`/${role.toLowerCase()}/dashboard`)}
                  className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-primary-700 shadow-sm hover:bg-primary-50"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => {
                    authStore.logout();
                    navigate('/login');
                  }}
                  className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute right-4 top-4 sm:right-6 lg:right-8">
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-primary-700 shadow-sm hover:bg-primary-50"
              >
                Login
              </button>
            </div>
          )}
          <div className="pt-10 text-center sm:pt-16">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              MediBolt
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-primary-100">
              Secure, transparent, and accessible healthcare records on blockchain
            </p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="relative z-10 mx-auto -mt-32 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white shadow-xl dark:bg-gray-800">
          <div className="px-5 py-6 sm:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Find Healthcare Services
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Search for doctors or hospitals in your area
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 md:max-w-3xl mx-auto items-stretch">
              {/* Doctor Search */}
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-700 h-full text-center">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Find a Doctor
                </h3>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => navigate('/doctors')}
                    className="group relative mx-auto w-full sm:w-auto rounded-2xl p-[2px] bg-gradient-to-r from-primary-500 via-fuchsia-500 to-primary-700 shadow-lg transition-all hover:shadow-primary-500/30 focus:outline-none"
                  >
                    <div className="relative flex items-center justify-between rounded-2xl bg-white/90 px-5 py-4 backdrop-blur dark:bg-gray-800/90">
                      <div className="flex items-center">
                        <div className="mr-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-inner">
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7a4 4 0 118 0v4h1a3 3 0 013 3v2a3 3 0 01-3 3H7a3 3 0 01-3-3v-2a3 3 0 013-3h1V7z" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-base font-semibold text-gray-900 dark:text-white">Explore Doctors</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Find specialists by name, specialty, or location</div>
                        </div>
                      </div>
                      <div className="ml-4 flex items-center text-primary-700 transition group-hover:translate-x-0.5 dark:text-primary-300">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur transition-opacity duration-300 group-hover:opacity-20" style={{background: 'radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.6), transparent 40%)'}} />
                    </div>
                  </button>
                </div>
              </div>

              {/* Hospital Search */}
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-700 h-full text-center">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Find a Hospital
                </h3>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => navigate('/hospitals')}
                    className="group relative mx-auto w-full sm:w-auto rounded-2xl p-[2px] bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 shadow-lg transition-all hover:shadow-emerald-500/30 focus:outline-none"
                  >
                    <div className="relative flex items-center justify-between rounded-2xl bg-white/90 px-5 py-4 backdrop-blur dark:bg-gray-800/90">
                      <div className="flex items-center">
                        <div className="mr-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 text-white shadow-inner">
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3m-1 4v5a1 1 0 01-1 1h-4v-4H9v4H5a1 1 0 01-1-1v-5" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-base font-semibold text-gray-900 dark:text-white">Explore Hospitals</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Browse institutions and view affiliated doctors</div>
                        </div>
                      </div>
                      <div className="ml-4 flex items-center text-emerald-700 transition group-hover:translate-x-0.5 dark:text-emerald-300">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur transition-opacity duration-300 group-hover:opacity-20" style={{background: 'radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.6), transparent 40%)'}} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Why Choose MediBolt?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            Our platform offers secure, transparent healthcare record management
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Feature 1 */}
          <div className="flex flex-col rounded-lg bg-white p-6 text-center shadow-lg dark:bg-gray-800">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary-100 text-primary-600 dark:bg-primary-800 dark:text-primary-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Secure Records</h3>
            <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
              Your medical records are secured with blockchain technology and encryption
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col rounded-lg bg-white p-6 text-center shadow-lg dark:bg-gray-800">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary-100 text-primary-600 dark:bg-primary-800 dark:text-primary-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Easy Access</h3>
            <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
              Access your medical history anytime, anywhere with proper authorization
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col rounded-lg bg-white p-6 text-center shadow-lg dark:bg-gray-800">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary-100 text-primary-600 dark:bg-primary-800 dark:text-primary-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Trusted Network</h3>
            <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
              Connect with verified healthcare providers and institutions
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-primary-800 py-12 dark:bg-primary-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div>
              <div className="text-4xl font-extrabold text-white">5000+</div>
              <div className="mt-2 text-lg font-medium text-primary-100">Patients</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">1200+</div>
              <div className="mt-2 text-lg font-medium text-primary-100">Doctors</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">300+</div>
              <div className="mt-2 text-lg font-medium text-primary-100">Hospitals</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">50K+</div>
              <div className="mt-2 text-lg font-medium text-primary-100">Records</div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            How MediBolt Works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            Simple, secure, and transparent healthcare record management
          </p>
        </div>

        <div className="mt-12">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white">
                1
              </div>
              <div className="ml-16">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Create an Account</h3>
                <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                  Register as a patient, doctor, or hospital administrator
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white">
                2
              </div>
              <div className="ml-16">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Connect with Providers</h3>
                <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                  Link your account with your healthcare providers
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white">
                3
              </div>
              <div className="ml-16">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Access Your Records</h3>
                <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                  Securely view and share your medical history
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-700 dark:bg-primary-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="lg:flex lg:items-center lg:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="block">Ready to get started?</span>
              <span className="block text-primary-200">Join MediBolt today.</span>
            </h2>
            <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
              {isLoggedIn ? (
                <div className="inline-flex items-center rounded-md bg-primary-100 px-5 py-3 text-base font-medium text-primary-800 shadow-md hover:bg-primary-200 transition-colors duration-200">
                  <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="mr-1">Welcome back,</span>
                  <span className="font-semibold">{user?.name}</span>
                </div>
              ) : (
                <>
                  <div className="inline-flex rounded-md shadow">
                    <a
                      href="/register"
                      className="inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-primary-600 hover:bg-primary-50"
                    >
                      Register Now
                    </a>
                  </div>
                  <div className="ml-3 inline-flex rounded-md shadow">
                    <a
                      href="/login"
                      className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary-100 px-5 py-3 text-base font-medium text-primary-700 hover:bg-primary-200"
                    >
                      Login
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Dashboard;
