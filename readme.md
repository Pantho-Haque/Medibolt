```
so the idea behind my project is to store medical data of a patient and he can consult doctor and there has to be a hosputal entity who authors the doctors and provide diagnostics support as well ...

in the implementation ..
i have built a blockchain server with express ... its a basic js linkedlist type of server that only tracts the usefull events like login signup , update any kind of data in the database ... it will work as a activity log.. which is immutable, i will save all the blocks data into the database as well ... so that if server goes down .. it wont be a problem. i will have a web interface to see the updates on blockchain <concern- what will be the data format in each block ? make the format flexible so that i can easily make it visualize and help me to reach my goal>

for the authentication ... i have created another express server ... but here it is the main backend which will communicate with other services... like blockchain or databse or ipfs ... what ever it is ... in the auth technique... i have took user email and password ... with a random salt i put it on the pbkdf2 and make a hash from it ... then i feed it to the ecc to make a pair of keys ... now the keys will be stored in session and each data that is stored in the database will also be decrypted by the  public key ... as when we store them we will make them encrypted using private key ... i have planed not to save the eys to the database , only the salt will be saved . so that everytime user login theserver generates the key pair again and stores them in the session to maintain data communication <concrn- which data should i store other than personal info of a user ... like a doctors profile must be visible for a patients. and ask for the prescription. also i have. a plan to show the list of doctors under a hospital and the hospitals also have the  ability to authorize a doctor , so i need a complete database schema that will help me to understand the flow of data i should implement on my system. for now only think every user only has their name and nothing else , i will replicate them lates... you just think about the data encryption and decryption mechanism which key or how the values will be stored will encryption and on what way i can retrieev them back even if i dont have doctors public key >
```



```
{
  "patient": {
    "id": "uuid",
    "name": "string",
    "public_key": "string",
    "salt": "string",
    "email": "string",
    "date_of_birth": "date",
    "gender": "enum ['male', 'female', 'other']",
    "phone": "string",
    "address": "text",
    "blood_group": "string",
    "allergies": "text (encrypted)",
    "chronic_conditions": "text (encrypted)",
    "current_medications": "text (encrypted)",
    "insurance_info": "text (encrypted)",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },

  "doctor": {
    "id": "uuid",
    "hospital_id": "uuid -> hospital.id",
    "authorized": "boolean",
    "name": "string",
    "public_key": "string",
    "salt": "string",
    "email": "string",
    "speciality": "string",
    "license_number": "string",
    "experience_years": "int",
    "phone": "string",
    "bio": "text",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },

  "hospital": {
    "id": "uuid",
    "name": "string",
    "public_key": "string",
    "salt": "string",
    "email": "string",
    "license_number": "string",
    "address": "text",
    "phone": "string",
    "website": "string",
    "established_year": "int",
    "accreditation": "json [{'body': 'JCI', 'valid_until': '2025-12-31'}]",
    "pharmacy_available": "boolean",
    "lab_services": "boolean",
    "coordinates": "json {'lat': 40.7128, 'lng': -74.0060}",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },

  "prescription": {
    "id": "uuid",
    "patient_id": "uuid -> patient.id",
    "hospital_id": "uuid -> hospital.id",
    "doctor_id": "uuid -> doctor.id",
    "symptoms": "text (encrypted)",
    "lab_tests_recommended": "json (encrypted) ['blood_test', 'xray', etc.]",
    "prescription_Link": "string (encrypted) (IPFS hash for files)",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },

    "medical_records": {
        "id": "uuid",
        "patient_id": "uuid -> patient.id",
        "record_type": "enum ['lab_report', 'xray', 'mri', 'prescription']",
        "file_path": "string (IPFS hash for files)",
        "description": "text",
        "record_hash": "string (for blockchain)",
        "created_at": "timestamp"
    },
    "diagnostics": {
        "id": "uuid",
        "patient_id": "uuid -> patient.id", 
        "hospital_id": "uuid -> hospital.id",
        "doctor_id": "uuid -> doctor.id",
        "test_type": "string",
        "file_path": "string (IPFS hash)",
        "status": "enum ['ordered', 'completed']",
        "created_at": "timestamp"
    }
}
```

