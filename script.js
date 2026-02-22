// Task 1
function celsiusToFahrenheit(cel) {
  return (cel * 9) / 5 + 32;
}
console.log(celsiusToFahrenheit(79));

// Task 2
function find(numbers, findValue) {
  let count = 0;
  for (number of numbers) {
    if (number === findValue) {
      count++;
    }
  }
  return count;
}

let numbers = [5, 6, 11, 12, 98, 5];
console.log(find(numbers, 5));
console.log(find(numbers, 25));

// Task 3
function countVowels(str) {
  let count = 0;
  const lowerStr = str.toLowerCase();
  for (let later of lowerStr) {
    if (
      later === "a" ||
      later === "e" ||
      later === "i" ||
      later === "o" ||
      later === "u"
    ) {
      count++;
    }
  }
  return count;
}
const paragraph = "The quick brown fox jumps over the lazy dog";
console.log(countVowels(paragraph));

// Task 4
function findLongest(str) {
  let splitWord = str.split(" ");
  let longestWord = "";
  for (let word of splitWord) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}
let para = "I am learning Programming to become a programmer";
console.log(findLongest(para));

// Task 5
function randomNumber() {
  let roundNum = Math.round(Math.random() * 10) + 10;
  return roundNum;
}
console.log(randomNumber());
