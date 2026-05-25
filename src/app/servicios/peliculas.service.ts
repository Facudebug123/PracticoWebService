import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  constructor(private http: HttpClient) {}

  getPeliculas(): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'x-rapidapi-key': '54942dc113msh53f7e52b082a303p15246fjsn4308e8d38cf6',
        'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
        'Content-Type': 'application/json',
      }),
    };
    return this.http.get('https://imdb-top-100-movies.p.rapidapi.com/', httpOptions);
  }
}
