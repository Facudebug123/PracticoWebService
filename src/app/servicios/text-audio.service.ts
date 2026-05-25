import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class TextAudioService {
  constructor(private http: HttpClient) {}
  getaudio(text: string, guides: string): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'x-rapidapi-key': '356792f207msha4983b8ce7f8db9p17270bjsn43db99add252',
        'x-rapidapi-host': 'open-ai-text-to-speech1.p.rapidapi.com',
        'Content-Type': 'application/json',
      }),
      responseType: 'blob' as 'json',
    };

    let body = {
      model: 'tts-1-hd',
      input: text,
      instructions: guides,
      voice: 'echo',
    };
    console.log(text, guides);
    return this.http.post('https://open-ai-text-to-speech1.p.rapidapi.com/', body, httpOptions);
  }
}
