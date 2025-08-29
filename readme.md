to let you know ... i am writting a paper now on  and i need your help ... 
so the thing is i  will give you the context of my work in some portion by portion .>... 
your initial work is to consume them 
after that i tell you ... 
i will give you a latex code  and your work will be to change the context of that latext code  to my context of work ... 
thats all i need from you ... 
help me and remember dont lose the format or the structure of the code ... the headers will remain same but the contents will be ... 
in case of images .. you can put as it is... or you can have a diagram for me on latex code so that it looks visually more appealing...
so ok ... lets get started? 

so the idea behind my project is to store medical data of a patient and he can consult doctor and there has to be a hospital entity who authors the doctors and provide diagnostics support as well ...

in the implementation ..
i have built a blockchain server with express ... its a basic js linkedlist type of server that only tracks the usefull events like login signup , update any kind of data in the database ... it will work as a activity log.. which is immutable, i will save all the blocks data into the database as well ... so that if server goes down .. it wont be a problem. i will have a web interface to see the updates on blockchain

for the authentication ... i have created another express server ... but here it is the main backend which will communicate with other services... like blockchain or databse or ipfs ... what ever it is ... in the auth technique... i have took user email and password ... with a random salt i put it on the pbkdf2 and make a hash from it ... then i feed it to the ecc to make a pair of keys ... now the keys will be stored in session and each data that is stored in the database will also be decrypted by the  public key ... as when we store them we will make them encrypted using private key ... i have planed not to save the eys to the database , only the salt,email and public key will be saved . so that everytime user login theserver generates the key pair again and stores them in the session to maintain data communication. a doctors profile must be visible for a patients. and ask for the prescription. show the list of doctors under a hospital and the hospitals also have the  ability to authorize a doctor

Part 2 — Authentication process
- Signup 
  - Derives cryptographic keys from credentials using services/KeyGenerationService.js:
    • PBKDF2(email+password, random 32‑byte salt, 100,000 iterations, sha256) → 32‑byte seedBuffer
    • secp256k1 keypair generated deterministically from the seed (elliptic EC library)
  - Persists user via database service with fields: email, salt, public_key, and the rest of the profile. Patient profile fields that are sensitive are encrypted before storage (see Part 3). On success, an in‑memory session is created and a session token is returned to the client.
- Login
  - Validates email, password, and user type; fetches user by email from the database service.
  - Re‑derives the same seed using the stored salt; reconstructs the secp256k1 keypair; verifies the derived public_key matches the one stored for that user. This password‑based public‑key match is the authentication gate.
  - Decrypts the user’s encrypted fields using the derived private key, then creates a new session and returns a session token and sanitized user to the client.
- Sessions and authorization:
  - services/SessionService.js issues a random 32‑byte hex token with a default TTL of 30 minutes and stores the session in an in‑memory Map. tokens are passed by the frontend in the Authorization: Bearer <token> header.
  - middlewares/AuthMiddleware.js validates the token on each protected request and injects req.session (userInfo, type, public/private keys). Protected routes include patients’ medical‑record endpoints and doctor authorization actions.
  - Note: Sessions are in‑memory and will reset on server restart; this backend does not use JWTs.

Part 3 — Encryption and decryption process
- Key derivation and identity: system deterministically derives a secp256k1 keypair from email+password+salt. The salt and public_key are stored server‑side; the private key is reconstructed only when the user supplies the correct password (during login) and is kept only in memory (session).
- Field‑level encryption for storage:
  - Scheme: ECIES‑style hybrid.
    • A fresh ephemeral EC keypair is generated per encryption.
    • ECDH with the recipient’s (user’s) public_key derives a shared secret.
    • The shared secret is hashed with SHA‑256 to produce a 32‑byte AES‑256 key.
    • Data is encrypted with AES‑256‑CBC using a random 16‑byte IV.
    • Output is a JSON string containing { ephemeralPublicKey, iv, ciphertext } (all hex), which is safe to store in the database.
  - Decryption reverses the process using the user’s private key from the session.
  - Batch helpers encryptData/decryptData apply this transformation to specific fields.system removes public_key and salt before returning user objects to clients.
- IPFS and encryption: Uploaded files are not encrypted by this backend; only their links and metadata are stored by encrypting.
- Future direction (quantum‑resistant hybrid): services/kyberECIES.js demonstrates a compatible extension that mixes a (mock) Kyber KEM with ECIES to derive a combined key, maintaining the same ciphertext shape for backward compatibility. This is not yet wired into controllers but shows the planned path toward post‑quantum hardening. test_encryption.js demonstrates the current EncDec flow.

