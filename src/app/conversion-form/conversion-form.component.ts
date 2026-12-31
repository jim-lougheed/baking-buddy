import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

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
    ingredient: new FormControl<Ingredient | "">(""),
    measurement: new FormControl<Measurement | "">(""),
    amount: new FormControl(0),
  })

  convert = (e: Event) => {
    e.preventDefault();
    const { ingredient, measurement, amount } = this.inputForm.value;
    let amountInGrams = 0;
    if (ingredient && measurement && amount) {
      amountInGrams = amount * this.CONVERSION_DATA[ingredient][measurement];
    }
    console.log("EVENT", amountInGrams);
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
