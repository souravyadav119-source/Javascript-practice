let numbers = [2, 5, 3, 2, 8, 5, 2, 5, 5, 1, 3, 3, 3];

let frequency = {};

for (let i = 0; i < numbers.length; i++) {
    let num = numbers[i];

    if (frequency[num]) {
        frequency[num]++;
    } else {
        frequency[num] = 1;
    }
}

let highest = 0;
let secondHighest = 0;
let secondElement = null;

for (let num in frequency) {

    if (frequency[num] > highest) {
        secondHighest = highest;
        highest = frequency[num];
        secondElement = null;
    } 
    else if (frequency[num] > secondHighest) {
        secondHighest = frequency[num];
        secondElement = num;
    }
}

console.log("Second Most Frequent Element:", secondElement);
console.log("Frequency:", secondHighest);