{
  "patient": {
    "id": "uuid",
    "public_key": "string",
    "salt": "string",
    "name": "string",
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
    "public_key": "string",
    "salt": "string",
    "email": "string",
    "name": "string",
    "hospital_id": "uuid -> hospital.id",
    "authorized": "boolean",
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
    "public_key": "string",
    "salt": "string",
    "email": "string",
    "name": "string",
    "license_number": "string",
    "address": "text",
    "phone": "string",
    "website": "string",
    "established_year": "int",
    "accreditation": "string [{'body': 'JCI', 'valid_until': '2025-12-31'}]",
    "pharmacy_available": "boolean",
    "lab_services": "boolean",
    "coordinates": "string {'lat': 40.7128, 'lng': -74.0060}",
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
        "file_name": "string",
        "file_type": "string",
        "file_size": "int",
        "file_link": "string (IPFS hash for files)",
        "description": "text",
        "isDeleted": "boolean",
        "created_at": "timestamp"
    },
    "diagnostics": {
        "id": "uuid",
        "patient_id": "uuid -> patient.id", 
        "hospital_id": "uuid -> hospital.id",
        "doctor_id": "uuid -> doctor.id",
        "test_type": "string",
        "file_link": "string (IPFS hash)",
        "status": "enum ['ordered', 'completed']",
        "created_at": "timestamp"
    }
}

thats the database schema for now ...  

{block structure}

"block_structure": {
  "block_id": "string (uuid)",
  "timestamp": "ISO 8601 timestamp",
  "previous_hash": "string (SHA-256)",
  "current_hash": "string (SHA-256)",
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
  }
}

Executive Summary
MediBolt is a multi-service, security-first healthcare data platform designed for clinicians and patients to manage medical records, prescriptions, and profiles. It combines a typed PostgreSQL data layer, robust Node.js APIs, strong authentication, and hybrid cryptography to protect sensitive health data end-to-end.

System Architecture
Backend API Service (16000)
Express.js service for domain/business logic, authentication, and secure endpoints.
Database API Service (5000/12000)
Kysely ORM over PostgreSQL with CRUD controllers and schema-aware querying.
Blockchain API Service
Integrates with cryptographic workflows for verifiable data artifacts.
PostgreSQL
Central relational store backing all services.
Docker Compose
Multi-container orchestration, shared networks, and developer-friendly volumes.
Technology Stack
Language & Runtime: Node.js (ES Modules; "type": "module")
Framework: Express.js (backend/)
Database: PostgreSQL + Kysely ORM
Auth & Sessions: Bearer tokens + in-memory session store
Security/Crypto: ECC (secp256k1) hybrid encryption (ECDH + AES-256-CBC)
Serialization: Response sanitization to remove sensitive fields
DevOps: Docker, docker-compose, environment-driven config
Validation: UUID regex validation for strict ID handling
API Style: RESTful controllers with flexible filtering (ILIKE + exact matches)

Core Features
Doctor/Patient/Hospital management with UUID-backed identifiers for integrity
Prescription & Medical Record workflows with relational joins and typed queries
Secure authentication via Bearer token middleware and session validation
Privacy-first responses with serialization that strips secrets (e.g., password, keys)
Smart search combining fuzzy ILIKE for strings and exact matching for UUIDs
Hybrid encryption for payloads to ensure forward secrecy and replay protection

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

## Blockchain Ledger
A tamper-evident audit log that records important application events and proves their order and integrity.

- **Purpose**
  - Track create/update/delete/authorize/login/logout events as verifiable blocks.
  - Keep patient data private by hashing before/after values (no raw data stored in the ledger).

- **What a block contains**
  - Header: block_id (UUID), timestamp (ISO‑8601), previous_hash, current_hash.
  - Transaction (block_data): transaction_id (UUID), user_id + user_type, action_type, entity_type + entity_id, and changes { fields_modified[], old_values_hash, new_values_hash }.

- **How a block is created**
  1) Capture an event (e.g., doctor updates prescription).
  2) Build a transaction with who/what/hashed diffs.
  3) Assemble header with previous_hash of the latest block.
  4) Mine (proof‑of‑work): find a nonce so current_hash meets a leading‑zeros target.
  5) Difficulty auto‑retargets toward ~1 second per block.
  6) Append to chain and persist to the database.

- **Validation & security checks**
  - Recompute and verify current_hash from canonical, deterministic inputs.
  - Ensure previous_hash links to the parent; enforce bounded difficulty drift.
  - Verify the PoW predicate (leading‑zero target); prefer cumulative work in adversarial cases.
  - Canonical serialization and monotonic timestamps to avoid ambiguous encodings or time‑warp tricks.

- **Database persistence**
  - Append‑only storage for committed blocks; uniqueness on current_hash.
  - Track the canonical head; use confirmation depth for practical finality.
  - Periodic DB↔chain audits; recompute and compare the entire hash chain.

