import { describe, it, expect } from 'vitest';
import { SummaryService } from '../../src/services/SummaryService.js';
import { Expense } from '../../src/models/Expense.js';
import { Salary } from '../../src/models/Salary.js';

describe('SummaryService', () => {
  describe('getSummary()', () => {
    it('returns all zeros when there are no expenses or salaries', () => {
      const expenses = {
        findAll() {
          return [];
        },
      };

      const salaries = {
        findAll() {
          return [];
        },
      };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.salary).toBe(0);
      expect(summary.basic).toBe(0);
      expect(summary.extra).toBe(0);
      expect(summary.total).toBe(0);
      expect(summary.savings).toBe(0);
    });

    it('adds up all salaries', () => {
      const expenses = { findAll: () => [] };

      const salaries = {
        findAll() {
          return [
            new Salary({ amount: 1000, date: '2026-11-01' }),
            new Salary({ amount: 2000, date: '2026-11-15' }),
          ];
        },
      };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.salary).toBe(3000);
    });

    it('adds up basic and extra expenses separately', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({
              description: 'Rent',
              amount: 1200,
              category: 'basic',
              date: '2026-11-01',
            }),
            new Expense({
              description: 'Movie',
              amount: 15,
              category: 'extra',
              date: '2026-11-05',
            }),
          ];
        },
      };

      const salaries = { findAll: () => [] };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.basic).toBe(1200);
      expect(summary.extra).toBe(15);
    });

    it('calculates the total of all expenses', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({
              description: 'Rent',
              amount: 1200,
              category: 'basic',
              date: '2026-11-01',
            }),
            new Expense({
              description: 'Movie',
              amount: 15,
              category: 'extra',
              date: '2026-11-05',
            }),
          ];
        },
      };

      const salaries = { findAll: () => [] };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.total).toBe(1215);
    });

    it('calculates savings as total salary minus total expenses', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({
              description: 'Rent',
              amount: 1200,
              category: 'basic',
              date: '2026-11-01',
            }),
          ];
        },
      };

      const salaries = {
        findAll() {
          return [
            new Salary({
              amount: 3000,
              date: '2026-11-01',
            }),
          ];
        },
      };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.savings).toBe(1800);
    });

    it('returns negative savings when expenses are higher than salary', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({
              description: 'Rent',
              amount: 2000,
              category: 'basic',
              date: '2026-11-01',
            }),
          ];
        },
      };

      const salaries = {
        findAll() {
          return [
            new Salary({
              amount: 1000,
              date: '2026-11-01',
            }),
          ];
        },
      };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.savings).toBe(-1000);
    });

    it('rounds totals to 2 decimal places', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({
              description: 'Food',
              amount: 10.555,
              category: 'basic',
              date: '2026-11-01',
            }),
          ];
        },
      };

      const salaries = {
        findAll() {
          return [
            new Salary({
              amount: 100.555,
              date: '2026-11-01',
            }),
          ];
        },
      };

      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.salary).toBe(100.56);
      expect(summary.basic).toBe(10.56);
    });
  });
});