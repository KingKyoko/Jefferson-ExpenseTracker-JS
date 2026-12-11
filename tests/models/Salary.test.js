import { describe, it, expect, beforeEach } from 'vitest';
import { Salary } from '../../src/models/Salary.js';

describe('Salary', () => {
  let salary;

  beforeEach(() => {
    salary = new Salary({
      amount: 1500.75,
      date: '2026-11-15',
    });
  });

  it('stores the amount and date', () => {
    expect(salary.amount).toBe(1500.75);
    expect(salary.date).toBe('2026-11-15');
  });

  it('rounds the amount to 2 decimal places', () => {
    const roundedSalary = new Salary({
      amount: 1500.756,
      date: '2026-11-15',
    });

    expect(roundedSalary.amount).toBe(1500.76);
  });

  describe('validate()', () => {
    it('returns no errors for a valid salary', () => {
      expect(salary.validate()).toEqual([]);
    });

    it('rejects an amount of zero', () => {
      salary.amount = 0;

      expect(salary.validate()).toEqual([
        'amount must be a number greater than 0',
      ]);
    });

    it('rejects a negative amount', () => {
      salary.amount = -1;

      expect(salary.validate()).toEqual([
        'amount must be a number greater than 0',
      ]);
    });

    it('rejects a date in the wrong format', () => {
      salary.date = 'tomorrow';

      expect(salary.validate()).toEqual([
        'date must be a valid date in the format YYYY-MM-DD',
      ]);
    });

    it('rejects a date that does not exist', () => {
      salary.date = '2026-02-30';

      expect(salary.validate()).toEqual([
        'date must be a valid date in the format YYYY-MM-DD',
      ]);
    });
  });
});
