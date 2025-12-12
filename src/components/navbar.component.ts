
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-20 items-center">
          <div class="flex-shrink-0 flex items-center">
            <a routerLink="/" class="text-2xl font-bold text-slate-900 tracking-tight">
              Iconic <span class="text-amber-600">Coworking</span>
            </a>
          </div>
          
          <!-- Desktop Menu -->
          <div class="hidden md:flex space-x-8 items-center">
            <a routerLink="/" routerLinkActive="text-amber-600 font-semibold" [routerLinkActiveOptions]="{exact: true}" class="text-slate-600 hover:text-amber-600 transition-colors">Home</a>
            <a routerLink="/rooms" routerLinkActive="text-amber-600 font-semibold" class="text-slate-600 hover:text-amber-600 transition-colors">Rooms</a>
            <a routerLink="/contact" routerLinkActive="text-amber-600 font-semibold" class="text-slate-600 hover:text-amber-600 transition-colors">Contact</a>
            <a routerLink="/booking" class="bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
              Book Now
            </a>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden flex items-center">
            <button (click)="toggleMobileMenu()" class="text-slate-600 hover:text-slate-900 focus:outline-none p-2">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                @if (!mobileMenuOpen()) {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                } @else {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (mobileMenuOpen()) {
        <div class="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a (click)="closeMobileMenu()" routerLink="/" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-amber-600 hover:bg-slate-50">Home</a>
            <a (click)="closeMobileMenu()" routerLink="/rooms" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-amber-600 hover:bg-slate-50">Rooms</a>
            <a (click)="closeMobileMenu()" routerLink="/contact" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-amber-600 hover:bg-slate-50">Contact</a>
            <a (click)="closeMobileMenu()" routerLink="/booking" class="block px-3 py-2 rounded-md text-base font-medium text-amber-600 font-bold hover:bg-slate-50">Book Now</a>
          </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  mobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
}
