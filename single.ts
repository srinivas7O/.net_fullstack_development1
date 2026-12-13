/** Single inheritance: Student inherits Person's details and displayPerson(). */
class Person {
  constructor(public name: string, public age: number) {}

  displayPerson(): void {
    console.log(`Person: ${this.name}, age ${this.age}`);
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number, public course: string) {
    super(name, age);
  }

  attendClass(): void {
    console.log(`${this.name} (roll no. ${this.rollNo}) is attending ${this.course}.`);
  }
}

const student = new Student("Aarav", 20, 1042, "Computer Science");
student.displayPerson();
student.attendClass();
