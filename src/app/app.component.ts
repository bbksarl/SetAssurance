import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChildren } from '@angular/core';

interface ServiceCard {
  number: string;
  title: string;
  icon: string;
  image: string;
  audiences: string[];
  description: string;
  highlights: string[];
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
  contactSent = false;
  selectedService: ServiceCard | null = null;

  private splashCloseTimer?: ReturnType<typeof setTimeout>;
  private splashHideTimer?: ReturnType<typeof setTimeout>;

  @ViewChildren('revealItem', { read: ElementRef })
  private revealItems!: QueryList<ElementRef<HTMLElement>>;

  readonly services: ServiceCard[] = [
    { number: '01', title: 'YONOU NDAW', icon: '🎓', image: 'https://www.umnews.org/-/media/umc-media/2013/10/21/13/00/umns13_088_2_lightbox.jpg?hash=613C1CD4B50C27253634132FA13C1495&mw=1200', audiences: ['Étudiants', 'Jeunes diplômés', 'Jeunes actifs', 'Jeunes couples'], description: 'Une protection accessible pour bien démarrer ses études, sa vie professionnelle et ses premiers projets.', highlights: ['Santé et accidents du quotidien', 'Responsabilité civile personnelle', 'Protection des effets personnels', 'Assistance dans les moments clés'] },
    { number: '02', title: 'SUTURA', icon: '♡', image: 'https://www.panos.co.uk/app/uploads/2014/09/JBG012-1001x1000.jpg', audiences: ['Couples', 'Jeunes mariés', 'Parents', 'Familles'], description: 'Une solution pensée pour protéger le foyer, les proches et les projets qui construisent la vie de famille.', highlights: ['Protection santé de la famille', 'Habitation et biens du foyer', 'Prévoyance et protection des proches', 'Accompagnement en cas de sinistre'] },
    { number: '03', title: 'SAMA GNAKHEU', icon: '▣', image: 'https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=900&q=85', audiences: ['Entrepreneurs', 'PME', 'Professions libérales', 'Commerçants'], description: 'Une couverture professionnelle pour sécuriser votre activité, vos équipes et votre développement.', highlights: ['Responsabilité civile professionnelle', 'Multirisque entreprise', 'Protection des locaux et équipements', 'Conseil dans la gestion des risques'] },
    { number: '04', title: 'TABAKH', icon: '⌂', image: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Bridge_Construction_workers.jpg', audiences: ['Promoteurs immobiliers', 'Entreprises de BTP', 'Investisseurs', 'Propriétaires'], description: 'Une protection dédiée à l’immobilier et à la construction, de la conception à la livraison.', highlights: ['Dommages aux biens immobiliers', 'Responsabilité des acteurs du chantier', 'Protection des équipements et matériaux', 'Accompagnement des investissements'] },
    { number: '05', title: 'MOBILITÉ & TRANSPORT', icon: '🚘', image: 'https://media.arto.se/app/uploads/sites/10/2019/05/lastbil-mindre-1.jpg?auto=format&crop=faces&facepad=10&fit=crop&h=630&q=70&w=1200', audiences: ['Entreprises de transport', 'Logistique', 'Flottes automobiles', 'Transporteurs indépendants'], description: 'Des garanties adaptées aux véhicules, aux marchandises et aux activités qui font circuler votre entreprise.', highlights: ['Assurance flotte et véhicules', 'Responsabilité civile transport', 'Protection des marchandises', 'Assistance et gestion des sinistres'] },
    { number: '06', title: 'VIP SIGNATURE', icon: '💎', image: 'https://www.africaninsuranceawards.org/uploads/content/panelist/portrait/portrait_small_c8262d6d-2085-4c28-b271-eefbe959554a.jpg', audiences: ['Dirigeants & investisseurs', 'Grand patrimoine', 'Professions libérales haut de gamme', 'Expatriés & diaspora', 'Protection globale sur-mesure'], description: 'Une approche confidentielle et sur-mesure pour protéger votre patrimoine, vos activités et votre famille.', highlights: ['Audit global de vos risques', 'Patrimoine immobilier et mobilier', 'Protection des personnes et responsabilités', 'Suivi privilégié et solutions internationales'], vip: true }
  ];

  readonly audiences: AudienceCard[] = [
    { label: 'Pour les particuliers', title: 'Votre sérénité au quotidien', image: 'https://www.panos.co.uk/app/uploads/2014/09/JBG012-1001x1000.jpg' },
    { label: 'Pour les professionnels', title: 'Vos ambitions bien protégées', image: 'https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=900&q=85' },
    { label: 'Pour les entreprises', title: 'Des risques maîtrisés', image: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Bridge_Construction_workers.jpg' }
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

  openServiceDetails(service: ServiceCard): void {
    this.selectedService = service;
  }

  closeServiceDetails(): void {
    this.selectedService = null;
  }

  submitContact(form: HTMLFormElement): void {
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    this.contactSent = true;
    form.reset();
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
