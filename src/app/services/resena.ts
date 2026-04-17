import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResenaService {
  
  private comentarios: any[] = [];

  private ultimaPaginaLeida: number = 0;

  private todasLasCategorias = [
    'Integración de lo fantástico',
    'Desarrollo de personajes',
    'Atmósfera y entorno',
    'Ritmo narrativo',
    'Estilo de la prosa',
    'Evolución del conflicto',
    'Originalidad de la trama'
  ];

  private indicesActuales = [0, 1, 2];

  constructor() {}

  getComentarios() {
    return this.comentarios;
  }

  getLabels() {
    return {
      p1: this.todasLasCategorias[this.indicesActuales[0]],
      p2: this.todasLasCategorias[this.indicesActuales[1]],
      p3: this.todasLasCategorias[this.indicesActuales[2]]
    };
  }

  getUltimaPagina() { return this.ultimaPaginaLeida; }

  agregarResena(data: any) {

    const etiquetasActuales = this.getLabels();

    const nuevoComentario = {
      titulo: etiquetasActuales.p1, 
      calificacion: data.calificaciones.p1 || 0, 
      pagina: data.paginaActual,
      texto: data.resena
    };

    this.comentarios.unshift(nuevoComentario);
    
    this.ultimaPaginaLeida = data.paginaActual;

    this.indicesActuales = this.indicesActuales.map(idx => 
      (idx + 1) % this.todasLasCategorias.length
    );

  }
}
