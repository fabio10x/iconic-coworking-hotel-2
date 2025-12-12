
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FadeInDirective],
  template: `
    <!-- Hero Section -->
    <div class="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img src="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/c77e60af.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
             alt="Hotel Interior" 
             class="w-full h-full object-cover brightness-50">
      </div>
      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto" appFadeIn>
        <span class="text-amber-400 font-bold tracking-widest uppercase mb-4 block">Welcome to Addis Ababa</span>
        <h1 class="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Work, Rest, & <br> Innovate
        </h1>
        <p class="text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
          Experience the perfect fusion of a luxury hotel and a state-of-the-art coworking space in the heart of Kirkos.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/booking" class="px-8 py-4 bg-amber-600 text-white rounded-full font-bold text-lg hover:bg-amber-700 transition-all hover:scale-105 shadow-xl">
            Check Availability
          </a>
          <a routerLink="/rooms" class="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-slate-900 transition-all">
            View Rooms
          </a>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16" appFadeIn>
          <h2 class="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Why Choose Iconic?</h2>
          <div class="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div class="text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors" appFadeIn>
            <div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-3xl">💼</span>
            </div>
            <h3 class="text-xl font-bold mb-3">Coworking Space</h3>
            <p class="text-slate-600">High-speed internet, ergonomic desks, and meeting rooms designed for the modern digital nomad.</p>
          </div>
          <div class="text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors" appFadeIn>
            <div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-3xl">🛏️</span>
            </div>
            <h3 class="text-xl font-bold mb-3">Premium Comfort</h3>
            <p class="text-slate-600">Sleep soundly in our meticulously designed rooms featuring plush bedding and city views.</p>
          </div>
          <div class="text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors" appFadeIn>
            <div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-3xl">📍</span>
            </div>
            <h3 class="text-xl font-bold mb-3">Prime Location</h3>
            <p class="text-slate-600">Located in Kirkos, close to Meskel Square, history museums, and upscale restaurants.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Preview Room Section -->
    <section class="py-24 bg-slate-900 text-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center gap-16">
          <div class="md:w-1/2" appFadeIn>
            <img src="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/5ff30dc5.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
                 alt="Luxury Room" 
                 class="rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 w-full object-cover h-[400px]">
          </div>
          <div class="md:w-1/2" appFadeIn>
            <h2 class="text-3xl md:text-5xl font-serif font-bold mb-6">Relax in Style</h2>
            <p class="text-slate-400 text-lg mb-8 leading-relaxed">
              Our rooms are designed to be your sanctuary. Whether you are visiting for business or leisure, our twin and double beds offer the perfect retreat after a busy day in Addis Ababa.
            </p>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-slate-300">
                <span class="text-amber-500 mr-3">✓</span> Free High-Speed Wi-Fi
              </li>
              <li class="flex items-center text-slate-300">
                <span class="text-amber-500 mr-3">✓</span> Complimentary Parking
              </li>
              <li class="flex items-center text-slate-300">
                <span class="text-amber-500 mr-3">✓</span> 24/7 Room Service
              </li>
            </ul>
            <a routerLink="/rooms" class="inline-block border border-amber-500 text-amber-500 px-8 py-3 rounded hover:bg-amber-500 hover:text-white transition-colors uppercase tracking-wider text-sm font-bold">
              Explore Rooms
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}
