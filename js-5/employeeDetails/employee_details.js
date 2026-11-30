const employees = [
      { id: 1, name: 'Kyle Butler', age: 30, department: 'IT', salary: 50000 },
      { id: 2, name: 'Marie Curie', age: 28, department: 'HR', salary: 45000 },
      { id: 3, name: 'Harrison Abra', age: 22, department: 'HR', salary: 40000 },
      { id: 4, name: 'Bob Johnson', age: 35, department: 'Finance', salary: 60000 }
      //... More employee records can be added here
    ];

let displayEmployees = function(){
    let totalEmployees = employees.map((employee, index) => `<p>Employee id: ${employee.id} Employee name: ${employee.name} Employee age: ${employee.age} 
    Employee department ${employee.department} Employee Salary: ${employee.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = totalEmployees;
}

let calculateTotalSalaries = function(){
    totalSalaries = employees.reduce((accumulator, currentValue) => accumulator + currentValue.salary, 0);
    document.getElementById('employeesDetails').innerHTML = "Total Salary: " + totalSalaries;
}

let displayHREmployees = function(){
    let filteredEmployees = employees.filter((employee, index) => employee.department === 'HR');
    let hrEmployees = filteredEmployees.map((employee) => `<p>Employee id: ${employee.id} Employee name: ${employee.name} Employee age: ${employee.age} 
    Employee department ${employee.department} Employee Salary: ${employee.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = hrEmployees;
} 

let findEmployeesById = function(id){
    let findEmployee = employees.find((employee) => employee.id === id);
    document.getElementById('employeesDetails').innerHTML = `<p>Employee id: ${findEmployee.id} Employee name: ${findEmployee.name} Employee age: ${findEmployee.age} 
    Employee department ${findEmployee.department} Employee Salary: ${findEmployee.salary}</p>`;
}