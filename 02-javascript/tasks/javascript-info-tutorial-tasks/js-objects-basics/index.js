// Hello Object

let user = {
  name: "John",
  surname: "Smith",
};

user.name = "Pete";
delete user.name;

// Check for emptiness

let schedule = {};
function isEmpty(schedule) {
  for (props in schedule) {
    return false;
  }
  return true;
}
alert(isEmpty(schedule));
schedule["8:30"] = "get up";
alert(isEmpty(schedule));

// Sum Object Properties

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130,
};

let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
}

alert(sum);

// Multiply numeric property values by 2

function multiplyNumeric(menu) {
  for (key in menu) {
    if (typeof menu[key] === "number") {
      menu[key] *= 2;
    }
    alert(menu[key]);
  }
}

let menu = {
  width: 200,
  height: 300,
  title: "My menu",
};

multiplyNumeric(menu);

// Create a caluclator

let calculator = {
  read() {
    this.a = +prompt("Enter the number a", 0);
    this.b = +prompt("Enter the number b", 0);
  },
  sum() {
    return this.a + this.b;
  },
  mul() {
    return this.a * this.b;
  },
};

calculator.read();
alert(calculator.sum());
alert(calculator.mul());

// Student Profile Management

("use strict");

let student = {
  name: "John",
  age: 21,
  course: "JavaScript",
  marks: 75,
  updateMarks(newMarks) {
    this.marks = newMarks;
  },
  updateCourse(newCourse) {
    this.course = newCourse;
  },
  getDetails() {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
    console.log("Course:", this.course);
    console.log("Marks:", this.marks);
    console.log("");
  },
};

student.getDetails();
student.updateMarks(90);
student.updateCourse("Full Stack Development");
student.getDetails();

// Employee Profile Management

("use strict");

let employee = {
  name: "John",
  salary: 30000,
  department: "Development",
  address: {
    city: "Chennai",
    pincode: 600001,
  },
  updateSalary(newSalary) {
    this.salary = newSalary;
  },
  updateCity(newCity) {
    this.address.city = newCity;
  },
  getDetails() {
    console.log(
      this.name,
      this.salary,
      this.department,
      this.address.city,
      this.address.pincode,
    );
  },
};

let employee2 = Object.assign({}, employee);
let employee3 = employee;

employee2.name = "David";
employee2.updateSalary(40000);
employee2.updateCity("Bangalore");

employee.getDetails();
employee2.getDetails();
employee3.getDetails();

employee2.address = Object.assign({}, employee2.address);

employee3.updateSalary(50000);
employee2.updateCity("Hyderabad");

employee.getDetails();
employee2.getDetails();
employee3.getDetails();

console.log(employee === employee2);
console.log(employee === employee3);
console.log(employee.address === employee2.address);
console.log(employee.address === employee3.address);
console.log(employee.updateSalary === employee2.updateSalary);

// Shopping Cart Management

("use strict");

let cart = {
  customer: "John",
  total: 0,
  itemCount: 0,
  discount: 0,

  addItem(price, quantity) {
    this.total += price * quantity;
    this.itemCount += quantity;
    return this;
  },
  removeItem(price, quantity) {
    this.total -= price * quantity;
    this.itemCount -= quantity;
    return this;
  },
  applyDiscount(percentage) {
    this.discount = percentage;
    return this;
  },
  getFinalAmount() {
    return this.total - (this.total * this.discount) / 100;
  },
  showDetails() {
    console.log("Customer:", this.customer);
    console.log("Total Items:", this.itemCount);
    console.log("Total Amount:", this.total);
    console.log("Discount:", this.discount, "%");
    console.log("Final Amount", this.getFinalAmount());
  },
};

cart
  .addItem(500, 2)
  .addItem(200, 3)
  .removeItem(500, 1)
  .applyDiscount(10)
  .showDetails();

let amount = cart.getFinalAmount();
console.log("Amount to Pay:", amount);

// Bank Account Management System

("use strict");

let account = {
  name: "John",
  balance: 1000,
  details: {
    transactions: 0,
  },
  deposit(amount) {
    this.balance += amount;
    this.details.transactions += 1;
    return this;
  },
  withdraw(amount) {
    this.balance -= amount;
    this.details.transactions += 1;
    return this;
  },
  getSummary() {
    return () => {
      console.log(this.name, this.balance, this.details.transactions);
      return this;
    };
  },
};

let account2 = Object.assign({}, account);

account2.name = "David";
account2.balance = 2000;
account2.details = Object.assign({}, account.details);

let first = account.getSummary();
let second = account2.getSummary();
let third = first;

account.deposit(500).withdraw(200);
account2.deposit(1000);
first();
second();
third();

let manager = {
  name: "Kumar",
  balance: 5000,
  details: {
    transactions: 0,
  },
  deposit: account.deposit,
  show: second,
};

manager.deposit(500).show();
console.log(manager.balance, manager.details.transactions);
first().deposit(100);
first();

console.log(first === third);
console.log(first === second);
console.log(first === account.getSummary());
console.log(account.deposit === manager.deposit);
console.log(account.details === account2.details);
console.log(first() === account);
