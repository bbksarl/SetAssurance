import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChildren } from '@angular/core';

interface ServiceCard {
  number: string;
  title: string;
  icon: string;
  image: string;
  audiences: string[];
  vip?: boolean;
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
export class AppComponent implements AfterViewInit, OnDestroy, OnInit {
  isMenuOpen = false;
  isSplashVisible = true;
  isSplashClosing = false;

  private splashCloseTimer?: ReturnType<typeof setTimeout>;
  private splashHideTimer?: ReturnType<typeof setTimeout>;

  @ViewChildren('revealItem', { read: ElementRef })
  private revealItems!: QueryList<ElementRef<HTMLElement>>;

  readonly services: ServiceCard[] = [
    { number: '01', title: 'YONOU NDAW', icon: '🎓', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85', audiences: ['Étudiants', 'Jeunes diplômés', 'Jeunes actifs', 'Jeunes couples'] },
    { number: '02', title: 'SUTURA', icon: '♡', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85', audiences: ['Couples', 'Jeunes mariés', 'Parents', 'Familles'] },
    { number: '03', title: 'SAMA GNAKHEU', icon: '▣', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85', audiences: ['Entrepreneurs', 'PME', 'Professions libérales', 'Commerçants'] },
    { number: '04', title: 'TABAKH', icon: '⌂', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85', audiences: ['Promoteurs immobiliers', 'Entreprises de BTP', 'Investisseurs', 'Propriétaires'] },
    { number: '05', title: 'MOBILITÉ & TRANSPORT', icon: '🚘', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=85', audiences: ['Entreprises de transport', 'Logistique', 'Flottes automobiles', 'Transporteurs indépendants'] },
    { number: '06', title: 'VIP SIGNATURE', icon: '💎', image: '/assets/vip-signature.png', audiences: ['Dirigeants & investisseurs', 'Grand patrimoine', 'Professions libérales haut de gamme', 'Expatriés & diaspora', 'Protection globale sur-mesure'], vip: true }
  ];

  readonly audiences: AudienceCard[] = [
    { label: 'Pour les particuliers', title: 'Votre sérénité au quotidien', image: 'https://images.unsplash.com/photo-1495001258031-d1b407bc1776?auto=format&fit=crop&w=900&q=85' },
    { label: 'Pour les professionnels', title: 'Vos ambitions bien protégées', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85' },
    { label: 'Pour les entreprises', title: 'Des risques maîtrisés', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85' }
  ];

  ngOnInit(): void {
    this.splashCloseTimer = setTimeout(() => {
      this.isSplashClosing = true;
    }, 1900);

    this.splashHideTimer = setTimeout(() => {
      this.isSplashVisible = false;
    }, 2850);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  ngAfterViewInit(): void {
    const elements = this.revealItems.toArray().map((item) => item.nativeElement);

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -45px' }
    );

    elements.forEach((element) => observer.observe(element));
  }

  ngOnDestroy(): void {
    if (this.splashCloseTimer) clearTimeout(this.splashCloseTimer);
    if (this.splashHideTimer) clearTimeout(this.splashHideTimer);
  }
}
