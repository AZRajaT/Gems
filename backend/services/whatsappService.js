const axios = require('axios');

class WhatsAppService {
  constructor() {
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    this.accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    this.apiVersion = process.env.WHATSAPP_API_VERSION || 'v18.0';
    this.adminNumber = process.env.ADMIN_WHATSAPP_NUMBER;
  }

  formatCustomerMessage(customerData) {
    const { name, mobileNumber, productName, message } = customerData;
    
    return `🔔 *New Customer Enquiry* 🔔

👤 *Customer Details:*
• Name: ${name}
• Mobile: ${mobileNumber}

📦 *Product Information:*
• Product: ${productName}

💬 *Customer Message:*
${message}

---
*Gems Square - Forklift Services*
*Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}*`;
  }

  async sendWhatsAppMessage(customerData) {
    try {
      const messageText = this.formatCustomerMessage(customerData);
      
      // Test mode - log to console instead of sending
      if (!this.phoneNumberId || !this.accessToken || !this.adminNumber) {
        console.log('=== WHATSAPP MESSAGE (TEST MODE) ===');
        console.log('To:', this.adminNumber || 'ADMIN_NUMBER');
        console.log('Message:', messageText);
        console.log('=====================================');
        
        return {
          success: true,
          messageId: 'TEST_' + Date.now(),
          message: 'WhatsApp notification simulated (test mode)',
          testMode: true
        };
      }

      const url = `https://graph.facebook.com/${this.apiVersion}/${this.phoneNumberId}/messages`;
      
      const payload = {
        messaging_product: 'whatsapp',
        to: this.adminNumber,
        type: 'text',
        text: {
          body: messageText
        }
      };

      const headers = {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json'
      };

      console.log('Sending WhatsApp message to admin:', this.adminNumber);
      
      const response = await axios.post(url, payload, { headers });
      
      console.log('WhatsApp message sent successfully:', response.data);
      
      return {
        success: true,
        messageId: response.data.messages[0].id,
        message: 'WhatsApp notification sent successfully'
      };

    } catch (error) {
      console.error('Error sending WhatsApp message:', error.response?.data || error.message);
      
      return {
        success: false,
        error: error.response?.data?.error?.message || error.message,
        message: 'Failed to send WhatsApp notification'
      };
    }
  }
}

module.exports = new WhatsAppService();
