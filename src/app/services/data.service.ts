import { Injectable } from '@angular/core';
import { Ingredient, Measurement } from '../conversion-form/conversion-form.component';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private _formValues: { ingredient: Ingredient | "", measurement: Measurement | "", amount: number } = {
    ingredient: "",
    measurement: "",
    amount: 0,
  }

  private _amountInGrams: number | null = null;
  
  constructor() { }

  get formValues() {
    return this._formValues;
  }

  set formValues(values: { ingredient: Ingredient | "", measurement: Measurement | "", amount: number }) {
    this._formValues = values;
  }

  get amountInGrams(): string | null {
    if (this._amountInGrams) return Intl.NumberFormat("en-CA").format(this._amountInGrams);
    return null;
  }

  set amountInGrams(value: number | null) {
    this._amountInGrams = value;
  }

  public CONVERSION_DATA: Record<Ingredient, Partial<Record<Measurement, number>>> = {
    butter: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      "fluid-ounce": 28.35,
      cup: 227,
    },
    "flour-allpurpose": {
      teaspoon: 2.61,
      tablespoon: 7.83,
      cup: 125,
    },
    "flour-cake": {
      teaspoon: 2.20,
      tablespoon: 6.60,
      cup: 105.6,
    },
    "flour-bread": {
      teaspoon: 2.50,
      tablespoon: 7.50,
      cup: 120,
    },
    "flour-wholewheat": {
      teaspoon: 2.50,
      tablespoon: 7.50,
      cup: 120,
    },
    "flour-rye": {
      teaspoon: 2.10,
      tablespoon: 6.30,
      cup: 100.80,
    },

    "sugar-granulated": {
      teaspoon: 4.2,
      tablespoon: 12.6,
      cup: 201.6,
    },
    "sugar-lightbrown": {
      teaspoon: 4.17,
      tablespoon: 12.51,
      cup: 200.16,
    },
    "sugar-darkbrown": {
      teaspoon: 4.17,
      tablespoon: 12.51,
      cup: 200.16,
    },
    "sugar-superfine": {
      teaspoon: 4.69,
      tablespoon: 14.07,
      cup: 225.12,
    },
    "sugar-icing": {
      teaspoon: 2.6,
      tablespoon: 7.8,
      cup: 124.8,
    },
    shortening: {
      teaspoon: 4.27,
      tablespoon: 12.81,
      "fluid-ounce": 25.60,
      cup: 204.96,
    },
    honey: {
      teaspoon: 7.00,
      tablespoon: 21.00,
      "fluid-ounce": 42.50,
      cup: 336.00,
    },
    molasses: {
      teaspoon: 7.00,
      tablespoon: 21.00,
      "fluid-ounce": 42.50,
      cup: 336.00,
    },
    "corn-syrup": {
      teaspoon: 7.00,
      tablespoon: 21.00,
      "fluid-ounce": 42.50,
      cup: 336.00,
    },
    "baking-powder": {
      teaspoon: 4.00,
      tablespoon: 12.00,
      cup: 192.00,
    },
    "baking-soda": {
      teaspoon: 5.30,
      tablespoon: 15.90,
      cup: 254.40,
    },
    "cocoa-powder": {
      teaspoon: 1.81,
      tablespoon: 5.43,
      cup: 86.88,
    },
  }
}
