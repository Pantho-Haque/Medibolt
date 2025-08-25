#!/bin/bash

echo "Starting MediBolt seeding process..."

# Create 4 patients
echo "Creating patients..."

# Patient 1
echo "Creating Patient 1..."
PATIENT1_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "patient1@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "type":"patient",
    "name": "John Doe",
    "date_of_birth": "1990-01-15",
    "gender": "male",
    "phone": "0912345678",
    "address": "123 Health St, Wellness City, 12345",
    "blood_group": "A+",
    "allergies": "None",
    "chronic_conditions": "Hypertension",
    "current_medications": "Lisinopril 10mg",
    "insurance_info": "HealthNet, Policy #HN54321"
  }')
echo "Patient 1 created: $PATIENT1_RESPONSE"

# Patient 2
echo "Creating Patient 2..."
PATIENT2_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "patient2@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "type":"patient",
    "name": "Jane Smith",
    "date_of_birth": "1985-05-22",
    "gender": "female",
    "phone": "0923456789",
    "address": "456 Wellness Ave, Health City, 54321",
    "blood_group": "B-",
    "allergies": "Penicillin",
    "chronic_conditions": "Asthma",
    "current_medications": "Albuterol",
    "insurance_info": "MediCare, Policy #MC98765"
  }')
echo "Patient 2 created: $PATIENT2_RESPONSE"

# Patient 3
echo "Creating Patient 3..."
PATIENT3_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "patient3@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "type":"patient",
    "name": "Robert Johnson",
    "date_of_birth": "1978-11-03",
    "gender": "male",
    "phone": "0934567890",
    "address": "789 Medical Blvd, Care City, 67890",
    "blood_group": "O+",
    "allergies": "Shellfish",
    "chronic_conditions": "Diabetes Type 2",
    "current_medications": "Metformin 500mg",
    "insurance_info": "HealthPlus, Policy #HP12345"
  }')
echo "Patient 3 created: $PATIENT3_RESPONSE"

# Patient 4
echo "Creating Patient 4..."
PATIENT4_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "patient4@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "type":"patient",
    "name": "Emily Wilson",
    "date_of_birth": "1992-08-17",
    "gender": "female",
    "phone": "0945678901",
    "address": "101 Health Park, Wellness Heights, 10101",
    "blood_group": "AB+",
    "allergies": "Latex",
    "chronic_conditions": "Migraine",
    "current_medications": "Sumatriptan",
    "insurance_info": "CarePlus, Policy #CP67890"
  }')
echo "Patient 4 created: $PATIENT4_RESPONSE"

# Create 2 hospitals
echo "Creating hospitals..."

# Hospital 1
echo "Creating Hospital 1..."
HOSPITAL1_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "hospital1@example.com",
    "password": "123456",
    "confirmPassword":"123456",
    "type":"hospital",
    "name": "Gazipur Medical College Hospital",
    "license_number": "GMC-DHAKA-78901",
    "address": "Gazipur, Dhaka Division, Bangladesh",
    "phone": "+880-2-98765432",
    "website": "https://gazipurmedical.com.bd",
    "established_year": 2012,
    "accreditation": [
      {
        "body": "DGHS",
        "valid_until": "2026-08-31"
      }
    ],
    "pharmacy_available": true,
    "lab_services": true,
    "coordinates": {
      "lat": 24.0023,
      "lng": 90.4267
    }
  }')
echo "Hospital 1 created: $HOSPITAL1_RESPONSE"

# Extract Hospital 1 ID
HOSPITAL1_ID=$(echo $HOSPITAL1_RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "Hospital 1 ID: $HOSPITAL1_ID"

# Hospital 2
echo "Creating Hospital 2..."
HOSPITAL2_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "hospital2@example.com",
    "password": "123456",
    "confirmPassword":"123456",
    "type":"hospital",
    "name": "Dhaka Community Medical Center",
    "license_number": "DCMC-DHAKA-56789",
    "address": "Mirpur, Dhaka, Bangladesh",
    "phone": "+880-2-87654321",
    "website": "https://dhakamedical.com.bd",
    "established_year": 2008,
    "accreditation": [
      {
        "body": "BMDC",
        "valid_until": "2025-12-31"
      }
    ],
    "pharmacy_available": true,
    "lab_services": true,
    "coordinates": {
      "lat": 23.8103,
      "lng": 90.3756
    }
  }')
