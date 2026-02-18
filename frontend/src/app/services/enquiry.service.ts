import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface EnquiryData {
  name: string;
  mobileNumber: string;
  productName?: string;
  message?: string;
  requirement?: string;
}

export interface EnquiryResponse {
  _id?: string;
  name: string;
  mobileNumber: string;
  productName?: string;
  message?: string;
  requirement?: string;
  createdAt?: string;
  whatsappNotification: {
    success: boolean;
    messageId?: string;
    message: string;
    error?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  constructor(private apiService: ApiService) { }

  /**
   * Submit a new enquiry with automatic WhatsApp notification to admin
   * @param enquiryData Customer enquiry details
   * @returns Observable with enquiry data and WhatsApp notification status
   */
  submitEnquiry(enquiryData: EnquiryData): Observable<EnquiryResponse> {
    return this.apiService.createEnquiry(enquiryData);
  }

  /**
   * Format enquiry data for submission
   * @param name Customer name
   * @param mobileNumber Customer mobile number
   * @param productName Product name (optional)
   * @param message Customer message/requirement (optional)
   * @returns Formatted enquiry object
   */
  formatEnquiryData(
    name: string,
    mobileNumber: string,
    productName?: string,
    message?: string
  ): EnquiryData {
    return {
      name: name.trim(),
      mobileNumber: mobileNumber.trim(),
      productName: productName?.trim() || 'General Enquiry',
      message: message?.trim() || 'No specific message provided'
    };
  }

  /**
   * Validate mobile number (basic validation for Indian numbers)
   * @param mobileNumber Mobile number to validate
   * @returns boolean indicating validity
   */
  validateMobileNumber(mobileNumber: string): boolean {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(mobileNumber.replace(/\D/g, ''));
  }

  /**
   * Validate customer name
   * @param name Name to validate
   * @returns boolean indicating validity
   */
  validateName(name: string): boolean {
    return name.trim().length >= 2 && name.trim().length <= 50;
  }
}
