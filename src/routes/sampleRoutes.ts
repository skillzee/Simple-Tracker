import { Router } from 'express';
import { SampleController } from '../controllers/sampleController';

const router = Router();
const sampleController = new SampleController();

// Route to add a new sample
router.post('/', sampleController.addSample);

// Route to mark a sample as collected
router.patch('/samples/:id/collected', sampleController.markSampleCollected);

// Route to fetch samples for an agent
router.get('/agents/:agentId/samples', sampleController.fetchSamplesForAgent);

export default router;