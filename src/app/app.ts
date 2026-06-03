import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './componentes/header/header';
import { ListaCidades } from './componentes/lista-cidades/lista-cidades';


@Component({
  selector: 'app-root',
  imports: [Header,ListaCidades],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-climas');
}
