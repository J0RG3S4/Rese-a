import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButton, IonTextarea, IonCard, IonIcon, IonProgressBar, IonCol, IonRow, IonGrid } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { star, starOutline, bookOutline } from 'ionicons/icons';
import { ResenaService } from 'src/app/services/resena';
import { Router } from '@angular/router';

@Component({
  selector: 'app-c-resena',
  standalone: true,
  imports: [FormsModule,CommonModule,IonButton,IonTextarea,IonCard,IonIcon,IonProgressBar, IonCol, IonRow, IonGrid],
  templateUrl: './c-resena.component.html',
  styleUrls: ['./c-resena.component.scss'],
})

export class CResenaComponent implements OnInit {

  etiquetas = { p1: '', p2: '', p3: '' };

  constructor(
    private resenaService: ResenaService,
    private router: Router
  ) {
    addIcons({star, starOutline, bookOutline});
  }

  ngOnInit() {
    this.paginaActual = this.resenaService.getUltimaPagina();
    this.actualizarEtiquetas();
  }

  actualizarEtiquetas() {
    this.etiquetas = this.resenaService.getLabels();
  }

  paginaActual: number = 0;
  totalPaginas: number = 417;
  resenaTexto: string = '';

  respuestas = {
    p1: 0,
    p2: 0,
    p3: 0
  };

  get progresoDecimal(): number {

    return this.totalPaginas > 0
      ? this.paginaActual / this.totalPaginas
      : 0;
  }

  get porcentajeVisual(): number {
    return this.totalPaginas > 0
      ? Math.round((this.paginaActual / this.totalPaginas) * 100)
      : 0;
  }

  validarPagina() {
    if (this.paginaActual < 0) {
      this.paginaActual = 0;
    }

    if (this.paginaActual > this.totalPaginas) {
      this.paginaActual = this.totalPaginas;
    }
  }
 
  calificar(pregunta: 'p1' | 'p2' | 'p3', valor: number) {
    this.respuestas[pregunta] = valor;
  }

  enviarResena() {
    const data = {
      paginaActual: this.paginaActual,
      totalPaginas: this.totalPaginas,
      progreso: this.porcentajeVisual,
      calificaciones: this.respuestas,
      resena: this.resenaTexto
    };

    this.resenaService.agregarResena(data);
    this.actualizarEtiquetas();
    this.resenaTexto = '';

    // Aquí puedes conectar con tu backend (PHP, Node, etc.)
    this.router.navigate(['/home']);
  }
}