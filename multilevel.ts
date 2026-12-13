/** Multilevel inheritance: Person -> Student -> GraduateStudent. */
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
    console.log(`${this.name} is attending ${this.course}.`);
  }
}

class GraduateStudent extends Student {
  constructor(
    name: string,
    age: number,
    rollNo: number,
    course: string,
    public researchTopic: string,
  ) {
    super(name, age, rollNo, course);
  }

  submitThesis(): void {
    console.log(`${this.name} submitted a thesis on ${this.researchTopic}.`);
  }

  publishPaper(): void {
    console.log(`${this.name} published a paper about ${this.researchTopic}.`);
  }
}

const graduate = new GraduateStudent("Mira", 24, 2107, "Computer Science", "Responsible AI");
graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();
