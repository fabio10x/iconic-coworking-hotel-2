
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { RoomsComponent } from './pages/rooms.component';
import { BookingComponent } from './pages/booking.component';
import { ContactComponent } from './pages/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'rooms', component: RoomsComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
