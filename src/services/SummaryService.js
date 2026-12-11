/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  getSummary() {
    const salary = this.salaries.findAll().reduce(
      (sum, entry) => sum + entry.amount,
      0
    );

    const basic = this.expenses.findAll()
      .filter((expense) => expense.category === 'basic')
      .reduce((sum, expense) => sum + expense.amount, 0);

    const extra = this.expenses.findAll()
      .filter((expense) => expense.category === 'extra')
      .reduce((sum, expense) => sum + expense.amount, 0);

    const total = basic + extra;

    const savings = salary - total;

    return {
      salary: Math.round(salary * 100) / 100,
      basic: Math.round(basic * 100) / 100,
      extra: Math.round(extra * 100) / 100,
      total: Math.round(total * 100) / 100,
      savings: Math.round(savings * 100) / 100,
    };
  }
}