import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DoctorService } from '../services/DoctorService'
import { PatientService } from '../services/PatientService'
import { useStores } from '../stores/StoreContext.jsx'

const Doctors = () => {
  const { id: doctorId } = useParams()
  const navigate = useNavigate()
  const { authStore, uiStore } = useStores()
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [showProblemModal, setShowProblemModal] = useState(false)
  const [currentProblem, setCurrentProblem] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Doctors | MediBolt'
  }, [])

  useEffect(() => {
    const run = async () => {
      setLoading(true)
      const res = await DoctorService.listAll()
      if (res.success) {
        const list = Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : [])
        setDoctors(list)
        
        // If doctorId is in URL, select that doctor
        if (doctorId && list.length) {
          const found = list.find(d => d.id === doctorId)
          if (found) {
            setSelected(found)
          } else {
            // If doctor ID not found, select first and update URL
            setSelected(list[0])
            navigate(`/doctors/${list[0].id}`, { replace: true })
          }
        } else if (list.length) {
          // No doctor ID in URL, select first and update URL
          setSelected(list[0])
          navigate(`/doctors/${list[0].id}`, { replace: true })
        }
      } else {
        setError(res.message || 'Failed to load doctors')
      }
      setLoading(false)
    }
    run()
  }, [doctorId, navigate])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return doctors
    return doctors.filter(d => {
      const name = (d.name || '').toLowerCase()
      const spec = (d.specialty || d.speciality || '').toLowerCase()
      const city = (d.city || d.location || '').toLowerCase()
      return name.includes(q) || spec.includes(q) || city.includes(q)
    })
  }, [doctors, query])

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Doctors</h1>
            <a href="/dashboard" className="rounded-md bg-primary-600 px-4 py-2 text-white shadow hover:bg-primary-700">Back to Home</a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="rounded-lg bg-white p-4 shadow dark:bg-gray-800">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search doctors..."
                  className="mb-3 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                {loading ? (
                  <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">Loading doctors...</div>
                ) : error ? (
                  <div className="text-sm text-red-600">{error}</div>
                ) : (
                  <ul className="max-h-[70vh] space-y-2 overflow-auto pr-1">
                    {filtered.map(d => (
                      <li key={d.id}>
                        <button
                          onClick={() => {
                            setSelected(d)
                            navigate(`/doctors/${d.id}`)
                          }}
                          className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                            selected?.id === d.id
                              ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200'
                              : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-800 dark:text-gray-200'
                          }`}
                      >
                        <div className="font-medium">{d.name || 'Doctor'}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{d.specialty || d.speciality || 'Specialty N/A'}</div>
                      </button>
                    </li>
                  ))}
                  {!filtered.length && (
                    <li className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">No doctors found</li>
                  )}
                </ul>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-2">
            <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
              {!selected ? (
                <div className="text-gray-500 dark:text-gray-400">Select a doctor to view details.</div>
              ) : (
                <>
                  <div className="mb-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600/10 font-semibold text-primary-700 dark:bg-primary-400/10 dark:text-primary-200">
                            {(selected.name || 'D').slice(0, 1)}
                          </div>
                          <div>
                            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{selected.name || 'Doctor'}</h2>
                            <div className="mt-0.5 text-xs text-gray-600 dark:text-gray-300">
                              {(selected.specialty || selected.speciality) || 'Specialty not set'}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <div
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${selected.authorized ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:ring-emerald-800' : 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-900/30 dark:text-rose-200 dark:ring-rose-800'}`}
                            title={selected.authorized ? 'Authorized' : 'Not Authorized'}
                          >
                            {selected.authorized ? (
                              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            ) : (
                              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                                <path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                            <span>{selected.authorized ? 'Authorized' : 'Not Authorized'}</span>
                          </div>
                          {selected.license_number && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 dark:bg-gray-800/40 dark:text-gray-200 dark:ring-gray-700">
                              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M5 7h14M5 12h14M5 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              <span>License: {selected.license_number}</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2 text-right">
                        {selected.phone && (
                          <a 
                            href={`tel:${selected.phone}`} 
                            className="flex items-center justify-end gap-1.5 text-xs text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
                          >
                            {selected.phone}
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                          </a>
                        )}
                        {selected.email && (
                          <a 
                            href={`mailto:${selected.email}`} 
                            className="flex items-center justify-end gap-1.5 text-xs text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
                          >
                            {selected.email}
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </a>
                        )}
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              // 1) Must be logged in
                              if (!authStore?.isLoggedIn) {
                                uiStore?.addNotification('Please log in to request a prescription.', 'info')
                                navigate('/login')
                                return
                              }
                              // 2) Must be a patient
                              if ((authStore?.role || authStore?.user?.type) !== 'patient') {
                                uiStore?.addNotification('You must be a patient to request a prescription.', 'error')
                                return
                              }
                              // 3) Open modal to collect current problem
                              setCurrentProblem('')
                              setShowProblemModal(true)
                            }}
                            className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-3 py-1.5 text-xs font-medium text-white shadow hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                            aria-label="Request Prescription"
                            title="Request Prescription"
                          >
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <rect x="4" y="4" width="16" height="16" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
                              <path d="M9 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M12 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Request Prescription</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {false && selected.license_number && (
                      <div className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                        License: <span className="rounded bg-gray-100 px-2 py-0.5 font-mono dark:bg-gray-700">{selected.license_number}</span>
                      </div>
                    )}
                    
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {Number.isFinite(Number(selected.experience_years)) && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-200 dark:ring-indigo-800">
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{selected.experience_years} years experience</span>
                        </span>
                      )}
                      {selected.hospital_id && (
                        <a 
                          href={`/hospitals/${selected.hospital_id}`}
                          className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100 dark:bg-sky-900/30 dark:text-sky-200 dark:ring-sky-800 dark:hover:bg-sky-900/40"
                        >
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M19 10h2l-3-7H6L3 10h2m14 0v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8m14 0H5M9 21v-8m6 0v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>View Hospital</span>
                        </a>
                      )}
                    </div>
                    
                    {selected.bio && (
                      <div className="mt-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">Bio</div>
                        <div className="mt-2 rounded-md bg-gray-50 p-3 text-sm text-gray-700 dark:bg-gray-800/50 dark:text-gray-300">
                          {selected.bio}
                        </div>
                      </div>
                    )}
                  </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
    </div>
    {showProblemModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Describe your current problem</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">This will be sent to the selected doctor.</p>
          <textarea
            value={currentProblem}
            onChange={(e) => setCurrentProblem(e.target.value)}
            rows={5}
            placeholder="Type your current problem..."
            className="mt-3 w-full rounded-md border border-gray-300 p-3 text-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowProblemModal(false)}
              className="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!selected?.id) {
                  uiStore?.addNotification('No doctor selected.', 'error')
                  return
                }
                const text = currentProblem.trim()
                if (!text) {
                  uiStore?.addNotification('Please describe your current problem.', 'error')
                  return
                }
                setSubmitting(true)
                const res = await PatientService.requestPrescription(selected.id, { current_problem: text })
                setSubmitting(false)
                if (res?.success) {
                  uiStore?.addNotification('Request sent to the doctor successfully.', 'success')
                  setShowProblemModal(false)
                  setCurrentProblem('')
                } else {
                  uiStore?.addNotification(res?.message || 'Failed to send request.', 'error')
                }
              }}
              className={`rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-primary-700 ${submitting ? 'opacity-70' : ''}`}
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

export default Doctors
