
// Employee Records
let employees = [
    { name: "Rahul", department: "IT", salary: 50000 },
    { name: "Priya", department: "HR", salary: 40000 },
    { name: "Kiran", department: "IT", salary: 60000 },
    { name: "Sneha", department: "Finance", salary: 45000 },
    { name: "Arjun", department: "HR", salary: 35000 },
    { name: "Divya", department: "Finance", salary: 55000 },
    { name: "Ravi", department: "Marketing", salary: 30000 },
    { name: "Anjali", department: "IT", salary: 70000 }
];


// DOM Elements
let searchInput = document.getElementById("searchInput");

let departmentFilter = document.getElementById("departmentFilter");

let salarySort = document.getElementById("salarySort");

let employeeList = document.getElementById("employeeList");


// Display Employees Function
function displayEmployees(data) {

    employeeList.innerHTML = "";

    // Check if employees are available
    if (data.length === 0) {

        employeeList.innerHTML =
            `<p class="no-results">No employees found!</p>`;

        return;
    }

    // Display employee count
    employeeList.innerHTML +=
        `<p id="resultCount">${data.length} employees found</p>`;

    // forEach method
    data.forEach((employee) => {

        employeeList.innerHTML += `
            <div class="employee">

                <h3>${employee.name}</h3>

                <p>Department: ${employee.department}</p>

                <p>Salary: ₹${employee.salary}</p>

            </div>
        `;

    });

}


// Search, Filter and Sort Function
function filterEmployees() {

    // Get input values
    let searchValue = searchInput.value.toLowerCase();

    let departmentValue = departmentFilter.value;

    let sortValue = salarySort.value;


    // filter() - Search employees by name
    let filteredEmployees = employees.filter((employee) => {

        return employee.name.toLowerCase().includes(searchValue);

    });


    // filter() - Filter employees by department
    filteredEmployees = filteredEmployees.filter((employee) => {

        return departmentValue === "All" ||
               employee.department === departmentValue;

    });


    // sort() - Sort employees by salary
    if (sortValue === "low") {

        filteredEmployees.sort((a, b) => {

            return a.salary - b.salary;

        });

    }

    else if (sortValue === "high") {

        filteredEmployees.sort((a, b) => {

            return b.salary - a.salary;

        });

    }


    // map() - Get employee names
    let employeeNames = filteredEmployees.map((employee) => {

        return employee.name;

    });

    console.log("Employee Names:", employeeNames);


    // Display filtered employees
    displayEmployees(filteredEmployees);

}


// Event Handling

// Search employee while typing
searchInput.addEventListener("input", filterEmployees);


// Filter employees by department
departmentFilter.addEventListener("change", filterEmployees);


// Sort employees by salary
salarySort.addEventListener("change", filterEmployees);


// Display all employees when page loads
filterEmployees();
