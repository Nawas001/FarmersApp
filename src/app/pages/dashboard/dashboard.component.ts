import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // Admin/Farmer Stats
  totalFarmers = 0;
  totalProducts = 0;
  totalInvestment = 0;

  // User Stats
  currentUser: any;
  orders: any[] = [];
  role = 'user'; // 'user' or 'farmer'

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.role = user?.role || 'user';
      if (this.role === 'farmer') {
        this.loadFarmerStats();
      }
      this.loadOrders();
    });
  }

  loadFarmerStats() {
    const farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
    const products = JSON.parse(localStorage.getItem('products') || '[]');

    this.totalFarmers = farmers.length;
    this.totalProducts = products.length;

    this.totalInvestment = farmers.reduce(
      (sum: number, f: any) => sum + Number(f.investment || 0),
      0
    );
  }

  loadOrders() {
    // In real app, filter by user ID. Here show all for demo or just mock.
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    this.orders = allOrders; // Show all for now as mock
  }
}
