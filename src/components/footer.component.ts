
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-slate-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-2xl font-serif font-bold mb-4">Iconic Coworking Hotel</h3>
            <p class="text-slate-400 mb-4">
              A perfect blend of comfort and productivity in the heart of Addis Ababa.
            </p>
            <div class="flex space-x-4">
              <span class="text-amber-500">★★★★☆ 4.1 (11 Reviews)</span>
            </div>
          </div>
          <div>
            <h4 class="text-lg font-bold mb-4">Quick Links</h4>
            <ul class="space-y-2 text-slate-400">
              <li><a routerLink="/" class="hover:text-white transition-colors">Home</a></li>
              <li><a routerLink="/rooms" class="hover:text-white transition-colors">Rooms & Suites</a></li>
              <li><a routerLink="/booking" class="hover:text-white transition-colors">Reservations</a></li>
              <li><a routerLink="/contact" class="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-lg font-bold mb-4">Contact</h4>
            <ul class="space-y-2 text-slate-400">
              <li class="flex items-start">
                <span class="mr-2">📍</span>
                <span>1 Ethio China St, Addis Ababa<br>Kirkos, Ethiopia</span>
              </li>
              <li class="flex items-center">
                <span class="mr-2">📞</span>
                <span>094 155 5553</span>
              </li>
              <li class="flex items-center">
                <span class="mr-2">🕒</span>
                <span>Check-in: 2:00 PM<br>Check-out: 12:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          &copy; {{ currentYear }} Iconic Coworking Hotel. All rights reserved.
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
