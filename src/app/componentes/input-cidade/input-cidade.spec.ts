import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputCidade } from './input-cidade';

describe('InputCidade', () => {
  let component: InputCidade;
  let fixture: ComponentFixture<InputCidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputCidade],
    }).compileComponents();

    fixture = TestBed.createComponent(InputCidade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
