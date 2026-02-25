import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total = 0;

  constructor(private cartService: CartService) { }

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  }

  updateQuantity(item: any, change: number) {
    const newQty = (item.quantity || 1) + change;
    this.cartService.updateQuantity(item.id, newQty);
  }

  removeItem(item: any) {
    this.cartService.removeFromCart(item.id);
  }
}
