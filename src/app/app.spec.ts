import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the navigation and the L·H monogram in the header', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#menu-principal')?.textContent).toContain('Servicios');
    const brand = compiled.querySelector('.header .brand');
    expect(brand?.getAttribute('aria-label')).toContain('Láser House');
    expect(brand?.querySelector('.monogram')?.textContent).toContain('L');
    expect(brand?.querySelector('.monogram')?.textContent).toContain('H');
  });
});
