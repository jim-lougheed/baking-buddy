import { Component } from '@angular/core';

@Component({
  selector: 'app-conversion-form',
  imports: [],
  templateUrl: './conversion-form.component.html',
  styleUrl: './conversion-form.component.scss'
})
export class ConversionFormComponent {

  convert = (e: Event) => {
    e.preventDefault();
    console.log("EVENT", e);
  }
}
