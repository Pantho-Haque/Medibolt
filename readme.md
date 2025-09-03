# MediBolt - Healthcare Data Platform

## Getting Started

### Prerequisites
- Node.js (v16+)
- Docker and Docker Compose
- IPFS node (optional, defaults to public gateway)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/medibolt.git
   cd medibolt
   ```

2. make the `run.sh` executable
   ```bash
    chmod +x run.sh
   ```

3. Start the services using Docker Compose
   ```bash
   ./run.sh
   ```

4. Access the services
   - Backend API: http://localhost:16000
   - Database Service: http://localhost:5000
   - Blockchain Service: http://localhost:8000

5. Seed the database
   ```bash
   chmod +x seeding.sh
   ./seeding.sh
   ```

### Testing the API
Once the services are running, you can test the API endpoints using tools like Postman or curl.
