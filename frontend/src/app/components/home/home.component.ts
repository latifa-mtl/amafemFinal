import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  faCoffee = faCoffee;
  currentSlide = 0;
  intervalId: any;

  slides = [
    {
      image: '../../../assets/images/images/amafem2.jpg',
      title: 'Séminaires scientifiques',
      description: 'Des conférences interactives animées par des chercheurs pour explorer les avancées récentes en mathématiques.'
    },
    {
      image: '../../../assets/images/images/amafem1.jpg',
      title: 'Workshops scientifiques',
      description: 'Des ateliers pratiques pour approfondir des thématiques mathématiques à travers des activités collaboratives.'
    },
    {
      image: '../../../assets/images/images/amafem3.jpg',
      title: 'Ateliers de vulgarisation des mathématiques, jeux mathématiques',
      description: 'Des activités ludiques pour rendre les mathématiques accessibles et amusantes à tous les publics.'
    }
  ];
  

  

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }
}
