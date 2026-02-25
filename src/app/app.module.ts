import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { NavbarComponent } from './pages/components/navbar/navbar.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BuyProductComponent } from './pages/components/buy-product/buy-product.component';
import { ProductGalleryComponent } from './pages/components/product-gallery/product-gallery.component';
import { AddProductComponent } from './pages/components/add-product/add-product.component';
import { ProductDetailsComponent } from './pages/components/product-details/product-details.component';
import { FarmerRegistrationComponent } from './pages/components/farmer-registration/farmer-registration.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BannerComponent } from './pages/components/banner/banner.component';
import { CartComponent } from './pages/cart/cart.component';
import { CropAdvisoryComponent } from './pages/crop-advisory/crop-advisory.component';
import { CommunityForumComponent } from './pages/community-forum/community-forum.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    DashboardComponent,
    NavbarComponent,
    BuyProductComponent,
    ProductGalleryComponent,
    AddProductComponent,
    FarmerRegistrationComponent,
    BannerComponent,
    ProductDetailsComponent,
    CartComponent,
    CropAdvisoryComponent,
    CommunityForumComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    MatSnackBarModule,
    FormsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'login', component: LoginComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'buy-product', component: BuyProductComponent },
      { path: 'product-gallery', component: ProductGalleryComponent },
      { path: 'product-details/:id', component: ProductDetailsComponent },
      { path: 'add-product', component: AddProductComponent },
      { path: 'farmer-registration', component: FarmerRegistrationComponent },
      { path: 'cart', component: CartComponent },
      { path: 'crop-advisory', component: CropAdvisoryComponent },
      { path: 'community-forum', component: CommunityForumComponent },
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
