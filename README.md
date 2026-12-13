# TypeScript: Inheritance and Polymorphism

Runnable examples for the class diagrams in the assignment reference. Class names, diagram properties, and methods are represented directly; constructors and sample objects are included so each example can run independently.

## Structure

- `inheritance/single.ts` — Person → Student.
- `inheritance/multilevel.ts` — Person → Student → GraduateStudent.
- `inheritance/hierarchical.ts` — BankAccount → SavingsAccount and CurrentAccount.
- `inheritance/multiple.ts` — SmartPhone implements Camera and MusicPlayer interfaces.
- `inheritance/hybrid.ts` — University research hierarchy and payment interfaces.
- `polymorphism/method-overriding.ts` — Payment methods and restaurant subclasses demonstrate runtime method overriding.

TypeScript does not support extending multiple classes. The smartphone example combines capabilities through interfaces. The hybrid examples combine class inheritance with interface implementation.

## Run

Install Node.js and TypeScript if they are not already available. From this folder, compile one example to JavaScript and run it:

```sh
npx tsc inheritance/multilevel.ts --target ES2020 --module commonjs --outDir build
node build/multilevel.js
```

Replace `multilevel.ts` with any other `.ts` file path to run that example. Each file is self-contained and uses no external runtime libraries.
