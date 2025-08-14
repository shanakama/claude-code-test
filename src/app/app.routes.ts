import { Routes } from '@angular/router';
import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
  { path: '', component: ComingSoonComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];