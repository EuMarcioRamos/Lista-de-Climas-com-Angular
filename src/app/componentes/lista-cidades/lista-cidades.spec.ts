import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCidades } from './lista-cidades';

describe('ListaCidades', () => {
  let component: ListaCidades;
  let fixture: ComponentFixture<ListaCidades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCidades],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaCidades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
