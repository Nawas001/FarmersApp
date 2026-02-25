import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartKey = 'cart';
    private cartItems = new BehaviorSubject<any[]>([]);
    cartItems$ = this.cartItems.asObservable();

    constructor() {
        this.loadInitialCart();
    }

    private loadInitialCart() {
        const cart = this.getCart();
        this.cartItems.next(cart);
    }

    getCart(): any[] {
        try {
            const cartData = localStorage.getItem(this.cartKey);
            return cartData ? JSON.parse(cartData) : [];
        } catch (error) {
            console.error('Error parsing cart data', error);
            return [];
        }
    }

    addToCart(product: any) {
        const currentCart = this.getCart();
        const existingItem = currentCart.find((item: any) => item.id === product.id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            currentCart.push({ ...product, quantity: 1 });
        }

        this.saveCart(currentCart);
    }

    updateQuantity(productId: number, quantity: number) {
        let currentCart = this.getCart();
        const item = currentCart.find((p: any) => p.id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                currentCart = currentCart.filter((p: any) => p.id !== productId);
            }
        }
        this.saveCart(currentCart);
    }

    removeFromCart(productId: number) {
        const currentCart = this.getCart().filter((item: any) => item.id !== productId);
        this.saveCart(currentCart);
    }

    clearCart() {
        this.saveCart([]);
    }

    private saveCart(cart: any[]) {
        try {
            localStorage.setItem(this.cartKey, JSON.stringify(cart));
            this.cartItems.next(cart);
        } catch (error) {
            console.error('Error saving cart data', error);
        }
    }
}
