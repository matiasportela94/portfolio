// Todo el movimiento con JS del sitio. Lo demás (apariciones, intro, vapor, niebla) es CSS.
// Navegación entre páginas = carga completa (view transitions cross-document), así que este módulo
// corre una vez por página y no necesita limpieza.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const motion = root.classList.contains('motion');

// Un solo reloj: Lenis avanza con el ticker de GSAP.
if (motion) {
  const lenis = new Lenis({ anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// La barra se corre al bajar y vuelve al subir.
ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate: (self) => root.classList.toggle('frame-away', self.direction === 1 && self.scroll() > 160),
});

clock();
if (motion) heroCamera();

// ---------------------------------------------------------------------------------------------

// Hora real en Río Negro (UTC−3, zona America/Argentina/Salta en la base tz) y saludo acorde.
function clock() {
  const el = document.querySelector<HTMLElement>('[data-clock]');
  const greet = document.querySelector<HTMLElement>('[data-greeting]');
  if (!el) return;
  const locale = el.dataset.lang === 'en' ? 'en-US' : 'es-AR';
  const tick = () => {
    const now = new Date();
    const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: locale === 'es-AR' ? 'h23' : 'h12', timeZone: 'America/Argentina/Salta' }).format(now);
    const hour = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/Argentina/Salta' }).format(now);
    el.textContent = `${time} ${el.dataset.suffix}`;
    if (greet) greet.textContent = greet.dataset[hour >= 5 && hour < 13 ? 'morning' : hour >= 13 && hour < 20 ? 'afternoon' : 'night'] ?? '';
  };
  tick();
  setInterval(tick, 30_000); // ponytail: precisión de minuto alcanza para un reloj de pared
}

// Momento firma: la cámara atraviesa el bosque y entra en la pantalla de la laptop.
// Toda la escena cuelga de un solo valor: el progreso del scroll del hero (0 a 1).
function heroCamera() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const camera = hero.querySelector<HTMLElement>('[data-camera]')!;
  const screen = hero.querySelector<HTMLElement>('[data-screen]')!;
  const layer = (name: string) => hero.querySelector(`[data-layer="${name}"]`);

  // Centro de la pantalla relativo a la cámara, medido sin transforms (offset*), así se puede
  // recalcular en cualquier punto del scroll.
  const frame = () => {
    let x = screen.offsetWidth / 2, y = screen.offsetHeight / 2;
    for (let n: HTMLElement | null = screen; n && n !== camera; n = n.offsetParent as HTMLElement | null) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    const scale = Math.max(innerWidth / screen.offsetWidth, innerHeight / screen.offsetHeight) * 1.04;
    return { x, y, scale };
  };

  const tl = gsap.timeline({
    defaults: { ease: 'none', duration: 1 },
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
  });
  tl.to('[data-hero-copy]', { y: -90, autoAlpha: 0, duration: 0.22 }, 0)
    .to(layer('far'), { scale: 1.1, svgOrigin: '800 760' }, 0)
    .to(layer('mid'), { scale: 1.2, svgOrigin: '800 780' }, 0)
    .to(layer('lake'), { scale: 1.3, svgOrigin: '800 900' }, 0)
    .to(layer('ground'), { scale: 1.5, svgOrigin: '800 1000' }, 0)
    .to(layer('near-left'), { x: -520, scale: 1.5, svgOrigin: '0 1000' }, 0)
    .to(layer('near-right'), { x: 520, scale: 1.5, svgOrigin: '1600 1000' }, 0)
    .to(camera, {
      transformOrigin: () => { const f = frame(); return `${f.x}px ${f.y}px`; },
      x: () => innerWidth / 2 - frame().x,
      y: () => innerHeight / 2 - frame().y,
      scale: () => frame().scale,
      ease: 'power2.in',
      duration: 0.78,
    }, 0.12)
    .to(screen.children, { autoAlpha: 0, duration: 0.14 }, 0.68);

  // Un poco de deriva con el puntero (solo con mouse), antes de scrollear ya responde.
  if (matchMedia('(pointer: fine)').matches) {
    const drift = (['far', 'mid', 'lake'] as const).map((name) => gsap.quickTo(layer(name), 'x', { duration: 1.2, ease: 'power3' }));
    addEventListener('pointermove', (e) => {
      const p = e.clientX / innerWidth - 0.5;
      drift.forEach((to, i) => to(p * -(10 + i * 12)));
    }, { passive: true });
  }
}
