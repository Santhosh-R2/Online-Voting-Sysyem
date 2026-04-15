import express from 'express';
import { 
    register, 
    login, 
    adminLogin,
    forgotPassword, 
    resetPassword,
    getAllUsers,
    getCandidateRequests,
    getAllCandidates,
    updateCandidateStatus
} from '../controllers/authController.js';

const router = express.Router();

router.get('/all-users', getAllUsers);
router.get('/candidate-requests', getCandidateRequests);
router.get('/all-candidates', getAllCandidates);
router.patch('/candidate-status/:id', updateCandidateStatus);
router.post('/admin-login', adminLogin);
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
