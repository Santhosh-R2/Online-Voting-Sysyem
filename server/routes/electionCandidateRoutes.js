import express from 'express';
import { 
  applyForElectionSegment, 
  getSegmentCandidates, 
  getCandidateApplications,
  getAllApplications,
  updateApplicationStatus
} from '../controllers/electionCandidateController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/apply', protect, applyForElectionSegment);
router.get('/competitors', protect, getSegmentCandidates);
router.get('/my-applications', protect, getCandidateApplications);

// Administrative Command Routes
router.get('/admin/all', protect, admin, getAllApplications);
router.patch('/admin/status/:id', protect, admin, updateApplicationStatus);

export default router;
