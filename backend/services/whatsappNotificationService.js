const twilio = require('twilio');

class WhatsAppNotificationService {
  constructor() {
    this.accountSid = process.env.ACCOUNT_SID;
    this.authToken = process.env.AUTH_TOKEN;
    this.testMode = process.env.TEST_MODE === "true";
    this.fromNumber = 'whatsapp:+14155238886'; // Twilio sandbox number
    this.toNumber = 'whatsapp:+918870378977'; // Fixed target number
    this.contentSid = process.env.CONTENT_SID; // Template SID from WhatsApp
    this.client = null;
  }

  getClient() {
    if (!this.client && this.accountSid && this.authToken) {
      this.client = twilio(this.accountSid, this.authToken);
    }
    return this.client;
  }

  formatMessage(data) {
    const { name, mobile, message } = data;
    
    return `New Website Enquiry Received

Name: ${name}
Phone: ${mobile}
Message: ${message}

This is an automated notification from your website contact form.`;
  }

  async sendWhatsAppNotification(data) {
    try {
      // Test mode - return simulated response
      if (this.testMode) {
        console.log('=== TWILIO WHATSAPP (TEST MODE) ===');
        console.log('To:', this.toNumber);
        console.log('From:', this.fromNumber);
        console.log('Template SID:', this.contentSid || 'TEMPLATE_SID');
        console.log('Content Variables:', JSON.stringify({
          "1": data.name,
          "2": data.mobile,
          "3": data.message
        }));
        console.log('=====================================');
        
        return {
          success: true,
          messageId: 'TEST_' + Date.now(),
          message: 'WhatsApp notification sent successfully (test mode)',
          data: {
            to: this.toNumber,
            from: this.fromNumber,
            template: this.contentSid || 'TEMPLATE_SID',
            timestamp: new Date().toISOString(),
            testMode: true
          }
        };
      }

      // Production mode - validate environment variables
      if (!this.accountSid || !this.authToken) {
        throw new Error('Twilio configuration missing. Please check ACCOUNT_SID and AUTH_TOKEN in .env');
      }

      const client = this.getClient();

      // Use template if CONTENT_SID is available, otherwise use regular message
      if (this.contentSid) {
        return await this.sendTemplateMessage(client, data);
      } else {
        return await this.sendRegularMessage(client, data);
      }

    } catch (error) {
      console.error('Error sending WhatsApp message:', error.response?.data || error.message);
      
      // Handle different error types
      let errorMessage = error.message;
      let errorCode = null;
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || error.message;
        errorCode = error.response.data.code;
      }
      
      return {
        success: false,
        error: errorMessage,
        errorCode: errorCode,
        message: 'Failed to send WhatsApp notification',
        details: error.response?.data || null,
        data: {
          to: this.toNumber,
          timestamp: new Date().toISOString(),
          testMode: this.testMode
        }
      };
    }
  }

  async sendTemplateMessage(client, data) {
    const contentVariables = JSON.stringify({
      "1": data.name,
      "2": data.mobile,
      "3": data.message
    });

    console.log('Sending WhatsApp template message via Twilio...');
    console.log('Template SID:', this.contentSid);
    console.log('Content Variables:', contentVariables);

    const message = await client.messages.create({
      from: this.fromNumber,
      to: this.toNumber,
      contentSid: this.contentSid,
      contentVariables: contentVariables
    });

    console.log('WhatsApp template message sent successfully:', message.sid);
    
    return {
      success: true,
      messageId: message.sid,
      message: 'WhatsApp template notification sent successfully',
      data: {
        to: this.toNumber,
        from: this.fromNumber,
        template: this.contentSid,
        timestamp: new Date().toISOString(),
        status: message.status,
        testMode: false
      }
    };
  }

  async sendRegularMessage(client, data) {
    const messageBody = this.formatMessage(data);

    console.log('Sending WhatsApp message via Twilio...');
    console.log('Message:', messageBody);

    const message = await client.messages.create({
      from: this.fromNumber,
      to: this.toNumber,
      body: messageBody
    });

    console.log('WhatsApp message sent successfully:', message.sid);
    
    return {
      success: true,
      messageId: message.sid,
      message: 'WhatsApp notification sent successfully',
      data: {
        to: this.toNumber,
        from: this.fromNumber,
        timestamp: new Date().toISOString(),
        status: message.status,
        testMode: false
      }
    };
  }
}

module.exports = new WhatsAppNotificationService();
