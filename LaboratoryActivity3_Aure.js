// Problem 1: Grade Calculator
function calculateGrade(score) {
  if (score >= 90 && score <= 100) {
    return "A";
  } else if (score >= 80 && score <= 89) {
    return "B";
  } else if (score >= 70 && score <= 79) {
    return "C";
  } else if (score >= 60 && score <= 69) {
    return "D";
  } else {
    return "F";
  }
}

// Problem 2: Star Pattern
function showStars(rows) {
  for (let i = 1; i <= rows; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) {
      pattern = pattern + "*";
    }
    console.log(pattern);
  }
}

// Problem 3: Prime Number Checker
function isPrime(num) {
  if (num < 2) {
    return " is not prime";
  }
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return " is not prime";
    }
  }
  return "is prime";
}

// Problem 4: Multiplication Table
function multiplicationTable(n) {
  for (let i = 1; i <= 10; i++) {
    let product = n * i;
    console.log(n + " x " + i + " = " + product);
  }
}


let base = 2;

// Problem 1
let score = base * 10 + 5;
console.log("Grade Calculator");
console.log("Your Grade: " + calculateGrade(score));
console.log("");

// Problem 2
console.log("Star Pattern");
showStars(base + 2);
console.log("");

// Problem 3
let number = base + 10;
console.log("Prime Number Checker");
console.log(number + isPrime(number));
console.log("");

// Problem 4
console.log("Multiplication Table");
multiplicationTable(base);
