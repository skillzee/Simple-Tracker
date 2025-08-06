import { Router } from 'express';
import { AgentController } from '../controllers/agentController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const agentController = new AgentController();

// Route to add a new agent
router.post('/', authMiddleware, agentController.addAgent);

// Route to fetch agents
router.get('/', authMiddleware, agentController.fetchAgents);

export default router;