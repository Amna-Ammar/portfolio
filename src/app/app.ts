import { AfterViewInit, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';
import Lenis from 'lenis';
import { CERTS, EDUCATION, HOPS, JOBS, LAYERS, PROFILE, PROJECTS } from './resume.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly hops = HOPS;
  readonly layers = LAYERS;
  readonly jobs = JOBS;
  readonly projects = PROJECTS;
  readonly education = EDUCATION;
  readonly certs = CERTS;

  readonly active = signal(0);
  readonly noWebgl = signal(false);

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('stage');
  private lenis?: Lenis;
  private scene?: { setProgress(p: number): void; dispose(): void };
  private observer?: IntersectionObserver;
  private frame = 0;
  private destroyed = false;
  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  async ngAfterViewInit() {
    this.lenis = new Lenis({ lerp: this.reduced ? 1 : 0.085, smoothWheel: !this.reduced });

    this.observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach(el => this.observer!.observe(el));

    const tick = (time: number) => {
      this.lenis!.raf(time);
      this.track();
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);

    try {
      // Three.js is loaded lazily so the text appears first.
      const { createScene } = await import('./scene');
      if (this.destroyed) return;
      this.scene = createScene(this.canvas().nativeElement, this.reduced);
    } catch (error) {
      console.warn('3D scene unavailable', error);
      this.noWebgl.set(true);
    }
  }

  /** Turns the scroll position into a station number such as 2.4. */
  private track() {
    const sections = HOPS.map(h => document.getElementById(h.id)!);
    const mid = scrollY + innerHeight / 2;
    const centres = sections.map((s, i) =>
      i === 0 ? innerHeight / 2 : s.offsetTop + Math.min(s.offsetHeight, innerHeight) / 2);
    const max = document.documentElement.scrollHeight - innerHeight / 2;
    centres[centres.length - 1] = Math.min(centres.at(-1)!, max);
    let p = 0;
    for (let i = 0; i < centres.length - 1; i++) {
      if (mid >= centres[i]) p = i + Math.min(1, (mid - centres[i]) / (centres[i + 1] - centres[i]));
    }
    this.scene?.setProgress(p);
    this.active.set(Math.round(p));
  }

  go(id: string, event: Event) {
    event.preventDefault();
    this.lenis?.scrollTo(id === 'top' ? 0 : `#${id}`);
  }

  ngOnDestroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
    this.lenis?.destroy();
    this.scene?.dispose();
  }
}
