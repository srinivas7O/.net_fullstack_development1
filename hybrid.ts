/** Hybrid example 1: University hierarchy plus the Researcher interface. */
class Person {
  constructor(public name: string, public age: number) {}

  displayDetails(): void {
    console.log(`${this.name}, age ${this.age}`);
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number) {
    super(name, age);
  }

  attendClass(): void {
    console.log(`${this.name} (student ${this.rollNo}) attended class.`);
  }
}

class Teacher extends Person {
  constructor(name: string, age: number, public subject: string) {
    super(name, age);
  }

  teach(): void {
    console.log(`${this.name} taught ${this.subject}.`);
  }
}

interface Researcher {
  conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
  constructor(name: string, age: number, rollNo: number, public researchTopic: string) {
    super(name, age, rollNo);
  }

  submitThesis(): void {
    console.log(`${this.name} submitted a thesis on ${this.researchTopic}.`);
  }

  conductResearch(): void {
    console.log(`${this.name} is researching ${this.researchTopic}.`);
  }
}

const universityStudent = new Student("Ishan", 19, 301);
universityStudent.displayDetails();
universityStudent.attendClass();
const teacher = new Teacher("Dr. Sen", 42, "Mathematics");
teacher.displayDetails();
teacher.teach();
const researcher = new ResearchStudent("Leela", 23, 411, "Clean energy storage");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();

/** Hybrid example 2: Payment inherits a base class and implements two interfaces. */
interface Printable {
  printReceipt(): void;
}

interface Refundable {
  processRefund(): void;
}

class Payment implements Printable, Refundable {
  constructor(public amount: number, public transactionId: string) {}

  makePayment(): void {
    console.log(`Payment of $${this.amount.toFixed(2)} completed (${this.transactionId}).`);
  }

  printReceipt(): void {
    console.log(`Receipt: transaction ${this.transactionId}, $${this.amount.toFixed(2)}.`);
  }

  processRefund(): void {
    console.log(`Refund of $${this.amount.toFixed(2)} processed for ${this.transactionId}.`);
  }
}

class Payable extends Payment {
  makePayment(): void {
    console.log(`Payable transaction ${this.transactionId} charged $${this.amount.toFixed(2)}.`);
  }
}

const payment = new Payment(89.5, "TX-HYB-01");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
const payable = new Payable(42, "TX-HYB-02");
payable.makePayment();
