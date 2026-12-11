import { MoneyEntry } from './MoneyEntry.js';

/**
 * A salary payment: an amount received on a pay date.
 * Has no fields of its own beyond those inherited from MoneyEntry.
 */
export class Salary extends MoneyEntry {
  constructor({ id, amount, date }) {
    super({ id, amount, date });
  }
}