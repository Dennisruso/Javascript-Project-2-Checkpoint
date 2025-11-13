// String Manipulation Functions:

//1. Reverse a String: Write a function that reverses a given string

function ReverseString(str){
    let reversedWord = '';

    for(let i = str.length - 1; i >= 0; i--){
        reversedWord += str[i];
    }
    return reversedWord;

}

console.log(ReverseString("Hello World")); // Output: "dlroW olleH"

//2. Count Characters: Create a function that counts the number of characters in a string.

function CountCharacters(str){
    let count = 0;

    for(let i = 0; i < str.length; i++){
        count++;
    }
    return count;
}

console.log(CountCharacters("HelloWorld")); // Output: 10

//3. Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

function CapitalizeWords(sentence){
    let words = sentence.split(' ');
    for(let i = 0; i < words.length; i++){
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
console.log(CapitalizeWords("hello world from javascript")); // Output: "Hello World From Javascript"

//Array Functions:

//4. Find Maximum and Minimum in an Array: Write functions to find the maximum and minimum numbers in an array.

function Max(arr){
    if(arr.length === 0){
        return null;
    }
    return Math.max(...arr);

}

console.log(Max([3, 1, 4, 1, 5, 9])); // Output: 9

function Min(arr){
    if(arr.length === 0){
        return null;
    }
    return Math.min(...arr);
}

console.log(Min([3, 1, 4, 1, 5, 9])); // Output: 1

//5. Sum of Array: Create a function that calculates the sum of all elements in an array.

function SumOfArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log(SumOfArray([1, 2, 3, 4, 5])); // Output: 15

//6. Filter Array: Implement a function that filters out elements from an array based on a given condition.

function FilterArray(arr, conditionFunc) {
    let filteredArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (conditionFunc(arr[i])) {
            filteredArr.push(arr[i]);
        }           
    }
    return filteredArr;
}

console.log(FilterArray([1, 2, 3, 4, 5, 6], function(num) { return num % 2 === 0; })); // Output: [2, 4, 6]

//Mathematical Functions:

//7. Factorial Calculation: Write a function that calculates the factorial of a number.
function Factorial(n){
    if(n < 0){
        return null;
    }
    if(n ===0 || n === 1){
        return 1;
    }
    let factorial = 1;
    for(let i = 2; i <= n; i++){
        factorial *= i;
    }
    return factorial;
}
console.log(Factorial(5)); // Output: 120

//8. Prime Number Check: Create a function to check if a number is prime or not.

function IsPrime(num){
    if(num <= 1){
        return false;
    }
    for(let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            return false;
        }
    }
    return true;
}

console.log(IsPrime(11)); // Output: true
console.log(IsPrime(4));  // Output: false

//9. Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )

function Fibonacci(n){
    let fibSequence = [];
    for(let i = 0; i < n; i++){
        if(i === 0){
            fibSequence.push(0);
        } else if(i === 1){
            fibSequence.push(1);
        } else {
            fibSequence.push(fibSequence[i - 1] + fibSequence[i - 2]);
        }
    }
    return fibSequence;
}   
console.log(Fibonacci(7)); // Output: [0, 1, 1, 2, 3, 5, 8]