import { Component, output } from '@angular/core';


@Component({
  selector: 'app-input-cidade',
  imports: [],
  templateUrl: './input-cidade.html',
  styleUrl: './input-cidade.css',
})
export class InputCidade {
  buscar = output<string>();

  aoBuscar(cidade:string){
    this.buscar.emit(cidade)
  }
}
