let students = [
    { name: "Rahul", marks: 80 },
    { name: "Aman", marks: 90 },
    { name: "Rohit", marks: 70 },
    { name: "Sourav", marks: 85 }
];

let sum = 0;

for (let i = 0; i < students.length; i++) {
    sum = sum + students[i].marks;
}

let average = sum / students.length;


console.log("Average Marks:", average);
