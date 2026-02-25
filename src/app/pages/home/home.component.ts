import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
 products = [
    { name: 'Fresh Vegetables', img: 'assets/vegetables.jpg' },
    { name: 'Seasonal Fruits', img: 'assets/fruits.jpg' },
    { name: 'Organic Grains', img: 'assets/grains.jpg' },
    { name: 'Fresh Herbs', img: 'assets/herbs.jpg' }
  ];

  currentIndex = 0;

  constructor() { }

  ngOnInit(): void { }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.products.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.products.length) % this.products.length;
  }

  getTransform() {
    return `translateX(-${this.currentIndex * 100}%)`;
  }

}
