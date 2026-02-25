import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginMode: 'email' | 'otp' = 'email';
  email = '';
  password = '';
  mobile = '';
  otp = '';

  constructor(private authService: AuthService, private router: Router) { }

  toggleMode(mode: 'email' | 'otp') {
    this.loginMode = mode;
  }

  login() {
    if (this.loginMode === 'email') {
      if (this.email && this.password) {
        this.authService.login(this.email, this.password).subscribe(() => {
          // navigation handled in service or here if needed, service handles it for now
        });
      } else {
        alert('Please enter email and password');
      }
    } else {
      if (this.mobile && this.otp) {
        this.authService.loginWithOtp(this.mobile, this.otp).subscribe();
      } else {
        alert('Please enter mobile and OTP');
      }
    }
  }

  socialLogin(provider: 'google' | 'facebook') {
    this.authService.loginSocial(provider).subscribe();
  }

  guestCheckout() {
    this.authService.guestCheckout();
  }


}
