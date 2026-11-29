let employees = [
    { name: "Rahul", salary: 25000 },
    { name: "Aman", salary: 45000 },
    { name: "Rohit", salary: 35000 },
    { name: "Sourav", salary: 60000 },
    { name: "Vikas", salary: 30000 },
];

let highest = 0;
let secondhighest = 0;

let highestEmployee = "";
let secondEmployee = "";


for(let i = 0; i < employees.length; i++){
    let salary = employees[i].salary;
     if (salary > highest){
        secondhighest = highest;
        secondEmployee = highestEmployee;

        highest = salary;
        highestEmployee = employees[i].name;
     }

     else if (salary > secondhighest && salary < highest){
        secondhighest = salary;
        secondEmployee = employees[i].name;
    }
}

console.log("Employees:", secondEmployee);
console.log("Salary:", secondhighest);

