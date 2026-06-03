import { Component, inject, signal } from '@angular/core';
import { ClimaService } from '../../servicos/clima';

import { InputCidade } from '../input-cidade/input-cidade';
import { BuscaCidade } from '../busca-cidade/busca-cidade';
import { CardCidade } from '../card-cidade/card-cidade';

@Component({
  selector: 'app-lista-cidades',
  imports: [InputCidade, BuscaCidade, CardCidade],
  templateUrl: './lista-cidades.html',
  styleUrl: './lista-cidades.css',

})
export class ListaCidades {
  private clima = inject(ClimaService);
  cidades = signal<any[]>([]);

  buscarClima(cidade:string){
    this.clima.getClima(cidade).subscribe(dados => {
      this.cidades.update(lista => [...lista, dados]);
    })
  }
}
