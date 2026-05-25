import { Component, signal } from '@angular/core';
import { TextAudioService } from '../../servicios/text-audio.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-audio',
  imports: [FormsModule, CommonModule],
  templateUrl: './text-audio.html',
  styleUrl: './text-audio.css',
})
export class TextAudio {
  constructor(private traductorService: TextAudioService) {}
  text = '';
  guides = '';
  result = signal<string>('');
  getAudio() {
    this.traductorService.getaudio(this.text, this.guides).subscribe(
      (result: any) => {
        const blob = new Blob([result], { type: 'audio/mpeg' });
        const url = URL.createObjectURL(blob);
        this.result.set(url);
      },
      (error: any) => {
        console.log(error);
      },
    );
  }
}
