import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCidade } from './card-cidade';

describe('CardCidade', () => {
  let component: CardCidade;
  let fixture: ComponentFixture<CardCidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardCidade],
    }).compileComponents();

    fixture = TestBed.createComponent(CardCidade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
