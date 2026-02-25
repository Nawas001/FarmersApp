import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-crop-advisory',
  templateUrl: './crop-advisory.component.html',
  styleUrls: ['./crop-advisory.component.css']
})
export class CropAdvisoryComponent implements OnInit {
  weather = {
    temp: '28°C',
    condition: 'Sunny',
    humidity: '65%',
    wind: '12 km/h'
  };

  tips = [
    { title: 'Wheat Sowing', content: 'Best time for sowing wheat is Nov 1 - Nov 15 for optimal yield.' },
    { title: 'Pest Control', content: 'Use Neem oil spray for controlling aphids on vegetables.' },
    { title: 'Irrigation', content: 'Ensure proper drainage in fields before heavy rains expected next week.' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
