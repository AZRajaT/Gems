const express = require('express');
const router = express.Router();
const {
  getAllEnquiries,
  createEnquiry,
  deleteEnquiry
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');

// Public route
router.post('/', createEnquiry);

// Protected routes (admin only)
router.get('/', protect, getAllEnquiries);
router.delete('/:id', protect, deleteEnquiry);

module.exports = router;
