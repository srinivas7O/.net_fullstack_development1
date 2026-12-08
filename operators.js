let a = 12;
let b = "5";

console.log(a * b);
console.log(3 ** 2);
console.log(15 / 4);

console.log(6 ^ 3);
console.log(8 >> 2);
console.log(1 << 4);

let num = 15;
let res = num % 2 == 0 ? "Even" : "Odd";
console.log(res);

let x = 50;
x = true;
x = "Hello";
console.log(x);

class Student {
    static getName() {
        return "Akshay";
    }
}
console.log(Student.getName());

function show() {
    console.log("Hello JavaScript");
}
show();