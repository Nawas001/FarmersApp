import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role: 'user' | 'farmer';
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private router: Router) {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUserSubject.next(JSON.parse(savedUser));
        }
    }

    isLoggedIn(): boolean {
        return !!this.currentUserSubject.value;
    }

    login(email: string, password: string): Observable<User> {
        // Mock login
        const user: User = { id: 1, name: 'John Doe', email: email, role: 'user', avatar: 'https://i.pravatar.cc/150?u=1' };
        this.saveUser(user);
        return of(user).pipe(delay(1000));
    }

    loginWithOtp(mobile: string, otp: string): Observable<User> {
        // Mock OTP login
        const user: User = { id: 2, name: 'Mobile User', email: mobile, role: 'user' };
        this.saveUser(user);
        return of(user).pipe(delay(1000));
    }

    loginSocial(provider: 'google' | 'facebook'): Observable<User> {
        // Mock Social Login
        const user: User = {
            id: 3,
            name: provider === 'google' ? 'Google User' : 'Facebook User',
            email: `user@${provider}.com`,
            role: 'user',
            avatar: provider === 'google' ? 'assets/google-icon.png' : 'assets/fb-icon.png'
        };
        this.saveUser(user);
        return of(user).pipe(delay(500));
    }

    guestCheckout() {
        const guest: User = { id: 0, name: 'Guest', email: 'guest@temp.com', role: 'user' };
        this.saveUser(guest);
        this.router.navigate(['/checkout']);
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    private saveUser(user: User) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
        if (user.id !== 0) { // Don't redirect guest to home immediately if not desired, but here we generally redirect
            this.router.navigate(['/']);
        }
    }
}
