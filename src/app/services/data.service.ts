import { Injectable } from '@angular/core';
import { Ingredient, Measurement } from '../conversion-form/conversion-form.component';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }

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
      teaspoon: 4.73,
      tablespoon: 14.2,
      "fluid-ounce": 28.35,
      cup: 227,
    },
    honey: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      "fluid-ounce": 28.35,
      cup: 227,
    },
    molasses: {
      teaspoon: 4.73,
      tablespoon: 14.2,
      "fluid-ounce": 28.35,
      cup: 227,
    },
    "corn-syrup": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      "fluid-ounce": 28.35,
      cup: 227,
    },
    "baking-powder": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      cup: 227,
    },
    "baking-soda": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      cup: 227,
    },
    "cocoa-powder": {
      teaspoon: 4.73,
      tablespoon: 14.2,
      cup: 227,
    },
  }
}
