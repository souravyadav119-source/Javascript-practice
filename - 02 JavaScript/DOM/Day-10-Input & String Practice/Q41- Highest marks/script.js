let students = [
    { name: "Rahul", marks: [70, 80, 90] },
    { name: "Aman", marks: [85, 90, 95] },
    { name: "Rohit", marks: [60, 75, 80] },
    { name: "Sourav", marks: [90, 95, 98] },
    { name: "Vikas", marks: [65, 70, 75] }
];

let highestMarks = 0;
let topper = '';

for (let i = 0; i < students.length; i++) {
    let total = 0;
    
    for (let j = 0; j < students[i].marks.length; j++) {
        total = total + students[i].marks[j];
    }
    
    if(total > highestMarks){
        highestMarks = total;
        topper = students[i].name;
    }
    
}


console.log('student:', topper);
console.log('Total Marks:', highestMarks);

