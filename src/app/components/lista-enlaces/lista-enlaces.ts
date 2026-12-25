import { Component, input } from '@angular/core';
import { BotonEnlace } from '../boton-enlace/boton-enlace';

@Component({
  selector: 'app-lista-enlaces',
  imports: [BotonEnlace],
  templateUrl: './lista-enlaces.html',
  styleUrl: './lista-enlaces.css',
})
export class ListaEnlaces {
  enlaces = input.required<{
    id: number;
    titulo: string;
    url: string;
    icono: string;
    color: string;
  }[]>();
}