```
{block structure}

"block_structure": {
    "block_id": "string (uuid)",
    "timestamp": "ISO 8601 timestamp",
    "previous_hash": "string (SHA-256)",
    "current_hash": "string (SHA-256)",
    "merkle_root": "string (if multiple transactions)",
    "block_data": {
      "transaction_id": "string (uuid)",
      "user_id": "int",
      "user_type": "enum ['patient', 'doctor', 'hospital']",
      "action_type": "enum ['create', 'update', 'delete', 'authorize', 'revoke', 'login', 'logout']",
      "entity_type": "enum ['user', 'patient', 'doctor', 'hospital', 'prescription', 'consultation', 'medical_record']",
      "entity_id": "int (ID of the affected entity)",
      "changes": {
        "fields_modified": "array ['field1', 'field2']",
        "old_values_hash": "string (hash of old values for verification)",
        "new_values_hash": "string (hash of new values for verification)"
      },
      "metadata": {
        "ip_address": "string (hashed for privacy)",
        "user_agent": "string (hashed)",
        "session_id": "string (hashed)",
        "hospital_context": "int (if action performed in hospital context)"
      },
      "verification": {
        "signature": "string (digital signature)",
        "public_key_hash": "string (hash of public key used)"
      }
    }
  },
```

```
{
  "encryption_levels": {
    "level_1_public": {
      "description": "Publicly visible professional information",
      "encryption": "none or system-level AES",
      "fields": [
        "doctor.name", "doctor.speciality", "doctor.qualification",
        "doctor.consultation_fee", "doctor.available_days", "doctor.bio",
        "hospital.name", "hospital.address", "hospital.services",
        "hospital.phone", "hospital.operating_hours"
      ]
    },

    "level_2_professional": {
      "description": "Professional data with limited access",
      "encryption": "system_master_key (AES-256)",
      "access": "authenticated users only",
      "fields": [
        "doctor.license_number", "doctor.phone",
        "hospital.license_number", "hospital.email"
      ]
    },

    "level_3_personal": {
      "description": "Personal patient data",
      "encryption": "patient_private_key (ECC)",
      "access": "patient + authorized doctors only",
      "fields": [
        "patient.allergies", "patient.chronic_conditions",
        "patient.current_medications", "patient.medical_history",
        "patient.insurance_info"
      ]
    },

    "level_4_medical": {
      "description": "Medical consultations and prescriptions",
      "encryption": "shared_session_key (AES-256) + patient_public_key",
      "access": "patient + treating doctor + hospital",
      "fields": [
        "prescription.diagnosis", "prescription.prescription_details",
        "prescription.symptoms", "prescription.notes",
        "consultation.notes", "medical_records.file_content"
      ]
    }
  },

  "access_patterns": {
    "patient_owns_data": {
      "scenario": "Patient views own medical history",
      "process": "Decrypt using patient's private key from session"
    },

    "doctor_treats_patient": {
      "scenario": "Doctor needs to view patient's medical data",
      "process": [
        "Patient grants permission (creates shared_session_key)",
        "shared_session_key encrypted with doctor's public key",
        "Doctor decrypts shared_session_key with private key",
        "Doctor accesses medical data using shared_session_key"
      ]
    },

    "emergency_access": {
      "scenario": "Emergency access when patient is unconscious",
      "process": [
        "Hospital master key can decrypt basic medical info",
        "Emergency access logged in blockchain",
        "Patient notified post-emergency"
      ]
    }
  },

  "key_storage_strategy": {
    "patient_keys": {
      "private_key": "session_only (derived from password + salt)",
      "public_key": "stored in database (for others to encrypt data for patient)"
    },

    "doctor_keys": {
      "private_key": "session_only (derived from password + salt)",
      "public_key": "stored in database (for prescription verification)"
    },

    "hospital_keys": {
      "master_key": "secure_server_storage (for emergency access)",
      "public_key": "stored in database"
    },

    "shared_session_keys": {
      "storage": "temporary table with expiration",
      "cleanup": "auto-delete after 24 hours or session end"
    }
  },

  "data_flow_example": {
    "create_prescription": [
      "1. Doctor logs in (keys generated and stored in session)",
      "2. Doctor selects patient",
      "3. System generates shared_session_key for this consultation",
      "4. Prescription data encrypted with shared_session_key",
      "5. shared_session_key encrypted with patient's public_key",
      "6. shared_session_key encrypted with doctor's public_key",
      "7. Both encrypted keys stored with prescription",
      "8. Transaction logged in blockchain with data hashes"
    ],

    "patient_views_prescription": [
      "1. Patient logs in (keys in session)",
      "2. Retrieve prescription with encrypted shared_session_key",
      "3. Decrypt shared_session_key using patient's private_key",
      "4. Decrypt prescription data using shared_session_key",
      "5. Display prescription to patient"
    ]
  }
}
```
