import express from 'express';
import { createElection, getAllElections } from '../controllers/electionController.js';

const router = express.Router();

router.post('/', createElection);
router.get('/', getAllElections);

export default router;
