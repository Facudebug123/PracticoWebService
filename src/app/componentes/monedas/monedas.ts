import { Component, signal } from '@angular/core';
import { MonedasService } from '../../servicios/monedas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-monedas',
  imports: [FormsModule, CommonModule],
  templateUrl: './monedas.html',
  styleUrl: './monedas.css',
})
export class Monedas {
  from = '';
  to = '';
  amount = 0;
  result = signal<String>('');
  monedas = signal<any[]>([]);
  constructor(private monedasService: MonedasService) {
    this.getMonedas();
  }

  getMonedas() {
    this.monedasService.obtenerMonedas().subscribe(
      (result: any) => {
        console.log(result);
        this.monedas.set(Object.entries(result.currencies)); // para convertir el objeto en un array de pares clave-valor

        console.log(this.monedas());
      },
      (error: any) => {
        console.log(error);
      },
    );
  }
  convert() {
    this.monedasService.convert(this.from, this.to, this.amount).subscribe(
      (result: any) => {
        console.log(result);
        this.result.set(result.result);
      },
      (error: any) => {
        console.log(error);
      },
    );
  }
}
