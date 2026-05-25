import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MonedasService {
  constructor(private http: HttpClient) {}

  obtenerMonedas(): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        apikey: '1dsuPY4H2WtG2pEyLEzbJLP5w7KJflHT',
      }),
    };
    return this.http.get('https://api.apilayer.com/currency_data/list', httpOptions);
  }
  convert(from: string, to: string, amount: number): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        apikey: '1dsuPY4H2WtG2pEyLEzbJLP5w7KJflHT',
      }),
    };
    return this.http.get(
      'https://api.apilayer.com/currency_data/convert?to=' +
        to +
        '&from=' +
        from +
        '&amount=' +
        amount,
      httpOptions,
    );
  }
}
