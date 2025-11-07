import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent (PL)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('powinien utworzyć aplikację', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`powinien mieć tytuł 'Zadanie — Junior Frontend Developer'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Zadanie — Junior Frontend Developer');
  });

  it('powinien wyrenderować nagłówek strony (hero)', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // Mniej wrażliwe: sprawdzamy, że nagłówek istnieje
    const heroHeading = compiled.querySelector('h1, .display-6');
    expect(heroHeading).toBeTruthy();
    expect((heroHeading?.textContent || '').trim().length).toBeGreaterThan(0);
  });
});
