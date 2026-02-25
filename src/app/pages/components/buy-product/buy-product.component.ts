import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-buy-product',
  templateUrl: './buy-product.component.html',
  styleUrls: ['./buy-product.component.css']
})
export class BuyProductComponent implements OnInit {
  items: any[] = [];
  total = 0;
  address = { name: '', street: '', city: '', zip: '', phone: '' };
  paymentMethod = 'cod';

  constructor(private router: Router) { }

  ngOnInit() {
    const directBuyProduct = history.state;
    if (directBuyProduct && directBuyProduct.id) {
      this.items = [directBuyProduct];
    } else {
      this.items = JSON.parse(localStorage.getItem('cart') || '[]');
    }

    if (this.items.length === 0) {
      this.router.navigate(['/']); // Redirect if empty
    }

    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.items.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  }

  placeOrder() {
    if (!this.address.name || !this.address.phone) {
      alert('Please fill in Name and Phone details');
      return;
    }

    const order = {
      id: Math.floor(Math.random() * 10000),
      date: new Date(),
      items: this.items,
      total: this.total,
      address: this.address,
      paymentMethod: this.paymentMethod,
      status: 'Placed'
    };

    // Save to orders
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart if it was a cart checkout
    if (!history.state.id) {
      localStorage.removeItem('cart');
    }

    alert('Order Placed Successfully! Order ID: ' + order.id);
    this.router.navigate(['/']); // Later navigate to Order History
  }
}
