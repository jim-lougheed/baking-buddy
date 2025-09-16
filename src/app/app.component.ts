import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConversionFormComponent } from './conversion-form/conversion-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ConversionFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'baking-buddy';
}
