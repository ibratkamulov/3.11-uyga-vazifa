//1-misol
// let str ="apple banana apple orange banana orange grape, cherry";
// findUniqeWords(str); // ['grape, 'cherry']
// function findUniqeWords(str){
//     let words = str.split(" ");
//     let wordCount = {};
//     for(let word of words){
//         if(wordCount[word]){
//             wordCount[word]++;
//         } else {
//             wordCount[word] = 1;
//         }
//     }
//     let uniqueWords = [];
//     for(let word in wordCount){
//         if(wordCount[word] === 1){
//             uniqueWords.push(word);
//         }
//     }
//     console.log("Unique so'zlar:", uniqueWords);
// }   



//2-misol
// function uzunsoz(str){
//     let words = str;
//     let longestWord = "";
//     for(let word of words){
//         if(word.length > longestWord.length){
//             longestWord = word;
//         }
//     }
//     console.log("Uzun soz:", longestWord);
// }
// let str =["apple",  "banana", "grapefruit"];
// uzunsoz(str);

//3-misol
// let str ="ab1cd2ef3gh";
// function reversenumbers(str){
//     let chars = str.split("");
//     let left = 0;
//     let right = chars.length - 1;
//     while(left < right){
//         if(!isDigit(chars[left])){
//             left++;
//         } else if(!isDigit(chars[right])){
//             right--;
//         } else {
//             let temp = chars[left];
//             chars[left] = chars[right];
//             chars[right] = temp;
//             left++;
//             right--;
//         }
//     }
//     let result = chars.join("");
//     console.log("Teskari string:", result);
// }
// function isDigit(char){
//     return char >= '0' && char <= '9';
// }
// reversenumbers(str);

//4-misol
// let arr1=[1, 2, 3, 4, 5];
// let arr2=[4, 5, 6, 7, 8];
// findCommonElements(arr1, arr2);
// function findCommonElements(arr1, arr2){
//     let commonElements = [];        
//     for(let elem of arr1){
//         if(arr2.includes(elem) && !commonElements.includes(elem)){
//             commonElements.push(elem);
//         }
//     }
//     console.log("Common elementlar:", commonElements);
// }

//5-misol
// function formatphonenumber(arr){
//     if(arr.length !== 10){
//         console.log("Array 10 ta raqamdan iborat bo'lishi kerak.");
//         return;
//     }
//     let formattedNumber = `(${arr[0]}${arr[1]}${arr[2]}) ${arr[3]}${arr[4]}${arr[5]}-${arr[6]}${arr[7]}${arr[8]}${arr[9]}`;
//     console.log("telefon raqam formati:", formattedNumber);
// }
// formatphonenumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);

//1-masala
function mostFrequent(arr) {
  let map = {};
  let maxCount = 0;
  let maxElement = null;

  for (let num of arr) {
    map[num] = (map[num] || 0) + 1;
    if (map[num] > maxCount) {
      maxCount = map[num];
      maxElement = num;
    }
  }

  return { element: maxElement, count: maxCount };
}

let arr = [3, 7, 3, 2, 3, 7, 7, 8, 7];
console.log(mostFrequent(arr));

//2-masala
function mostFrequent(arr) {
  let map = {};
  let maxCount = 0;
  let maxElement = null;

  for (let num of arr) {
    map[num] = (map[num] || 0) + 1;
    if (map[num] > maxCount) {
      maxCount = map[num];
      maxElement = num;
    }
  }

  return { element: maxElement, count: maxCount };
}
let arr = [3, 7, 3, 2, 3, 7, 7, 8, 7];
console.log(mostFrequent(arr));


//3-masala
function uniqueOnce(arr) {
  return arr.filter(n => arr.indexOf(n) === arr.lastIndexOf(n));
}
console.log(uniqueOnce([1, 2, 2, 3, 4, 4, 5]));


//4-masala
function reverseWords(str) {
  return str.split(" ").reverse().join(" ");
}
console.log(reverseWords("Men JavaScript o‘rganmoqdaman"));

//5-masala
function isOnlyDigits(str) {
  return /^\d+$/.test(str);
}

console.log(isOnlyDigits("12345")); 
console.log(isOnlyDigits("123a5")); 

//6-masala
function wordsWithTwoE(arr) {
  return arr.filter(word => (word.match(/e/g) || []).length >= 2);
}
console.log(wordsWithTwoE(["elephant", "apple", "tree", "cheese", "banana"]));


//7-masala
function alphabeticalWords(arr) {
  return arr.filter(word =>
    word === word.split("").sort().join("")
  );
}
console.log(alphabeticalWords(["abs", "dog", "xyz", "apple"]));


//8-masala
function toArray(num) {
  return num === 0 ? [0] : String(num).split("").map(Number);
}

function toNumber(arr) {
  return Number(arr.join(""));
}


console.log(toArray(235)); 
console.log(toArray(0));   

console.log(toNumber([2,3,5])); 
console.log(toNumber([0]));     

//9-masala
function measureDepth(arr) {
  let depth = 1;
  let current = arr;

  while (Array.isArray(current[0])) {
    depth++;
    current = current[0];
  }

  return depth;
}

// Test
console.log(measureDepth([])); 
console.log(measureDepth([[]])); 
console.log(measureDepth([[[]]])); 

//10-masala
function sumDigits(num) {
  return String(num)
    .split("")
    .reduce((sum, d) => sum + Number(d), 0);
}

console.log(sumDigits(4567));
