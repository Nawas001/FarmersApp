import { Route, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css']
})
export class BannerComponent implements OnInit {

  constructor(private Router: Router) { }
  slides = [
    { image: 'assets/banner1.jpg', title: 'Fresh from Farm', subtitle: 'Get 100% Organic Vegetables' },
    { image: 'assets/banner2.jpg', title: 'Support Farmers', subtitle: 'Direct Farm to Table' },
    { image: 'assets/banner3.jpg', title: 'Best Quality Seeds', subtitle: 'Grow your own garden' }
  ];
  currentSlide = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  gotToProducts() {
    this.Router.navigate(['/product-gallery']);
  }
}
