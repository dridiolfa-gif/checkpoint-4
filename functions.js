// ============================================
// STRING MANIPULATION FUNCTIONS
// ============================================

// Reverse a String
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// Count Characters in a String
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  let capitalized = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let firstLetter = word[0].toUpperCase();
    let restOfWord = word.slice(1);
    capitalized.push(firstLetter + restOfWord);
  }

  return capitalized.join(" ");
}

// ============================================
// ARRAY FUNCTIONS
// ============================================

// Find Maximum Value in Array
function findMax(array) {
  let max = array[0];

  for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }

  return max;
}

// Find Minimum Value in Array
function findMin(array) {
  let min = array[0];

  for (let i = 1; i < array.length; i++) {
    if (array[i] < min) {
      min = array[i];
    }
  }

  return min;
}

// Sum of Array
function sumArray(array) {
  let sum = 0;

  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }

  return sum;
}

// Filter Array
function filterArray(array, condition) {
  let filtered = [];

  for (let i = 0; i < array.length; i++) {
    if (condition(array[i])) {
      filtered.push(array[i]);
    }
  }

  return filtered;
}

// ============================================
// MATHEMATICAL FUNCTIONS
// ============================================

// Factorial
function factorial(n) {
  if (n < 0) {
    return "Factorial not defined for negative numbers";
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  if (num === 2) {
    return true;
  }

  if (num % 2 === 0) {
    return false;
  }

  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 0) {
    return "Please enter a positive number";
  }

  let sequence = [];

  if (n >= 1) {
    sequence.push(0);
  }

  if (n >= 2) {
    sequence.push(1);
  }

  for (let i = 2; i < n; i++) {
    let nextNumber = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextNumber);
  }

  return sequence;
}

// ============================================
// EXAMPLE USAGE
// ============================================

console.log("=== STRING FUNCTIONS ===");
console.log("Reverse 'hello':", reverseString("hello"));
console.log("Character count in 'javascript':", countCharacters("javascript"));
console.log(
  "Capitalize 'hello world javascript':",
  capitalizeWords("hello world javascript"),
);

console.log("\n=== ARRAY FUNCTIONS ===");
let numbers = [5, 2, 9, 1, 7];
console.log("Array:", numbers);
console.log("Maximum:", findMax(numbers));
console.log("Minimum:", findMin(numbers));
console.log("Sum:", sumArray(numbers));
console.log(
  "Filter (numbers > 4):",
  filterArray(numbers, (num) => num > 4),
);

console.log("\n=== MATHEMATICAL FUNCTIONS ===");
console.log("Factorial of 5:", factorial(5));
console.log("Is 17 prime?:", isPrime(17));
console.log("Is 10 prime?:", isPrime(10));
console.log("Fibonacci sequence (10 terms):", fibonacci(10));
