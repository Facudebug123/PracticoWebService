import { Routes } from '@angular/router';
import { Peliculas } from './componentes/peliculas/peliculas';
import { Monedas } from './componentes/monedas/monedas';
import { TextAudio } from './componentes/text-audio/text-audio';

export const routes: Routes = [
  { path: 'peliculas', component: Peliculas },
  { path: 'Cotizador', component: Monedas },
  { path: 'text-audio', component: TextAudio },
];
