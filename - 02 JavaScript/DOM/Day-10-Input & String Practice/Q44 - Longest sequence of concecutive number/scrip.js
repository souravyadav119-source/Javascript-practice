let numbers = [100, 4, 200, 1, 3, 2, 5, 6, 8];

let longestSequence = [];

for (let i = 0; i < numbers.length; i++) {

    let current = numbers[i];
    let sequence = [current];

    while (numbers.includes(current + 1)) {
        current++;
        sequence.push(current);
    }

    if (sequence.length > longestSequence.length) {
        longestSequence = sequence;
    }
}

console.log("Longest Consecutive Sequence:", longestSequence.length);
console.log("Sequence:", longestSequence.join(", "));