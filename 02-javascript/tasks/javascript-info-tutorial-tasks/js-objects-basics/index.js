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
