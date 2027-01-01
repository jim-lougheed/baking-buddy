import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type Ingredient = "butter" | Flours | Sugars | Sweeteners | Powders | "shortening";
type Flours = "flour-allpurpose" | "flour-cake" | "flour-bread" | "flour-wholewheat" | "flour-rye";
type Sugars = "sugar-granulated" | "sugar-lightbrown" | "sugar-darkbrown" | "sugar-superfine" | "sugar-icing" | "sugar-caster";
type Sweeteners = "honey" | "molasses" | "corn-syrup";
type Powders = "baking-powder" | "baking-soda" | "cocoa-powder";
type Measurement = "teaspoon" | "tablespoon" | "ounce" | "cup" | "pound";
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

  constructor() {
    this.inputForm.valueChanges.subscribe(() => {
      this.amountInGrams = 0;
    })
  }

  amountInGrams: number | null = null;

  convert = (e: Event) => {
    e.preventDefault();
    const { ingredient, measurement, amount } = this.inputForm.value;
    if (ingredient && measurement && amount) {
      this.amountInGrams = amount * this.CONVERSION_DATA[ingredient][measurement];
    }
  }

  CONVERSION_DATA: Record<Ingredient, Record<Measurement, number>> = {
    butter: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "flour-allpurpose": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "flour-cake": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "flour-bread": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "flour-wholewheat": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "flour-rye": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-granulated": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-lightbrown": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-darkbrown": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-superfine": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-icing": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "sugar-caster": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    
    shortening: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    honey: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    molasses: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "corn-syrup": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "baking-powder": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "baking-soda": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
    "cocoa-powder": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      ounce: 28.35,
      cup: 227,
      pound: 454,
    },
  }
}
