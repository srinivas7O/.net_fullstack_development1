
class BankAccount {
  constructor(public accountNumber: number, public balance: number) {}

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited $${amount.toFixed(2)}; balance is $${this.balance.toFixed(2)}.`);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Withdrawal declined: insufficient funds.");
      return;
    }
    this.balance -= amount;
    console.log(`Withdrew $${amount.toFixed(2)}; balance is $${this.balance.toFixed(2)}.`);
  }
}

class SavingsAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, public interestRate: number) {
    super(accountNumber, balance);
  }

  calculateInterest(): number {
    const interest = this.balance * this.interestRate;
    console.log(`Interest earned: $${interest.toFixed(2)}.`);
    return interest;
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, public overdraftLimit: number) {
    super(accountNumber, balance);
  }

  checkOverdraft(): void {
    console.log(`Overdraft available: $${this.overdraftLimit.toFixed(2)}.`);
  }
}

const savings = new SavingsAccount(7001001, 2500, 0.04);
savings.deposit(300);
savings.calculateInterest();
savings.withdraw(200);

const current = new CurrentAccount(7002002, 1200, 500);
current.withdraw(150);
current.checkOverdraft();
