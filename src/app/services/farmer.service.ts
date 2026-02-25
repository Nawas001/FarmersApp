import { Injectable } from '@angular/core';
import { Farmer } from '../pages/models/farmer.model';

@Injectable({
  providedIn: 'root'
})
export class FarmerService {

  constructor() { }


  getFarmers(): Farmer[] {
    return JSON.parse(localStorage.getItem('farmers') || '[]');
  }

  addFarmer(farmer: Farmer) {
    let farmers = this.getFarmers();
    farmers.push(farmer);
    localStorage.setItem('farmers', JSON.stringify(farmers));
  }

  deleteFarmer(id: number) {
    let farmers = this.getFarmers().filter(f => f.id !== id);
    localStorage.setItem('farmers', JSON.stringify(farmers));
  }
}
