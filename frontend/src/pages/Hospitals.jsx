import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { HospitalService } from '../services/HospitalService'

const Hospitals = () => {
  const { id: hospitalId } = useParams()
  const navigate = useNavigate()
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [doctors, setDoctors] = useState([])
  const [doctorsLoading, setDoctorsLoading] = useState(false)

  useEffect(() => {
    document.title = 'Hospitals | MediBolt'
  }, [])

  useEffect(() => {
    const run = async () => {
      setLoading(true)
      const res = await HospitalService.listAll()
      if (res.success) {
        const list = Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : [])
        setHospitals(list)
        
        // If hospitalId is in URL, select that hospital
        if (hospitalId && list.length) {
          const found = list.find(h => h.id === hospitalId)
          if (found) {
            setSelected(found)
          } else {
            // If hospital ID not found, select first and update URL
            setSelected(list[0])
            navigate(`/hospitals/${list[0].id}`, { replace: true })
          }
        } else if (list.length) {
          // No hospital ID in URL, select first and update URL
          setSelected(list[0])
          navigate(`/hospitals/${list[0].id}`, { replace: true })
        }
      } else {
        setError(res.message || 'Failed to load hospitals')
      }
      setLoading(false)
    }
    run()
  }, [hospitalId, navigate])

  useEffect(() => {
    const fetchDoctors = async () => {
      if (!selected?.id) { setDoctors([]); return }
      setDoctorsLoading(true)
      const res = await HospitalService.getDoctorsByHospitalId(selected.id)
      if (res.success) {
        const list = Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : [])
        setDoctors(list)
      } else {
        setDoctors([])
      }
      setDoctorsLoading(false)
    }
    fetchDoctors()
  }, [selected?.id])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return hospitals
    return hospitals.filter(h => {
      const name = (h.name || '').toLowerCase()
      const address = (h.address || h.location || h.city || '').toLowerCase()
      const license = (h.license_number || '').toLowerCase()
      return name.includes(q) || address.includes(q) || license.includes(q)
    })
  }, [hospitals, query])

  // parse accreditation (JSON string of array) and coordinates (JSON string)
  const accreditations = useMemo(() => {
    const raw = selected?.accreditation
    if (!raw) return []
    try {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }, [selected?.accreditation])

  const coordinates = useMemo(() => {
    const raw = selected?.coordinates
    if (!raw) return null
    try {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
      const lat = Number(parsed?.lat)
      const lng = Number(parsed?.lng)
      if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng }
      return null
    } catch {
      return null
    }
  }, [selected?.coordinates])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Hospitals</h1>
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
                placeholder="Search hospitals..."
                className="mb-3 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />
              {loading ? (
                <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">Loading hospitals...</div>
              ) : error ? (
                <div className="text-sm text-red-600">{error}</div>
              ) : (
                <ul className="max-h-[70vh] space-y-2 overflow-auto pr-1">
                  {filtered.map(h => (
                    <li key={h.id}>
                      <button
                        onClick={() => {
                          setSelected(h)
                          navigate(`/hospitals/${h.id}`)
                        }}
                        className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                          selected?.id === h.id
                            ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-800 dark:text-gray-200'
                        }`}
                      >
                        <div className="font-medium">{h.name || 'Unnamed Hospital'}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{h.address || 'Unknown location'}</div>
                      </button>
                    </li>
                  ))}
                  {!filtered.length && (
                    <li className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">No hospitals found</li>
                  )}
                </ul>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-2">
            <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
              {!selected ? (
                <div className="text-gray-500 dark:text-gray-400">Select a hospital to view details.</div>
              ) : (
                <>
                  <div className="mb-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{selected.name || 'Hospital'}</h2>
                        <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                          {(selected.address || 'No address provided')}
                        </div>
                        {selected.established_year && (
                          <div className="mt-2 inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/40 dark:text-primary-200">
                            Established {selected.established_year}
                          </div>
                        )}
                      </div>
                      <div className="text-right space-y-1">
                        {selected.website && (
                          <a
                            href={selected.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-end gap-1.5 text-sm font-medium text-primary-600 hover:underline dark:text-primary-300"
                          >
                            <span>Visit Website</span>
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </a>
                        )}
                        {selected.phone && (
                          <a 
                            href={`tel:${selected.phone}`} 
                            className="flex items-center justify-end gap-1.5 text-xs text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
                          >
                            {selected.phone}
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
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
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                    {selected.license_number && (
                      <div className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                        License: <span className="rounded bg-gray-100 px-2 py-0.5 font-mono dark:bg-gray-700">{selected.license_number}</span>
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                          selected.pharmacy_available
                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:ring-emerald-800'
                            : 'bg-gray-50 text-gray-600 ring-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700'
                        }`}
                        title={`Pharmacy ${selected.pharmacy_available ? 'Available' : 'Not Available'}`}
                      >
                        {/* Capsule icon */}
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M7 7l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          <rect x="3" y="3" width="10" height="10" rx="5" stroke="currentColor" strokeWidth="2"/>
                          <rect x="11" y="11" width="10" height="10" rx="5" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        <span>Pharmacy {selected.pharmacy_available ? 'Available' : 'N/A'}</span>
                      </span>

                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                          selected.lab_services
                            ? 'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-900/30 dark:text-sky-200 dark:ring-sky-800'
                            : 'bg-gray-50 text-gray-600 ring-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700'
                        }`}
                        title={`Lab Services ${selected.lab_services ? 'Available' : 'Not Available'}`}
                      >
                        {/* Flask icon */}
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M9 3h6M10 3v5l-4.5 7.5A3 3 0 0 0 8 20h8a3 3 0 0 0 2.5-4.5L14 8V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Lab Services {selected.lab_services ? 'Available' : 'N/A'}</span>
                      </span>

                      {coordinates && (
                        <a
                          href={`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-200 dark:ring-indigo-800 dark:hover:bg-indigo-900/40"
                          title="Open in Google Maps"
                        >
                          {/* Map pin icon */}
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                          <span>View on Maps</span>
                        </a>
                      )}
                    </div>
                    {!!accreditations.length && (
                      <div className="mt-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">Accreditation</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {accreditations.map((a, i) => (
                            <span key={i} className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                              <span className="font-medium">{a.body || 'Body'}</span>
                              {a.valid_until && (
                                <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                  until {new Date(a.valid_until).toLocaleDateString()}
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selected.created_at && (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Created: {new Date(selected.created_at).toLocaleString()}
                        </div>
                      )}
                      {selected.updated_at && (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Updated: {new Date(selected.updated_at).toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Doctors</h3>
                    {doctorsLoading ? (
                      <div className="text-sm text-gray-500 dark:text-gray-400">Loading doctors...</div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {doctors.map(d => (
                          <div key={d.id} className="group rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-600/10 text-sm font-semibold text-primary-700 ring-1 ring-primary-500/20 dark:bg-primary-400/10 dark:text-primary-200">
                                  {(d.name || 'D').slice(0, 1)}
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">{d.name || 'Doctor'}</div>
                                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                      <path d="M12 2v3m0 14v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M2 12h3m14 0h3M6.34 17.66l2.12-2.12m6.08-6.08l2.12-2.12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span>{d.speciality || 'Specialty N/A'}</span>
                                  </div>
                                  {d.email && (
                                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                      </svg>
                                      <span>{d.email}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div
                                className={`${d.authorized ? 'bg-emerald-50 text-emerald-700 ring-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200 dark:ring-emerald-700/60' : 'bg-rose-50 text-rose-700 ring-rose-300 dark:bg-rose-900/40 dark:text-rose-200 dark:ring-rose-700/60'} inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ring-2 shadow-sm`}
                                title={d.authorized ? 'Authorized' : 'Not Authorized'}
                                aria-label={d.authorized ? 'Authorized doctor' : 'Not authorized doctor'}
                              >
                                {d.authorized ? (
                                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                ) : (
                                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                                    <path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                )}
                                <span className="text-[11px] font-medium">{d.authorized ? 'Authorized' : 'Not Authorized'}</span>
                              </div>
                            </div>
                            <div className="mt-3 h-px w-full bg-gray-100 dark:bg-gray-700/60" />
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {d.license_number && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] text-gray-700 ring-1 ring-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:ring-gray-600">
                                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M5 7h14M5 12h14M5 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                  <span>License: {d.license_number}</span>
                                </span>
                              )}
                              {Number.isFinite(Number(d.experience_years)) && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-200 dark:ring-indigo-800">
                                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                  <span>{Number(d.experience_years)} yrs exp</span>
                                </span>
                              )}
                            </div>
                            <div className="mt-3">
                              <a
                                href={`/doctors/${d.id}`}
                                className="inline-flex items-center gap-2 rounded-md border border-primary-200 bg-white px-3 py-1.5 text-xs font-medium text-primary-700 shadow-sm hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-primary-900/40 dark:bg-gray-900 dark:text-primary-200 dark:hover:bg-primary-900/20 dark:focus:ring-offset-gray-800"
                                aria-label="View Doctor Profile"
                                title="View Profile"
                              >
                                <span>View Profile</span>
                                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        ))}
                        {!doctors.length && (
                          <div className="text-sm text-gray-500 dark:text-gray-400">No doctors found for this hospital.</div>
                        )}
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
  )
}

export default Hospitals
