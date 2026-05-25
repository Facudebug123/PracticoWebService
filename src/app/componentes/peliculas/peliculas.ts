import { Component, inject, OnInit, signal } from '@angular/core';
import { PeliculasService } from '../../servicios/peliculas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-peliculas',
  imports: [FormsModule, CommonModule],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css',
})
export class Peliculas {
  result = signal<any[]>([]);
  isDisabled = false;
  constructor(private peliculasService: PeliculasService) {}

  getPeliculas() {
    this.peliculasService.getPeliculas().subscribe((data) => {
      console.log(data);
      this.result.set(data);
      this.isDisabled = true;
    });
  }
}
