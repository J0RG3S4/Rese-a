import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';
import { CInfoLibroComponent } from '../modulo-reseña/c-info-libro/c-info-libro.component';
import { CVistaComentarioComponent } from '../modulo-reseña/c-vista-comentario/c-vista-comentario.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonContent, 
    IonButton, 
    IonIcon, 
    CInfoLibroComponent, 
    CVistaComentarioComponent
  ],
})
export class HomePage implements OnInit {

  contenidoRevelado: boolean = false;
  
  miInfoLibro = {
    titulo: 'Cien Años de Soledad',
    autor: 'Gabriel García Márquez',
    imagen: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQpdUI2rvQASUP7S7Lsw8dpNmfqLmKzm7LvoolhwI06gQzZswkSioxhf8WTElZ1BtI-pfD_DoGbstcnuaCGkGymZWFh7SD9n3Pg5XPizGVq&usqp=CAc',
    chips: ['Realismo Mágico', '471 páginas', '1967'],
    resena: 'Una obra maestra del realismo mágico que narra la historia de la familia Buendía a lo largo de siete generaciones en el pueblo ficticio de Macondo.'
  }

  constructor() {
    addIcons({ checkmarkCircleOutline });
  }

  ngOnInit() {}

  revelarInformacion() {
    this.contenidoRevelado = true;
  }
}