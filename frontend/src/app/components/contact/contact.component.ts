import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  enquiry = {
    name: '',
    email: '',
    phone: '',
    message: '',
    subject: '',
    subscribe: false
  };
  successMessage = '';
  errorMessage = '';

  constructor(private apiService: ApiService) { }

  onSubmit(): void {
    this.apiService.createEnquiry(this.enquiry).subscribe(
      (response) => {
        this.successMessage = 'Your enquiry has been submitted successfully!';
        this.errorMessage = '';
        this.enquiry = { name: '', email: '', phone: '', message: '', subject: '', subscribe: false };
      },
      (error) => {
        this.errorMessage = 'There was an error submitting your enquiry. Please try again.';
        this.successMessage = '';
      }
    );
  }

  isBusinessOpen(): boolean {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();
    
    // Sunday is closed
    if (day === 0) {
      return false;
    }
    
    // Monday to Saturday: 9:00 AM - 6:00 PM
    if (day >= 1 && day <= 6) {
      return hour >= 9 && hour < 18;
    }
    
    return false;
  }
}
