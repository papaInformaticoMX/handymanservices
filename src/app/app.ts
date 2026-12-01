import { Component, afterNextRender, computed, signal } from '@angular/core';
import { initGtm, trackEvent } from './gtm';

type Lang = 'en' | 'es';

const CONTENT = {
  en: {
    brand: 'Christmas Decor',
    navGallery: 'My Home',
    navServices: 'Services',
    navSchedule: 'Hours',
    navContact: 'Book',
    badge: 'Mexico City',
    heroTitle: 'I help you leave your home just the way you like it',
    heroSubtitle: 'Christmas decorations, small fixes and a helping hand — done with care.',
    heroCta: 'Book on WhatsApp',
    heroNote: 'I speak English · By appointment only',
    galleryTitle: 'My home, decorated by me',
    servicesTitle: 'What I can do for you',
    servicesSubtitle: 'Tell me what you need and I’ll make it happen.',
    services: [
      { icon: '🎄', title: 'Christmas Tree', description: 'Set up, lights and decoration.' },
      { icon: '✨', title: 'Lights & Garlands', description: 'Indoors, balconies and windows.' },
      { icon: '🎀', title: 'Wreaths & Details', description: 'Wreaths, stockings and wall pieces.' },
      { icon: '🖼️', title: 'Hanging & Mounting', description: 'Frames, mirrors, shelves and TVs.' },
      { icon: '🛠️', title: 'Furniture Assembly', description: 'Flat-pack furniture, ready to use.' },
      { icon: '🔧', title: 'Small Repairs', description: 'Quick fixes around the house.' },
    ],
    scheduleTitle: 'When I’m available',
    scheduleIntro: 'By appointment only — message me first.',
    scheduleDays: 'Monday – Thursday',
    scheduleHours: '5:30 PM – 7:00 PM',
    scheduleNote: 'Evening visits, after work. Reserve ahead on WhatsApp.',
    stepsTitle: 'It’s that simple',
    steps: [
      { icon: '💬', title: 'Message me', text: 'Tell me what you need.' },
      { icon: '📅', title: 'Pick a time', text: 'We agree on the day and price.' },
      { icon: '🎄', title: 'Enjoy', text: 'I leave it just right.' },
    ],
    contactTitle: 'Let’s make your home feel like Christmas',
    contactSubtitle: 'Write me and I’ll answer personally.',
    contactCta: 'Message me on WhatsApp',
    footer: 'Christmas decor & handyman · Mexico City',
  },
  es: {
    brand: 'Decoración Navideña',
    navGallery: 'Mi Hogar',
    navServices: 'Servicios',
    navSchedule: 'Horario',
    navContact: 'Reservar',
    badge: 'Ciudad de México',
    heroTitle: 'Te ayudo a dejar tu hogar tal como te gusta',
    heroSubtitle: 'Decoración navideña, arreglos pequeños y una mano amiga — hechos con cariño.',
    heroCta: 'Reserva por WhatsApp',
    heroNote: 'Hablo inglés · Solo con cita previa',
    galleryTitle: 'Mi hogar, decorado por mí',
    servicesTitle: 'Lo que puedo hacer por ti',
    servicesSubtitle: 'Dime qué necesitas y lo hago realidad.',
    services: [
      { icon: '🎄', title: 'Árbol de Navidad', description: 'Armado, luces y decoración.' },
      { icon: '✨', title: 'Luces y Guirnaldas', description: 'Interiores, balcones y ventanas.' },
      { icon: '🎀', title: 'Coronas y Detalles', description: 'Coronas, calcetines y pared.' },
      { icon: '🖼️', title: 'Colgado e Instalación', description: 'Cuadros, espejos, repisas y TVs.' },
      { icon: '🛠️', title: 'Armado de Muebles', description: 'Muebles flat-pack, listos para usar.' },
      { icon: '🔧', title: 'Reparaciones Menores', description: 'Arreglos rápidos en casa.' },
    ],
    scheduleTitle: 'Cuándo estoy disponible',
    scheduleIntro: 'Solo con cita previa — escríbeme primero.',
    scheduleDays: 'Lunes a Jueves',
    scheduleHours: '5:30 PM – 7:00 PM',
    scheduleNote: 'Visitas por la tarde, después del trabajo. Reserva antes por WhatsApp.',
    stepsTitle: 'Así de simple',
    steps: [
      { icon: '💬', title: 'Escríbeme', text: 'Cuéntame qué necesitas.' },
      { icon: '📅', title: 'Elige horario', text: 'Acordamos el día y el precio.' },
      { icon: '🎄', title: 'Disfruta', text: 'Lo dejo tal como te gusta.' },
    ],
    contactTitle: 'Que tu hogar se sienta como Navidad',
    contactSubtitle: 'Escríbeme y te respondo personalmente.',
    contactCta: 'Escríbeme por WhatsApp',
    footer: 'Decoración navideña y handyman · Ciudad de México',
  },
} as const;

const WHATSAPP_PHONE = '525580120731';

/** Opening message sent to WhatsApp, matching the language of the page. */
const WHATSAPP_TEXT: Record<Lang, string> = {
  en: 'Hi! I’d like help leaving my home decorated for Christmas.',
  es: '¡Hola! Me gustaría que me ayudes a dejar mi hogar decorado para Navidad.',
};

function whatsappUrlFor(lang: Lang): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_TEXT[lang])}`;
}

/** Language priority: ?lang= URL param → saved choice → browser language → English. */
function detectInitialLang(): Lang {
  const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
  if (param === 'en' || param === 'es') return param;

  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'es') return saved;

  const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  return browserLangs.some((l) => l.toLowerCase().startsWith('es')) ? 'es' : 'en';
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly lang = signal<Lang>(detectInitialLang());
  protected readonly t = computed(() => CONTENT[this.lang()]);
  protected readonly whatsappUrl = computed(() => whatsappUrlFor(this.lang()));

  constructor() {
    this.applyLang(this.lang());
    initGtm();
    trackEvent('page_view', { lang: this.lang() });

    afterNextRender(() => this.observeSections());
  }

  protected setLang(lang: Lang) {
    this.lang.set(lang);
    localStorage.setItem('lang', lang);
    this.applyLang(lang);
    trackEvent('language_switch', { lang });
  }

  protected trackWhatsApp(location: string) {
    trackEvent('whatsapp_click', { location, lang: this.lang() });
  }

  /** Reports which sections visitors actually look at. */
  private observeSections() {
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting && id && !seen.has(id)) {
            seen.add(id);
            trackEvent('section_view', { section: id, lang: this.lang() });
          }
        }
      },
      { threshold: 0.4 },
    );
    for (const id of ['gallery', 'services', 'schedule', 'contact']) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  }

  private applyLang(lang: Lang) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);
    document.documentElement.lang = lang;
  }
}
