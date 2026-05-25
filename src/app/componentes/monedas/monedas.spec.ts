import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Monedas } from './monedas';

describe('Monedas', () => {
  let component: Monedas;
  let fixture: ComponentFixture<Monedas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Monedas],
    }).compileComponents();

    fixture = TestBed.createComponent(Monedas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
