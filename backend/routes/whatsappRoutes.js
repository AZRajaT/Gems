const express = require('express');
const router = express.Router();
const whatsappService = require('../services/whatsappNotificationService');

// POST /api/whatsapp/send - Send WhatsApp message
router.post('/send', async (req, res) => {
  try {
    const { name, mobile, product, message } = req.body;

    // Validate required fields
    if (!name || !mobile || !product || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: name, mobile, product, message'
      });
    }

    // Send WhatsApp notification
    const result = await whatsappService.sendWhatsAppNotification({
      name: name.trim(),
      mobile: mobile.trim(),
      product: product.trim(),
      message: message.trim()
    });

    res.json(result);

  } catch (error) {
    console.error('Error in WhatsApp send route:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      message: 'Failed to send WhatsApp notification'
    });
  }
});

module.exports = router;
