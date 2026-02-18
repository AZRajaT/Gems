import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  isLoggedIn = false;
  loginCredentials = { username: '', password: '' };
  loginError = '';

  products: any[] = [];
  enquiries: any[] = [];
  editingProduct: any = null;
  newProduct = { name: '', description: '', price: 0, image: '', category: 'spare parts' };

  // New properties for enhanced functionality
  activeTab: string = 'products';
  currentTime: Date = new Date();
  filteredProducts: any[] = [];

  constructor(private authService: AuthService, private apiService: ApiService) { }

  ngOnInit(): void {
    this.checkAuth();
    this.updateCurrentTime();
    setInterval(() => this.updateCurrentTime(), 1000);
  }

  updateCurrentTime(): void {
    this.currentTime = new Date();
  }

  checkAuth(): void {
    this.authService.isAuthenticated().subscribe(isAuth => {
      this.isLoggedIn = isAuth;
      if (this.isLoggedIn) {
        this.loadProducts();
        this.loadEnquiries();
      }
    });
  }

  login(): void {
    this.authService.login(this.loginCredentials).subscribe(
      (response) => {
        this.loginError = '';
        this.isLoggedIn = true;
        this.loadProducts();
        this.loadEnquiries();
      },
      (error) => {
        this.loginError = 'Invalid credentials';
      }
    );
  }

  logout(): void {
    this.authService.logout();
    this.isLoggedIn = false;
  }

  loadProducts(): void {
    this.apiService.getProducts().subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
    });
  }

  loadEnquiries(): void {
    this.apiService.getEnquiries().subscribe(enquiries => {
      this.enquiries = enquiries;
    });
  }

  addProduct(): void {
    this.apiService.createProduct(this.newProduct).subscribe(() => {
      this.loadProducts();
      this.newProduct = { name: '', description: '', price: 0, image: '', category: 'spare parts' };
    });
  }

  editProduct(product: any): void {
    this.editingProduct = { ...product };
  }

  updateProduct(): void {
    if (this.editingProduct) {
      this.apiService.updateProduct(this.editingProduct._id, this.editingProduct).subscribe(() => {
        this.loadProducts();
        this.editingProduct = null;
      });
    }
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.apiService.deleteProduct(id).subscribe(() => {
        this.loadProducts();
      });
    }
  }

  deleteEnquiry(id: string): void {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      this.apiService.deleteEnquiry(id).subscribe(() => {
        this.loadEnquiries();
      });
    }
  }

  cancelEdit(): void {
    this.editingProduct = null;
  }

  // New methods for enhanced functionality
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getActiveProducts(): number {
    return this.products.length;
  }

  getPendingEnquiries(): number {
    return this.enquiries.filter(e => e.status === 'pending').length;
  }

  resetForm(): void {
    this.newProduct = { name: '', description: '', price: 0, image: '', category: 'spare parts' };
  }

  searchProducts(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    if (searchTerm === '') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
    }
  }
}
