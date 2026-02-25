import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product: any;
  relatedProducts: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
    private toastService: ToastService
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadProduct(id);
    });
  }

  loadProduct(id: number) {
    // ... existing logic to load product mock ...
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const allProducts = products.length ? products : [
      { id: 1, name: 'Organic Tomato', category: 'vegetables', price: 40, image: 'assets/vegetables.jpg', rating: 4.5, description: 'Fresh organic tomatoes from local farms.' },
      { id: 2, name: 'Wheat Seeds', category: 'seeds', price: 120, image: 'assets/grains.jpg', rating: 4.8, description: 'High quality wheat seeds for better yield.' },
      { id: 3, name: 'Natural Fertilizer', category: 'fertilizers', price: 350, image: 'assets/fertilizer.jpg', rating: 4.2, description: 'Chemical-free natural fertilizer.' },
      { id: 4, name: 'Fresh Apples', category: 'fruits', price: 180, image: 'assets/fruits.jpg', rating: 4.7, description: 'Crisp and sweet fresh apples.' },
    ];

    this.product = allProducts.find((p: any) => p.id === id);
    if (this.product) {
      this.relatedProducts = allProducts.filter((p: any) => p.category === this.product.category && p.id !== id).slice(0, 3);
    }
  }

  addToCart() {
    this.cartService.addToCart(this.product);
    this.toastService.show('Added ' + this.product.name + ' to cart! 🛒');
  }

  buyNow() {
    this.router.navigate(['/buy-product'], { state: this.product });
  }
}
