import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../stores/StoreContext.jsx';

// Top-level components to avoid remounting on each render
const RoleSelector = ({ type, onSelect }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
    {['patient', 'doctor', 'hospital'].map((role) => (
      <div
        key={role}
        onClick={() => onSelect(role)}
        className={`p-4 border-2 rounded-lg cursor-pointer transition-colors shadow-sm hover:shadow ${
          type === role
            ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-900/30'
            : 'border-gray-200 hover:border-indigo-300 dark:border-gray-700 dark:hover:border-indigo-400'
        }`}
      >
        <h3 className="text-lg font-medium capitalize dark:text-white">{role}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {role === 'patient'
            ? 'Find and book appointments with doctors'
            : role === 'doctor'
            ? 'Manage your practice and see patients'
            : 'Manage your hospital and staff'}
        </p>
      </div>
    ))}
  </div>
);

const CommonFields = ({ formData, onChange }) => (
  <>
    <div className="pb-2">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white">Account Information</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400">Basic details to create your account</p>
    </div>
    <div className="h-px bg-gray-200 dark:bg-gray-700 mb-4" />
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name *</label>
      <input
        id="name"
        name="name"
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        value={formData.name}
        onChange={onChange}
      />
    </div>
    
    <div>
      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email *</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        value={formData.email}
        onChange={onChange}
      />
    </div>
    
    <div>
      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone *</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        required
        className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        value={formData.phone}
        onChange={onChange}
      />
    </div>
    
    <div>
      <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address *</label>
      <textarea
        id="address"
        name="address"
        rows={2}
        required
        className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        value={formData.address}
        onChange={onChange}
      />
    </div>
    
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password *</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          value={formData.password}
          onChange={onChange}
        />
      </div>
      
      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Confirm Password *
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          className="mt-1 block w-full rounded-md border-gray-300 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:ring-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          value={formData.confirmPassword}
          onChange={onChange}
        />
      </div>
    </div>
  </>
);

const PatientFields = ({ formData, onChange }) => (
  <>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Date of Birth *
        </label>
        <input
          id="date_of_birth"
          name="date_of_birth"
          type="date"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
          value={formData.date_of_birth}
          onChange={onChange}
        />
      </div>
      
      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Gender
        </label>
        <select
          id="gender"
          name="gender"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
          value={formData.gender}
          onChange={onChange}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
          <option value="prefer-not-to-say">Prefer not to say</option>
        </select>
      </div>
    </div>
    
    <div>
      <label htmlFor="blood_group" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Blood Group
      </label>
      <select
        id="blood_group"
        name="blood_group"
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
        value={formData.blood_group}
        onChange={onChange}
      >
        <option value="">Select blood group</option>
        <option value="A+">A+</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B-">B-</option>
        <option value="AB+">AB+</option>
        <option value="AB-">AB-</option>
        <option value="O+">O+</option>
        <option value="O-">O-</option>
      </select>
    </div>
  </>
);

const DoctorFields = ({ formData, hospitals, onChange }) => (
  <>
    <div>
      <label htmlFor="speciality" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Speciality *
      </label>
      <input
        id="speciality"
        name="speciality"
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        placeholder="e.g., Cardiologist, Pediatrician"
        value={formData.speciality}
        onChange={onChange}
      />
    </div>
    
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="license_number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          License Number *
        </label>
        <input
          id="license_number"
          name="license_number"
          type="text"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          value={formData.license_number}
          onChange={onChange}
        />
      </div>
      
      <div>
        <label htmlFor="experience_years" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Years of Experience
        </label>
        <input
          id="experience_years"
          name="experience_years"
          type="number"
          min="0"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
          value={formData.experience_years}
          onChange={onChange}
        />
      </div>
    </div>
    
    <div>
      <label htmlFor="hospital_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Hospital *
      </label>
      <select
        id="hospital_id"
        name="hospital_id"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
        value={formData.hospital_id}
        onChange={onChange}
        disabled={hospitals.length === 0}
      >
        <option value="">Select a hospital</option>
        {hospitals.map(hospital => (
          <option key={hospital.id} value={hospital.id}>
            {hospital.name}
          </option>
        ))}
      </select>
      {hospitals.length === 0 && (
        <p className="mt-1 text-sm text-yellow-600">Loading hospitals...</p>
      )}
    </div>
    
    <div>
      <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Bio
      </label>
      <textarea
        id="bio"
        name="bio"
        rows={3}
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        placeholder="Tell us about your experience and qualifications..."
        value={formData.bio}
        onChange={onChange}
      />
    </div>
  </>
);

const HospitalFields = ({ formData, onChange }) => (
  <>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="license_number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          License Number *
        </label>
        <input
          id="license_number"
          name="license_number"
          type="text"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          value={formData.license_number}
          onChange={onChange}
        />
      </div>
      
      <div>
        <label htmlFor="established_year" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Established Year *
        </label>
        <input
          id="established_year"
          name="established_year"
          type="number"
          min="1800"
          max={new Date().getFullYear()}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700"
          value={formData.established_year}
          onChange={onChange}
        />
      </div>
    </div>
    
    <div>
      <label htmlFor="website" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Website
      </label>
      <div className="mt-1 flex rounded-md shadow-sm">
        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300">
          https://
        </span>
        <input
          type="text"
          name="website"
          id="website"
          className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          placeholder="www.example.com"
          value={formData.website}
          onChange={onChange}
        />
      </div>
    </div>
    
    <div className="flex items-start">
      <div className="flex items-center h-5">
        <input
          id="pharmacy_available"
          name="pharmacy_available"
          type="checkbox"
          className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded dark:border-gray-700"
          checked={formData.pharmacy_available || false}
          onChange={onChange}
        />
      </div>
      <div className="ml-3 text-sm">
        <label htmlFor="pharmacy_available" className="font-medium text-gray-700 dark:text-gray-300">
          Pharmacy Available
        </label>
        <p className="text-gray-500 dark:text-gray-400">Check if your hospital has an in-house pharmacy</p>
      </div>
    </div>
    
    <div className="flex items-start">
      <div className="flex items-center h-5">
        <input
          id="lab_services"
          name="lab_services"
          type="checkbox"
          className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded dark:border-gray-700"
          checked={formData.lab_services || false}
          onChange={onChange}
        />
      </div>
      <div className="ml-3 text-sm">
        <label htmlFor="lab_services" className="font-medium text-gray-700 dark:text-gray-300">
          Lab Services Available
        </label>
        <p className="text-gray-500 dark:text-gray-400">Check if your hospital provides lab testing services</p>
      </div>
    </div>
  </>
);

