import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { Boton } from './components/boton-enlace/boton-enlace';

@Component({
  selector: 'app-root',
  imports: [Perfil, Boton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}