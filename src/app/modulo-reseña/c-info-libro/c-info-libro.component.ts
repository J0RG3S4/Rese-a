import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonImg, IonChip, IonGrid, IonRow, IonCol, IonLabel } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';



interface infoLibro {
  titulo: string;
  autor: string;
  imagen: string;
  chips: string[];
  resena: string;
}

@Component({
  selector: 'app-c-info-libro',
  templateUrl: './c-info-libro.component.html',
  styleUrls: ['./c-info-libro.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, IonCard, IonImg, IonChip, IonGrid, IonRow, IonCol, IonLabel,]
})
export class CInfoLibroComponent  implements OnInit {

  @Input() libro!: infoLibro;

  constructor() { }

  ngOnInit(): void {}

}
