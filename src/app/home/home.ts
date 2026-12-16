import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  prenom = localStorage.getItem('prenom') ?? '';
  nom = localStorage.getItem('nom') ?? '';
}