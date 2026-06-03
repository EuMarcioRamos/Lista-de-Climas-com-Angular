import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cidade } from '../interfaces/cidade';

@Injectable({
  providedIn: 'root',
})
export class ClimaService {
  private http = inject(HttpClient);
  private chave = '4b869f9ea5709c4c306cc5aaf0030890';
  private url = 'https://api.openweathermap.org/data/2.5/weather';

  getClima(cidade:string) {
    return this.http.get<Cidade>(
       `${this.url}?q=${encodeURI(cidade)}&appid=${this.chave}&units=metric&lang=pt_br`
    )
  }
}


