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

  constructor(private dataService: DataService) {
    this.dataService = dataService;
    if (this.dataService.formValues) {
      this.inputForm.get("ingredient")?.setValue(this.dataService.formValues.ingredient);
      this.inputForm.get("measurement")?.setValue(this.dataService.formValues.measurement);
      this.inputForm.get("amount")?.setValue(this.dataService.formValues.amount);
    }
    this.inputForm.valueChanges.subscribe(() => {
      this.dataService.amountInGrams = null;
    })
  }

  inputForm = new FormGroup({
    ingredient: new FormControl<Ingredient | "">("", Validators.required),
    measurement: new FormControl<Measurement | "">("", Validators.required),
    amount: new FormControl<number | "">("", Validators.required),
  })

  convert = (e: Event) => {
    e.preventDefault();
    const { ingredient, measurement, amount } = this.inputForm.value;
    if (ingredient && measurement && amount && this.dataService.CONVERSION_DATA[ingredient][measurement]) {
      this.dataService.amountInGrams = amount * this.dataService.CONVERSION_DATA[ingredient][measurement];
    }
  }
}