echo "Hospital 2 created: $HOSPITAL2_RESPONSE"

# Extract Hospital 2 ID
HOSPITAL2_ID=$(echo $HOSPITAL2_RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "Hospital 2 ID: $HOSPITAL2_ID"

# Create doctors for Hospital 1
echo "Creating doctors for Hospital 1..."

# Doctor 1 (Hospital 1)
echo "Creating Doctor 1 for Hospital 1..."
DOCTOR1_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "doctor1@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "hospital_id":"'"$HOSPITAL1_ID"'",
    "type": "doctor",
    "name": "Dr. Jane Smith",
    "speciality": "Cardiology",
    "license_number": "MD123456",
    "phone": "0912345679",
    "experience_years": 8,
    "bio": "Specialized in interventional cardiology with focus on heart failure management"
}')
echo "Doctor 1 created: $DOCTOR1_RESPONSE"

# Doctor 2 (Hospital 1)
echo "Creating Doctor 2 for Hospital 1..."
DOCTOR2_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "doctor2@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "hospital_id":"'"$HOSPITAL1_ID"'",
    "type": "doctor",
    "name": "Dr. Michael Johnson",
    "speciality": "Neurology",
    "license_number": "MD234567",
    "phone": "0923456780",
    "experience_years": 12,
    "bio": "Specializes in neurological disorders and stroke management"
}')
echo "Doctor 2 created: $DOCTOR2_RESPONSE"

# Create doctors for Hospital 2
echo "Creating doctors for Hospital 2..."

# Doctor 3 (Hospital 2)
echo "Creating Doctor 1 for Hospital 2..."
DOCTOR3_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "doctor3@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "hospital_id":"'"$HOSPITAL2_ID"'",
    "type": "doctor",
    "name": "Dr. Sarah Williams",
    "speciality": "Pediatrics",
    "license_number": "MD345678",
    "phone": "0934567891",
    "experience_years": 6,
    "bio": "Pediatric specialist with focus on early childhood development"
}')
echo "Doctor 3 created: $DOCTOR3_RESPONSE"

# Doctor 4 (Hospital 2)
echo "Creating Doctor 2 for Hospital 2..."
DOCTOR4_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/auth/signup' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "doctor4@example.com",
    "password": "123456",
    "confirmPassword": "123456",
    "hospital_id":"'"$HOSPITAL2_ID"'",
    "type": "doctor",
    "name": "Dr. Robert Chen",
    "speciality": "Orthopedics",
    "license_number": "MD456789",
    "phone": "0945678902",
    "experience_years": 10,
    "bio": "Orthopedic surgeon specializing in sports medicine and joint replacement"
}')
echo "Doctor 4 created: $DOCTOR4_RESPONSE"

# Extract Patient 1 token
PATIENT1_TOKEN=$(echo $PATIENT1_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Patient 1 token: $PATIENT1_TOKEN"

# Create medical records for Patient 1
echo "Creating medical records for Patient 1..."

# Medical Record 1
echo "Creating Medical Record 1 for Patient 1..."
MEDICAL_RECORD1_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/patients/add-medical-record' \
--header 'Authorization: Bearer '"$PATIENT1_TOKEN"'' \
--form 'record_type="report"' \
--form 'title="Annual Blood Test Results"' \
--form 'issue_date="2025-08-25T08:30:00Z"' \
--form 'description="Routine blood work results from the annual check-up."' \
--form 'file=@"/Users/guess/Downloads/download.jpeg"')
echo "Medical Record 1 created: $MEDICAL_RECORD1_RESPONSE"

# Medical Record 2
echo "Creating Medical Record 2 for Patient 1..."
MEDICAL_RECORD2_RESPONSE=$(curl --location 'http://localhost:16000/api/v1/patients/add-medical-record' \
--header 'Authorization: Bearer '"$PATIENT1_TOKEN"'' \
--form 'record_type="report"' \
--form 'title="Chest X-Ray Examination"' \
--form 'issue_date="2025-09-15T14:20:00Z"' \
--form 'description="Chest X-ray for respiratory health assessment."' \
--form 'file=@"/Users/guess/Downloads/download.jpeg"')
echo "Medical Record 2 created: $MEDICAL_RECORD2_RESPONSE"



echo "MediBolt seeding completed successfully!"