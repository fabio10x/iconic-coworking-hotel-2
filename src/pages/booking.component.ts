
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [ReactiveFormsModule, FadeInDirective],
  template: `
    <div class="min-h-screen bg-slate-50 pt-32 pb-12">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden" appFadeIn>
          <div class="bg-slate-900 py-8 px-8">
            <h1 class="text-3xl font-serif font-bold text-white mb-2">Reserve Your Stay</h1>
            <p class="text-slate-400">Complete the form below to secure your room at Iconic Coworking Hotel.</p>
          </div>
          
          <div class="p-8">
            @if (submitted()) {
              <div class="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg text-center animate-pulse">
                <svg class="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <h3 class="text-xl font-bold mb-2">Reservation Request Sent!</h3>
                <p>We will contact you shortly at <strong>{{ bookingForm.get('email')?.value }}</strong> to confirm your booking.</p>
              </div>
            } @else {
              <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="space-y-6">
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Check-in Date</label>
                    <input type="date" formControlName="checkIn" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Check-out Date</label>
                    <input type="date" formControlName="checkOut" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">Room Type</label>
                  <select formControlName="roomType" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                    <option value="Deluxe Twin Room">Deluxe Twin Room</option>
                    <option value="Executive Double Room">Executive Double Room</option>
                    <option value="Standard Studio">Standard Studio</option>
                    <option value="Suite with Bathroom">Suite with Bathroom</option>
                  </select>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input type="text" formControlName="name" placeholder="John Doe" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" formControlName="phone" placeholder="+251 9..." class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input type="email" formControlName="email" placeholder="john@example.com" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors">
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">Special Requests</label>
                  <textarea formControlName="requests" rows="3" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"></textarea>
                </div>

                <button type="submit" [disabled]="bookingForm.invalid" class="w-full bg-amber-600 text-white font-bold py-3 rounded-lg hover:bg-amber-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  Confirm Booking
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class BookingComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  
  submitted = signal(false);

  bookingForm = this.fb.group({
    checkIn: ['', Validators.required],
    checkOut: ['', Validators.required],
    roomType: ['Deluxe Twin Room', Validators.required],
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    requests: ['']
  });

  constructor() {
    this.route.queryParams.subscribe(params => {
      if (params['room']) {
        this.bookingForm.patchValue({ roomType: params['room'] });
      }
    });
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      console.log(this.bookingForm.value);
      this.submitted.set(true);
    }
  }
}
