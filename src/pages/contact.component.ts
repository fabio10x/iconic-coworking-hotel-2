
import { Component } from '@angular/core';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FadeInDirective],
  template: `
    <div class="min-h-screen bg-slate-50 pt-20">
      
      <!-- Header -->
      <div class="bg-slate-900 py-20 text-center">
        <h1 class="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Contact Us</h1>
        <p class="text-slate-400 max-w-2xl mx-auto px-4">Have questions? We are here to help you plan your stay.</p>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <!-- Contact Info -->
          <div class="space-y-8" appFadeIn>
            <div class="bg-white p-8 rounded-2xl shadow-md border-l-4 border-amber-500">
              <h3 class="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h3>
              
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="bg-amber-100 p-3 rounded-full mr-4 text-amber-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-800">Address</h4>
                    <p class="text-slate-600">1 Ethio China St, Addis Ababa</p>
                    <p class="text-slate-500 text-sm">Kirkos, Ethiopia (XQJ7+J7)</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="bg-amber-100 p-3 rounded-full mr-4 text-amber-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-800">Phone</h4>
                    <p class="text-slate-600">094 155 5553</p>
                    <p class="text-slate-500 text-sm">Available 24/7</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="bg-amber-100 p-3 rounded-full mr-4 text-amber-600">
                     <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-800">Email</h4>
                    <p class="text-slate-600">reservations&#64;iconic-coworking.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="bg-white p-8 rounded-2xl shadow-md">
                <h3 class="text-xl font-bold mb-4">Location Summary</h3>
                <p class="text-slate-600 mb-2"><strong>Neighborhood:</strong> Kirkos</p>
                <p class="text-slate-600">
                    A government hub with events in Meskel Square, history museums, and upscale restaurants. 
                    Conveniently located for business and leisure travelers.
                </p>
            </div>
          </div>

          <!-- Map Placeholder -->
          <div class="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden shadow-lg relative group" appFadeIn>
             <!-- Static Map Image simulation -->
             <div class="absolute inset-0 bg-slate-300 flex items-center justify-center">
                <div class="text-center p-6">
                    <p class="text-slate-500 font-bold text-lg mb-2">Interactive Map</p>
                    <p class="text-slate-400">1 Ethio China St, Addis Ababa</p>
                    <div class="mt-4 p-4 bg-white/50 rounded-lg inline-block">
                        <span class="text-amber-600 font-bold text-2xl">📍</span>
                    </div>
                </div>
             </div>
             <!-- In a real app, embed Google Maps iframe here -->
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.597656683526!2d38.7615!3d9.0085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85c1c0a00001%3A0x0!2s1%20Ethio%20China%20St%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1620000000000!5m2!1sen!2set" 
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy"
                class="absolute inset-0 opacity-80 hover:opacity-100 transition-opacity">
            </iframe>
          </div>

        </div>
      </div>
    </div>
  `
})
export class ContactComponent {}
