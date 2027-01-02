import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../services/data.service';

export type Ingredient = "butter" | Flours | Sugars | Sweeteners | Powders | "shortening";
export type Flours = "flour-allpurpose" | "flour-cake" | "flour-bread" | "flour-wholewheat" | "flour-rye";
export type Sugars = "sugar-granulated" | "sugar-lightbrown" | "sugar-darkbrown" | "sugar-superfine" | "sugar-icing";
export type Sweeteners = "honey" | "molasses" | "corn-syrup";
export type Powders = "baking-powder" | "baking-soda" | "cocoa-powder";
export type Measurement = "teaspoon" | "tablespoon" | "fluid-ounce" | "cup";
@Component({
  selector: 'app-conversion-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conversion-form.component.html',
  styleUrl: './conversion-form.component.scss'
})
export class ConversionFormComponent {

  inputForm = new FormGroup({
    ingredient: new FormControl<Ingredient | "">("", Validators.required),
    measurement: new FormControl<Measurement | "">("", Validators.required),
    amount: new FormControl<number | "">("", Validators.required),
  })

  constructor(private dataService: DataService) {
    this.inputForm.valueChanges.subscribe(() => {
      this.amountInGrams = 0;
    })
  }

  amountInGrams: number | null = null;

  convert = (e: Event) => {
    e.preventDefault();
    const { ingredient, measurement, amount } = this.inputForm.value;
    if (ingredient && measurement && amount && this.dataService.CONVERSION_DATA[ingredient][measurement]) {
      this.amountInGrams = amount * this.dataService.CONVERSION_DATA[ingredient][measurement];
    }
  }
}
