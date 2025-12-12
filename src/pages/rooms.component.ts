
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../directives/fade-in.directive';
import { CurrencyPipe } from '@angular/common';

interface Room {
  id: number;
  name: string;
  price: number;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [RouterLink, FadeInDirective, CurrencyPipe],
  template: `
    <div class="bg-slate-50 min-h-screen pt-20 pb-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div class="text-center mb-16" appFadeIn>
          <h1 class="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Our Accommodations</h1>
          <p class="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose from our range of meticulously designed rooms, perfect for work and relaxation.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          @for (room of rooms; track room.id) {
            <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group" appFadeIn>
              <div class="relative h-64 overflow-hidden">
                <img [src]="room.image" [alt]="room.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent w-full p-4">
                  <span class="text-white font-bold text-lg">{{ room.price | currency:'ETB ':'symbol':'1.0-0' }} <span class="text-sm font-normal">/ night</span></span>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-2xl font-serif font-bold text-slate-900 mb-3">{{ room.name }}</h3>
                <div class="flex flex-wrap gap-2 mb-6">
                  @for (feature of room.features; track feature) {
                    <span class="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">{{ feature }}</span>
                  }
                </div>
                <div class="flex items-center justify-between">
                  <a routerLink="/booking" [queryParams]="{room: room.name}" class="w-full text-center bg-slate-900 text-white py-3 rounded-lg hover:bg-amber-600 transition-colors font-medium">
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class RoomsComponent {
  rooms: Room[] = [
    {
      id: 1,
      name: 'Deluxe Twin Room',
      price: 3248,
      image: 'https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/c77e60af.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      features: ['2 Twin Beds', 'Free Wi-Fi', 'City View', 'Work Desk', 'Breakfast Included']
    },
    {
      id: 2,
      name: 'Executive Double Room',
      price: 3286,
      image: 'https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/5ff30dc5.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      features: ['1 King Bed', 'Free Wi-Fi', 'Balcony', 'Coworking Access', 'Mini Bar']
    },
    {
      id: 3,
      name: 'Standard Studio',
      price: 3250,
      image: 'https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/3969edf2.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      features: ['1 Queen Bed', 'En-suite Bathroom', 'TV', 'Room Service']
    },
    {
      id: 4,
      name: 'Suite with Bathroom',
      price: 4100,
      image: 'https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/a0b8201c.jpg?impolicy=fcrop&w=1200&h=800&quality=medium',
      features: ['Luxury Bath', 'Separate Living Area', 'Premium Amenities', 'Free Parking']
    }
  ];
}
