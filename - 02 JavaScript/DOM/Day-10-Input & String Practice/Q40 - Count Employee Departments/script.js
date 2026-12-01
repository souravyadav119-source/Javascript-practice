let employees = [
    { name: "Rahul", department: "IT" },
    { name: "Aman", department: "HR" },
    { name: "Rohit", department: "IT" },
    { name: "Sourav", department: "Finance" },
    { name: "Vikas", department: "IT" },
    { name: "Priya", department: "HR" }
];

let departmentCount = {};

for(let i = 0; i < employees.length; i++){
    let department = employees[i].department;

    if(departmentCount[department]){
        departmentCount[department]++;
    } else{
        departmentCount[department] = 1;
    }

}

for(let department in departmentCount){
    console.log(department + ": " + departmentCount[department]);
    
}