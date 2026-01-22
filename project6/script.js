function reverseString(str) {
  return str.split("").reverse().join("");
}

// Example
console.log(reverseString("hello")); // "olleh"

function countCharacters(str) {
  return str.length;
}

// Example
console.log(countCharacters("JavaScript")); // 10

function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let capitalized =
      word.charAt(0).toUpperCase() + word.slice(1);
    result.push(capitalized);
  }

  return result.join(" ");
}

// Example
console.log(capitalizeWords("hello world from js"));
// "Hello World From Js"
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

// Example
console.log(findMax([3, 7, 1, 9])); // 9
console.log(findMin([3, 7, 1, 9])); // 1


function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Example
console.log(sumArray([1, 2, 3, 4])); // 10



function filterGreaterThan(arr, limit) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > limit) {
      result.push(arr[i]);
    }
  }

  return result;
}

// Example
console.log(filterGreaterThan([2, 5, 8, 1, 10], 5));
// [8, 10]


function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

// Example
console.log(factorial(5)); // 120


function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// Example
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false


function fibonacci(n) {
  let sequence = [];

  if (n >= 1) sequence.push(0);
  if (n >= 2) sequence.push(1);

  for (let i = 2; i < n; i++) {
    let next = sequence[i - 1] + sequence[i - 2];
    sequence.push(next);
  }

  return sequence;
}

// Example
console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
