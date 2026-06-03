import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-cidade',
  imports: [],
  templateUrl: './card-cidade.html',
  styleUrl: './card-cidade.css',
})
export class CardCidade {
  clima=input.required<any>();
}
