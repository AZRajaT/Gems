const Enquiry = require('../models/Enquiry');
const whatsappService = require('../services/whatsappService');

// Get all enquiries (admin only)
const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({});
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create enquiry
const createEnquiry = async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    const savedEnquiry = await enquiry.save();

    // Send WhatsApp notification to admin
    const whatsappResult = await whatsappService.sendWhatsAppMessage({
      name: req.body.name,
      mobileNumber: req.body.mobileNumber || req.body.phone,
      productName: req.body.productName || req.body.subject || 'General Enquiry',
      message: req.body.message || req.body.requirement || 'No specific message provided'
    });

    // Include WhatsApp notification status in response
    const response = {
      ...savedEnquiry.toObject(),
      whatsappNotification: whatsappResult
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error in createEnquiry:', error);
    res.status(400).json({ 
      message: error.message,
      whatsappNotification: {
        success: false,
        error: error.message
      }
    });
  }
};

// Delete enquiry (admin only)
const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ message: 'Enquiry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllEnquiries,
  createEnquiry,
  deleteEnquiry
};
