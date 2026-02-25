import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.component.html',
  styleUrls: ['./product-gallery.component.css']
})
export class ProductGalleryComponent implements OnInit {

  products: any[] = [];
  filteredProducts: any[] = [];
  searchTerm = '';
  category = '';
  sortOption = 'default';

  mockProducts = [
    { id: 1, name: 'Organic Tomato', category: 'vegetables', price: 40, image: 'assets/vegetables.jpg', rating: 4.5 },
    { id: 2, name: 'Wheat Seeds', category: 'seeds', price: 120, image: 'assets/grains.jpg', rating: 4.8 },
    { id: 3, name: 'Natural Fertilizer', category: 'fertilizers', price: 350, image: 'assets/fertilizer.jpg', rating: 4.2 },
    { id: 4, name: 'Fresh Apples', category: 'fruits', price: 180, image: 'assets/fruits.jpg', rating: 4.7 },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,   
    private cartService: CartService,
    private toastService: ToastService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    const localProducts = JSON.parse(localStorage.getItem('products') || '[]');
    this.products = localProducts.length ? localProducts : this.mockProducts;

    this.route.queryParams.subscribe(params => {
      this.category = params['category'] || '';
      this.searchTerm = params['search'] || '';
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      const matchCategory = this.category ? p.category?.toLowerCase() === this.category.toLowerCase() : true;
      const matchSearch = this.searchTerm ? p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) : true;
      return matchCategory && matchSearch;
    });
    this.sortProducts();
  }

  sortProducts() {
    if (this.sortOption === 'price-low') {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (this.sortOption === 'price-high') {
      this.filteredProducts.sort((a, b) => b.price - a.price);
    }
  }

  onSortChange(value: string) {
    this.sortOption = value;
    this.sortProducts();
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
   alert('Added to Cart! 🛒');

    // this.toastService.show('Added to Cart! 🛒');
  }
}