```mermaid
flowchart TD
  A[Important event occurs] --> B[Build transaction: who/what + hashed diffs]
  B --> C[Assemble block header with previous_hash]
  C --> D[Mine nonce (PoW) until leading‑zero hash]
  D -->|Found| E[Append block to chain]
  E --> F[Persist block into database]
  F --> G[Periodic validation and audits]








\section*{}
\begin{center}
    {\fontsize{14}{1.5}\selectfont \textbf{CHAPTER II}}\\
    \vspace{12pt}
    {\fontsize{16}{1.5}\selectfont \textbf{Literature Review}}\\
    \vspace{12pt}
    \vspace{12pt}
\end{center}

\setcounter{section}{2}
\setcounter{subsection}{0}
\addcontentsline{toc}{section}{\textbf{CHAPTER II Literature Review}} % Add to ToC
\renewcommand{\theequation}{\thesection.\arabic{equation}}
\renewcommand{\thetable}{\thesection.\arabic{table}}
\renewcommand{\thefigure}{\thesection.\arabic{figure}}
\setcounter{table}{0}
\setcounter{figure}{0}
\setcounter{equation}{0}
\setlength{\parindent}{0pt}

\subsection{Introduction}{
Healthcare information systems are undergoing a paradigm shift toward patient-centric, secure, and interoperable data management. Blockchain technology, coupled with advanced cryptographic techniques, has been widely studied as a means to address the long-standing challenges of privacy, auditability, and trust in medical data exchange. This literature review organizes prior work into six thematic areas that underpin the MediBolt architecture: (1) blockchain in healthcare auditability, (2) elliptic curve cryptography (ECC) for identity and access control, (3) hybrid encryption (ECIES + AES) for secure storage, (4) IPFS for decentralized file storage, (5) shared secret distribution for multi-party access, and (6) patient-centric access control and ethical considerations.
}

\subsection{Blockchain in Healthcare Data Management and Auditability}{



}

\subsection{Elliptic Curve Cryptography for Identity and Access Control}{


MediBolt’s authentication service builds on this by deterministically generating ECC key pairs from user credentials with PBKDF2, avoiding persistent private key storage. Public keys serve as verifiable identities, enabling doctors, patients, and hospitals to sign or decrypt records. This design parallels blockchain’s inherent use of ECC (e.g., Ethereum, Bitcoin) and supports fine-grained, cryptographically verifiable access control.
}

\subsection{Hybrid Encryption Models in Healthcare}{


MediBolt applies a similar ECIES-style scheme: an ephemeral ECC key pair derives a shared secret via ECDH, which is hashed into an AES-256 key. Medical data is encrypted with AES-CBC or AES-GCM, while the session key is securely wrapped with the recipient’s ECC public key. This ensures confidentiality, authenticity, and forward secrecy in storing and transmitting sensitive data.
}

\subsection{IPFS for Decentralized Medical File Storage}{


MediBolt implements IPFS as the primary storage layer for medical records and diagnostic files. Large files such as X-rays, MRI scans, and prescriptions are encrypted, uploaded to IPFS, and referenced via hashes stored in the database and blockchain. This approach preserves confidentiality while ensuring that data remains verifiable and retrievable across distributed nodes.
}

\subsection{Shared Secret Distribution for Multi-Party Access}{
In clinical workflows, patients often need to authorize multiple doctors or hospitals to access their data. A common strategy is generating a symmetric session key for each document and encrypting it separately with each recipient’s public key. Haddad et al. (2024) described this approach, where both patient and doctor receive encrypted copies of the same key, ensuring access without direct key sharing \cite{Haddad2024E2EE}.

Beyond simple key wrapping, secret-sharing schemes like Shamir’s Secret Sharing (SSS) are also used in e-health. Ismail et al. (2020) employed SSS across multi-cloud servers to distribute encrypted shares of health records, reconstructable only with a threshold of authorized parties \cite{Ismail2020HSDSA}. MediBolt adopts the first approach by using ECIES for key distribution—patients, doctors, and hospitals each receive their own encrypted copy of the shared session key. This allows flexible access granting and revocation while preserving forward secrecy.
}

\subsection{Patient-Centric Access Control and Ethical Considerations}{
 Mhamdi et al. (2022) further proposed a fusion of Role-Based and Attribute-Based Access Control enforced by smart contracts to ensure that data is only accessible to authorized roles with explicit patient consent \cite{Chenthara2020Healthchain}. Ullah et al. (2024) extended this with purpose-based auditing, allowing patients to consent not just to *who* can access their data but also *why* \cite{Ullah2024BlockchainAudit}.

MediBolt embodies these principles by ensuring that patients control decryption keys for their personal data. Hospitals may exercise emergency access through master keys, but such events are logged immutably on the blockchain for post-hoc transparency. This approach resolves ethical concerns of misuse and complies with regulatory principles like GDPR’s right to be forgotten, since actual files reside in IPFS and can be made inaccessible by destroying decryption keys rather than altering blockchain records. Thus, MediBolt aligns with ethical imperatives of transparency, consent, and patient autonomy in healthcare IT.
}

\subsection{Conclusion}{
The reviewed literature confirms that MediBolt’s architecture is grounded in state-of-the-art research across blockchain auditability, ECC-based identity, hybrid encryption, decentralized storage, multi-party key sharing, and patient-centric access. While each theme has been explored independently in prior works, MediBolt’s novelty lies in its holistic integration: combining blockchain logging, ECIES-AES encryption, IPFS storage, and patient-centric access policies into one unified healthcare ecosystem. This positions MediBolt as a practical demonstration of research ideas brought together to address real-world challenges in secure and ethical medical data management.
}

% Bibliography
\bibliographystyle{IEEEtran}
\bibliography{references}