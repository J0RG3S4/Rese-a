import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { CResenaComponent } from '../modulo-reseña/c-resena/c-resena.component';

@Component({
  selector: 'app-resena',
  templateUrl: './resena.page.html',
  styleUrls: ['./resena.page.scss'],
  standalone: true,
  imports: [ CommonModule, FormsModule, IonContent, CResenaComponent ]
})
export class ResenaPage implements OnInit {

  constructor() { }

  ngOnInit() {}

}