const Register = observer(() => {
  const { authStore, uiStore } = useStores();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    type: 'patient',
    phone: '',
    address: '',
    // Patient specific
    date_of_birth: '',
    gender: 'other',
    blood_group: '',
    // Doctor specific
    hospital_id: '',
    speciality: '',
    license_number: '',
    experience_years: '',
    bio: '',
    // Hospital specific
    website: '',
    established_year: '',
    pharmacy_available: false,
    lab_services: false
  });
  
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Removed nested component definitions to prevent remounting

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      uiStore.showNotification('error', 'Passwords do not match');
      return;
    }
    
    // Basic validation for required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      uiStore.addNotification('error', 'Please fill in all required fields');
      return;
    }
    
    // Role-specific validations
    if (formData.type === 'patient' && !formData.date_of_birth) {
      uiStore.addNotification('error', 'Please enter your date of birth');
      return;
    }
    
    if (formData.type === 'doctor' && (!formData.hospital_id || !formData.speciality || !formData.license_number)) {
      uiStore.addNotification('error', 'Please fill in all doctor-specific fields');
      return;
    }
    
    if (formData.type === 'hospital' && (!formData.license_number || !formData.established_year)) {
      uiStore.addNotification('error', 'Please fill in all hospital-specific fields');
      return;
    }
    
    setLoading(true);
    
    try {
      // Prepare the registration data based on user type
      const registrationData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        type: formData.type,
        phone: formData.phone,
        address: formData.address
      };
      
      // Add role-specific fields
      if (formData.type === 'patient') {
        registrationData.date_of_birth = formData.date_of_birth;
        registrationData.gender = formData.gender;
        registrationData.blood_group = formData.blood_group || undefined;
      } else if (formData.type === 'doctor') {
        registrationData.hospital_id = formData.hospital_id;
        registrationData.speciality = formData.speciality;
        registrationData.license_number = formData.license_number;
        registrationData.experience_years = formData.experience_years ? parseInt(formData.experience_years) : 0;
        registrationData.bio = formData.bio || undefined;
      } else if (formData.type === 'hospital') {
        registrationData.license_number = formData.license_number;
        registrationData.website = formData.website || undefined;
        registrationData.established_year = parseInt(formData.established_year);
        registrationData.pharmacy_available = formData.pharmacy_available;
        registrationData.lab_services = formData.lab_services;
      }
      
      const response = await fetch('http://localhost:16000/api/v1/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        uiStore.addNotification('success', 'Registration successful! Please log in.');
        navigate('/login');
      } else {
        throw new Error(result.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      uiStore.addNotification('error', error.message || 'An unexpected error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await fetch('http://localhost:16000/api/v1/hospitals');
        if (response.ok) {
          const data = await response.json();
          setHospitals(data.data || []);
        }
      } catch (error) {
        console.error('Error fetching hospitals:', error);
      }
    };
    
    if (formData.type === 'doctor') {
      fetchHospitals();
    }
  }, [formData.type]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-900 p-2 sm:p-6">
      <div className="w-full max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 dark:from-indigo-300 dark:via-purple-200 dark:to-pink-300 drop-shadow-lg mb-2">
            Create Your Account
          </h1>
          <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 font-medium">
            Join <span className="font-bold text-indigo-600 dark:text-indigo-300">MediBolt</span> as a <span className="capitalize text-purple-600 dark:text-purple-300">{formData.type}</span> and start managing your healthcare needs
          </p>
        </div>
        <div className="relative bg-white/80 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl px-8 py-10 sm:px-12 sm:py-12 transition-all duration-300">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gradient-to-tr from-indigo-400 via-purple-400 to-pink-400 dark:from-indigo-700 dark:via-purple-600 dark:to-pink-600 rounded-full shadow-lg w-16 h-16">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          </div>
          <div className="mb-8 mt-4">
            <RoleSelector type={formData.type} onSelect={(role) => setFormData(prev => ({ ...prev, type: role }))} />
          </div>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <CommonFields formData={formData} onChange={handleInputChange} />
              {formData.type === 'patient' && (
                <PatientFields formData={formData} onChange={handleInputChange} />
              )}
              {formData.type === 'doctor' && (
                <DoctorFields formData={formData} hospitals={hospitals} onChange={handleInputChange} />
              )}
              {formData.type === 'hospital' && (
                <HospitalFields formData={formData} onChange={handleInputChange} />
              )}
            </div>
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-lg text-base font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 dark:focus:ring-offset-gray-900 text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                    Creating account...
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    Create {formData.type} account
                  </>
                )}
              </button>
            </div>
          </form>
          <div className="mt-8 text-center text-base">
            <p className="text-gray-700 dark:text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-indigo-600 hover:text-pink-500 dark:text-indigo-400 dark:hover:text-pink-400 underline underline-offset-2">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Register;
