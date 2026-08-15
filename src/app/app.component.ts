import { Component } from '@angular/core';

interface ServiceCard {
  number: string;
  title: string;
  description: string;
  icon: string;
}

interface AudienceCard {
  label: string;
  title: string;
  image: string;
}

@Component({
  selector: 'set-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent {
  isMenuOpen = false;

  readonly services: ServiceCard[] = [
    { number: '01', title: 'Assurance automobile', description: 'Une protection claire pour vos déplacements, votre flotte et vos collaborateurs.', icon: '🚘' },
    { number: '02', title: 'Santé & prévoyance', description: 'Des garanties pensées pour prendre soin de vous et de vos équipes.', icon: '♡' },
    { number: '03', title: 'Habitation & biens', description: 'Protégez ce qui compte avec des solutions adaptées à votre quotidien.', icon: '⌂' },
    { number: '04', title: 'Professionnelle', description: 'Sécurisez votre activité, vos projets et votre responsabilité.', icon: '▣' }
  ];

  readonly audiences: AudienceCard[] = [
    { label: 'Pour les particuliers', title: 'Votre sérénité au quotidien', image: 'https://images.unsplash.com/photo-1495001258031-d1b407bc1776?auto=format&fit=crop&w=900&q=85' },
    { label: 'Pour les professionnels', title: 'Vos ambitions bien protégées', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85' },
    { label: 'Pour les entreprises', title: 'Des risques maîtrisés', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85' }
  ];

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
