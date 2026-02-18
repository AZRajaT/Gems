import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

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

  quickView(product: any): void {
    console.log('Quick view for product:', product);
    // Implement quick view functionality (e.g., open modal)
  }

  inquireNow(product: any): void {
    console.log('Inquire about product:', product);
    // Implement inquiry functionality (e.g., navigate to contact page with product info)
  }
}
