import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Products } from './models/products';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
 // template: '<h1>Welcome to Angular!</h1>',
  styleUrl: './app.css'
})
export class App {
  private http = inject(HttpClient);
  productos: Products[] = [];
  protected readonly title = signal('Mi primar app en Angular');
  student = "Juan Reynoso Elias";
  isLoggedIn = true;

  operatingSystems = [{id: 'win', name: 'Windows'}, {id: 'osx', name: 'macOS'},
    {id: 'linux', name: 'Linux'}];

    hello(){
      let suma = 2 + 2;
      alert("La suma es:" + suma);
    }

    getProducts() {
    this.http.get<Products[]>('https://myapi.tesvg.com.mx/productos').subscribe({
    next: (respuesta) => {
      console.log('Datos recibidos:', respuesta);
      this.productos = respuesta;
    },
    error: (error) => {
      console.error('Error en la consulta:', error);
    }
  });
}

}
