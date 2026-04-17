import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonIcon, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { star, starOutline, pencil } from 'ionicons/icons';
import { RouterModule, RouterLink } from '@angular/router';
import { ResenaService } from 'src/app/services/resena';


@Component({
  selector: 'app-c-vista-comentario',
  standalone: true,
  imports: [CommonModule, IonCard, IonIcon, IonButton, RouterModule, RouterLink],
  templateUrl: './c-vista-comentario.component.html',
  styleUrls: ['./c-vista-comentario.component.scss']
})

export class CVistaComentarioComponent {

  comentarios: any[] = [];
  
  constructor(private resenaService: ResenaService) {
    addIcons({ star, starOutline, pencil });
  }

  ngOnInit() {
    this.comentarios = this.resenaService.getComentarios();
  }

  generarEstrellas(total: number): number[] {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  estrellaLlena(indice: number, calificacion: number): boolean {
    return indice <= calificacion;
  }
}