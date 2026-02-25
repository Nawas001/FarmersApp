import { Component } from '@angular/core';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  product: any = {};
  products: any[] = [];
  categories: any[] = [
    { name: 'Vegetables' },
    { name: 'seeds' },
    { name: 'fertilizers' },
    { name: 'fruits' }, 
  ];
  farmers: any[] = [];

  ngOnInit() {
    this.products = JSON.parse(localStorage.getItem('products') || '[]');
    this.farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
  }

  addProduct() {

    if (
      !this.product.name ||
      !this.product.price ||
      !this.product.quantity ||
      !this.product.image ||
      !this.product.farmerId
    ) {
      alert('Please fill all fields');
      return;
    }

    const farmer = this.farmers.find(f => f.id == this.product.farmerId);

    this.product.id = Date.now();
    this.product.farmerName = farmer.name;
    this.product.farmerPhone = farmer.phone;
    this.product.farmerLocation = farmer.location;

    this.products.push({ ...this.product });
    localStorage.setItem('products', JSON.stringify(this.products));

    alert('Product added successfully 🌾');
    this.product = {};
  }

  uploadedImage: File | null = null;
  imagePreview: string | null = null;

onImageSelect(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.uploadedImage = file;

  const reader = new FileReader();
  reader.onload = () => {
    this.imagePreview = reader.result as string;
  
    this.product.image = this.imagePreview;
  };

  reader.readAsDataURL(file);
}


  openPreview() {
    // imagePreview already set
  }

  closePreview() {
    this.imagePreview = null;
  }

  downloadImage() {
    if (!this.imagePreview || !this.uploadedImage) return;

    const link = document.createElement('a');
    link.href = this.imagePreview;
    link.download = this.uploadedImage.name;
    link.click();
  }

  removeImage() {
    this.uploadedImage = null;
    this.imagePreview = null;
  }

}
