# Sample Tracking Backend

Backend API for managing biological sample logistics between hospitals and labs.

## Key Features

- Add new samples
- Mark samples as collected
- Fetch samples for agents
- Add and fetch agents
- Add and fetch hospitals
- User authentication (JWT, cookies)

## Quick Start

1. Clone the repo:
   ```
   git clone <repository-url>
   cd sample-tracking-backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Set up MongoDB connection in `src/utils/db.ts` and create a `.env` file with your secrets.
4. Start the server:
   ```
   npm start
   ```

## Main API Endpoints

### Authentication

- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive JWT token (cookie)

### Hospitals

- `POST /api/hospitals` — Add a hospital
- `GET /api/hospitals` — Fetch all hospitals

### Agents

- `POST /api/agents` — Add a new agent (requires hospital ID)
- `GET /api/agents` — Fetch all agents

### Samples

- `POST /api/samples` — Add a new sample (requires agent and hospital ID)
- `PUT /api/samples/:sampleId/collect` — Mark a sample as collected
- `GET /api/samples/agent/:agentId` — Fetch samples for a specific agent

## Example Payloads

**Register:**

```json
{
  "username": "testuser",
  "password": "testpass"
}
```

**Add Hospital:**

```json
{
  "name": "City Hospital",
  "location": "Downtown",
  "contactInfo": "123-456-7890"
}
```

**Add Agent:**

```json
{
  "name": "Agent 1",
  "contact": "9876543210",
  "hospital": "<hospital_id>"
}
```

**Add Sample:**

```json
{
  "name": "Blood Sample",
  "hospital": "<hospital_id>",
  "agent": "<agent_id>",
  "status": "pending"
}
```

## Future Enhancement

- Integrate Dijkstra's algorithm to find the shortest path for sample pickup and delivery, optimizing agent travel and logistics.

## Contributing

Open to issues and pull requests for improvements or new features.
