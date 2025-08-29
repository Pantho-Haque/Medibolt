import React, { useState, useEffect } from 'react';
import { PatientService } from '../../services/PatientService';
import { useStores } from '../../stores/StoreContext';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingToRecords, setAddingToRecords] = useState(null);
  const { uiStore } = useStores();

  useEffect(() => {
    document.title = 'Prescriptions | MediBolt';
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    setLoading(true);
    try {
      const response = await PatientService.getPrescriptions();
      if (response.status === 'success' || response.success) {
        // Handle both API response formats
        const data = Array.isArray(response.data) 
          ? response.data 
          : (Array.isArray(response.data?.data) ? response.data.data : []);
        setPrescriptions(data);
      } else {
        setError(response.message || 'Failed to fetch prescriptions');
        uiStore?.addNotification('Failed to fetch prescriptions', 'error');
      }
    } catch (err) {
      setError('An error occurred while fetching prescriptions');
      uiStore?.addNotification('An error occurred while fetching prescriptions', 'error');
    } finally {
      setLoading(false);
    }
  };

  // removed filteredPrescriptions helper — using prescriptions directly

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  const handleAddToMedicalRecords = async (prescriptionId) => {
    setAddingToRecords(prescriptionId);
    try {
      const response = await PatientService.addPrescriptionToRecords(prescriptionId);
      if (response.success || response.status === 'success') {
        uiStore?.addNotification('Prescription added to medical records successfully', 'success');
        // Update the prescription in the UI to show it's been added to records
        setPrescriptions(prescriptions.map(p => 
          p.id === prescriptionId ? {...p, addedToRecords: true} : p
        ));
      } else {
        uiStore?.addNotification(response.message || 'Failed to add prescription to medical records', 'error');
      }
    } catch (err) {
      uiStore?.addNotification('An error occurred while adding to medical records', 'error');
    } finally {
      setAddingToRecords(null);
    }
  };

  const humanFileSize = (size) => {
    const n = parseInt(size, 10);
    if (Number.isNaN(n)) return null;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / 1024 / 1024).toFixed(1)} MB`;
  };

  const getFileInfo = (p) => {
    const url = p?.file_link || '';
    const fromUrl = url.split('?')[0].split('#')[0].split('/').pop() || '';
    const name = p?.file_name || fromUrl;
    const ext = (name.split('.').pop() || '').toLowerCase();
    const mime = String(p?.file_type || '').toLowerCase();
    const imageExts = ['png','jpg','jpeg','gif','webp','bmp','svg','heic','heif'];
    const isImage = mime.startsWith('image/') || imageExts.includes(ext);
    const isPdf = mime === 'application/pdf' || ext === 'pdf';
    let kind = 'document';
    if (isImage) kind = 'image';
    else if (isPdf) kind = 'pdf';
    else if (['doc','docx','rtf','odt'].includes(ext)) kind = 'doc';
    else if (['xls','xlsx','ods','csv'].includes(ext)) kind = 'sheet';
    else if (['ppt','pptx','odp'].includes(ext)) kind = 'slides';
    else if (['zip','rar','7z','tar','gz'].includes(ext)) kind = 'archive';
    else if (['mp3','wav','m4a','flac','ogg'].includes(ext)) kind = 'audio';
    else if (['mp4','mov','avi','mkv','webm'].includes(ext)) kind = 'video';
    else if (['json','xml','html','txt','md'].includes(ext)) kind = 'text';
    return { name, ext, mime, isImage, isPdf, kind };
  };


  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Prescriptions</h1>
        
        <div className="mt-3 flex space-x-2 sm:mt-0">
          <button
            onClick={fetchPrescriptions}
            className="rounded-md bg-primary-600 hover:bg-primary-700 px-3 py-1.5 text-sm font-medium text-white flex items-center gap-2"
            title="Refresh"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600 dark:border-gray-700 dark:border-t-primary-500"></div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">Loading prescriptions...</p>
          </div>
        </div>
      ) : error ? (
        <div className="rounded-lg bg-red-50 p-4 text-red-800 dark:bg-red-900/30 dark:text-red-300">
          <div className="flex">
            <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div className="ml-3">
              <h3 className="text-sm font-medium">Error</h3>
              <div className="mt-1 text-sm">{error}</div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={fetchPrescriptions}
                  className="rounded-md bg-red-50 px-2 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100 dark:bg-red-900/40 dark:text-red-300 dark:hover:bg-red-900/60"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : prescriptions.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-800">
          <svg className="mb-3 h-12 w-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mb-1 text-lg font-medium text-gray-900 dark:text-white">No prescriptions found</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            You don't have any prescriptions yet.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {prescriptions.map((prescription) => (
            <div key={prescription.id} className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-800/60">
              {/* Left: thumbnail / file type preview */}
              <div className="w-20 h-20 shrink-0 overflow-hidden rounded-md ring-1 ring-gray-200 dark:ring-gray-700 bg-gray-50 dark:bg-gray-700 flex items-center justify-center">
                {(() => { const info = getFileInfo(prescription); return (
                  info.isImage ? (
                    <img src={prescription.file_link} alt="Attachment" className="h-full w-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/120x120?text=IMG'; }} />
                  ) : info.isPdf ? (
                    <div className="flex h-full w-full items-center justify-center text-red-600 dark:text-red-400">
                      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 4v16m-6-8h12M7 20h10a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded bg-white text-gray-700 shadow ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700">{(info.ext || 'file').toUpperCase()}</div>
                    </div>
                  )
                ); })()}
              </div>

              {/* Middle: details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="truncate font-semibold text-gray-900 dark:text-white">{prescription.title || 'Prescription'}</h3>
                  </div>
                </div>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Issued: {formatDate(prescription.issue_date || prescription.created_at)}</p>

                {prescription.description && (
                  <p className="mt-2 line-clamp-2 text-sm text-gray-700 dark:text-gray-200">{prescription.description}</p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 ring-1 ring-inset ring-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:ring-gray-600">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {formatDate(prescription.created_at)}
                  </span>
                  {prescription.file_name && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 ring-1 ring-inset ring-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:ring-gray-600">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                      {prescription.file_name}
                    </span>
                  )}
                  {humanFileSize(prescription.file_size) && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 ring-1 ring-inset ring-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:ring-gray-600">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
                      {humanFileSize(prescription.file_size)}
                    </span>
                  )}
                </div>
              </div>

              {/* Right: actions */}
              <div className="mt-2 flex w-full shrink-0 flex-col gap-2 sm:mt-0 sm:w-auto sm:flex-row sm:items-center">
                <a href={prescription.file_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  Open
                </a>
                <button 
                  onClick={() => handleAddToMedicalRecords(prescription.id)}
                  disabled={addingToRecords === prescription.id || prescription.addedToRecords}
                  className={`inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm font-medium ${prescription.addedToRecords ? 
                    'border-gray-300 bg-gray-100 text-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-400' : 
                    'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'}`}
                  title={prescription.addedToRecords ? "Already added to Medical Records" : "Add to Medical Records"}
                >
                  {addingToRecords === prescription.id ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-1.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Adding...
                    </>
                  ) : prescription.addedToRecords ? (
                    <>
                      <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Added to Records
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Add to Medical Records
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
