import { Component } from '@angular/core';
import { ListaEnlaces } from '../lista-enlaces/lista-enlaces';
import { Destacado } from '../destacado/destacado';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faInstagram,
  faPinterest,
  faYoutube,
  faTiktok
} from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-perfil',
  imports: [ListaEnlaces, FontAwesomeModule, Destacado],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {

  temaOscuro = false;

  cambiarTema() {
    this.temaOscuro = !this.temaOscuro;
  }

  enlaces = [
    {
      id: 1,
      titulo: 'Tienda prendas terminadas',
      url: 'https://www.etsy.com/',
      color: '#FDE2E4'
    },
    {
      id: 2,
      titulo: 'Compra patrones',
      url: 'https://www.ravelry.com/',
      color: '#FAD2E1'
    },
    {
      id: 3,
      titulo: 'Todos los tutoriales',
      url: 'https://www.youtube.com/',
      color: '#E2ECE9'
    },
    {
      id: 4,
      titulo: 'Forth Wing Andarna',
      url: 'https://www.etsy.com/',
      color: '#BEE1E6'
    },
    {
      id: 5,
      titulo: 'One Piece amigurumis',
      url: 'https://www.etsy.com/',
      color: '#DFE7FD'
    },
    {
      id: 6,
      titulo: 'Contacto y encargos',
      url: 'mailto:hola@entrehilos.com',
      color: '#FDE2E4'
    }
  ];

  proyectoDestacado = {
    titulo: 'Howl Cárdigan',
    descripcion: 'Inspirado en El Castillo Ambulante',
    imagen: '/cardigan-howl.jpg',
    url: 'https://www.ravelry.com/'
  };

  iconoInstagram = faInstagram;
  iconoPinterest = faPinterest;
  iconoYoutube = faYoutube;
  iconoTiktok = faTiktok;

}