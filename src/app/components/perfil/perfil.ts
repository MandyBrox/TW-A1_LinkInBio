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

  enlaces = [
    {
      id: 1,
      titulo: 'Tienda de ropa',
      url: 'https://www.etsy.com/',
      icono: '🧶',
      color: '#FDE2E4'
    },
    {
      id: 2,
      titulo: 'Compra patrones',
      url: 'https://www.ravelry.com/',
      icono: '🧵',
      color: '#FAD2E1'
    },
    {
      id: 3,
      titulo: 'Todos los tutoriales',
      url: 'https://www.youtube.com/',
      icono: '▶️',
      color: '#E2ECE9'
    },
    {
      id: 4,
      titulo: 'Howl Cárdigan',
      url: 'https://www.etsy.com/',
      icono: '📷',
      color: '#BEE1E6'
    },
    {
      id: 5,
      titulo: 'One Piece amigurumis',
      url: 'https://www.etsy.com/',
      icono: '📌',
      color: '#DFE7FD'
    },
    {
      id: 6,
      titulo: 'Contacto y encargos',
      url: 'mailto:hola@entrehilos.com',
      icono: '💌',
      color: '#FDE2E4'
    }
  ];

  proyectoDestacado = {
    titulo: 'Bolso Primavera',
    descripcion: 'Un bolso tejido a mano con algodón y mucho color. ¡Perfecto para los días de buen tiempo!',
    imagen: '/cardigan-howl.jpg',
    url: 'https://www.ravelry.com/'
  };

  iconoInstagram = faInstagram;
  iconoPinterest = faPinterest;
  iconoYoutube = faYoutube;
  iconoTiktok = faTiktok;

}