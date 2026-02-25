import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-farmer-registration',
  templateUrl: './farmer-registration.component.html',
  styleUrls: ['./farmer-registration.component.css']
})
export class FarmerRegistrationComponent {
 farmer: any = {};
  farmers: any[] = [];

  constructor(private snackBar: MatSnackBar){}

  ngOnInit() {
    this.load();
  }

  load() {
    this.farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
  }

  addFarmer() {
    if (
      !this.farmer.name ||
      !this.farmer.land ||
      !this.farmer.location ||
      !this.farmer.phone
    ) {
      // alert('Please fill all fields');
       this.snackBar.open(
        'Please fill all field',
        'Close',
        {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        }
      );
      return;
    }
    
    if (this.farmer.phone.toString().length !== 10) {
      alert('Phone number must be 10 digits');
      return;
    }

    // 💰 Investment validation (positive number)
    if (this.farmer.investment <= 0) {
      alert('Investment must be greater than 0');
      return;
    }

    // ✅ Add farmer
    this.farmer.id = Date.now();
    this.farmers.push({ ...this.farmer });

    // 💾 Save to localStorage
    localStorage.setItem('farmers', JSON.stringify(this.farmers));

    // 🔄 Reset form
    this.farmer = {};

    alert('Farmer added successfully ✅');
  }


  deleteFarmer(id: number) {
    this.farmers = this.farmers.filter(f => f.id !== id);
    localStorage.setItem('farmers', JSON.stringify(this.farmers));
  }

  whatsapp() {
    window.open(
      'https://wa.me/919999999999?text=I want to buy your product',
      '_blank'
    );
  }
}
