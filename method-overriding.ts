/** Runtime polymorphism: each payment method overrides Payment.pay(). */
abstract class Payment {
  constructor(public amount: number) {}

  abstract pay(): void;
}

class UPI extends Payment {
  constructor(amount: number, public upiId: string) {
    super(amount);
  }

  pay(): void {
    console.log(`Paid $${this.amount.toFixed(2)} using UPI ID ${this.upiId}.`);
  }
}

class CreditCard extends Payment {
  constructor(amount: number, public cardNumber: number) {
    super(amount);
  }

  pay(): void {
    console.log(`Paid $${this.amount.toFixed(2)} using card ending ${String(this.cardNumber).slice(-4)}.`);
  }
}

class NetBanking extends Payment {
  constructor(amount: number, public bankName: string) {
    super(amount);
  }

  pay(): void {
    console.log(`Paid $${this.amount.toFixed(2)} through ${this.bankName} net banking.`);
  }
}

class Customer {
  constructor(public customerId: number, public name: string) {}

  makePayment(payment: Payment): void {
    console.log(`${this.name} is making a payment:`);
    payment.pay();
  }
}

const customer = new Customer(42, "Nina");
const payments: Payment[] = [
  new UPI(25.5, "nina@upi"),
  new CreditCard(75, 9876543212345678),
  new NetBanking(110, "Example Bank"),
];
payments.forEach((payment) => customer.makePayment(payment));

/** Runtime polymorphism: restaurant subclasses override prepareFood(). */
class Restaurant {
  constructor(public restaurantName: string) {}

  prepareFood(): void {
    console.log(`${this.restaurantName} is preparing an order.`);
  }
}

class PizzaRestaurant extends Restaurant {
  constructor(restaurantName: string, public pizzaType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} prepared a ${this.pizzaType} pizza.`);
  }
}

class BiryaniRestaurant extends Restaurant {
  constructor(restaurantName: string, public biryaniType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} prepared ${this.biryaniType} biryani.`);
  }
}

class BurgerRestaurant extends Restaurant {
  constructor(restaurantName: string, public burgerType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} prepared a ${this.burgerType} burger.`);
  }
}

const restaurants: Restaurant[] = [
  new PizzaRestaurant("City Pizza", "Margherita"),
  new BiryaniRestaurant("Spice House", "Chicken dum"),
  new BurgerRestaurant("Grill Corner", "Classic cheese"),
];
restaurants.forEach((restaurant) => restaurant.prepareFood());
