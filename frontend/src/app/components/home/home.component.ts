import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: any[] = [];
  enquiry = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };
  successMessage = '';
  errorMessage = '';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.apiService.getProducts().subscribe(
      (data) => {
        this.products = data;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }

  onSubmit(): void {
    this.apiService.createEnquiry(this.enquiry).subscribe(
      (response) => {
        this.successMessage = 'Your enquiry has been submitted successfully!';
        this.errorMessage = '';
        this.enquiry = { name: '', email: '', phone: '', message: '' };
      },
      (error) => {
        this.errorMessage = 'There was an error submitting your enquiry. Please try again.';
        this.successMessage = '';
      }
    );
  }
}
