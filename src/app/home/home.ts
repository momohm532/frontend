import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private auth = inject(AuthService);
  private router = inject(Router);

  prenom = localStorage.getItem('prenom') ?? '';
  nom = localStorage.getItem('nom') ?? '';

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}