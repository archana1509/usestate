function EmployeeCard({ employee }) {
  return (
    <div className="card">
      <h2>{employee.name}</h2>

      <p>Department : {employee.department}</p>

      <p>Salary : ₹{employee.salary}</p>

      {employee.salary > 50000 ? (
        <h3 style={{ color: "green" }}>High Salary</h3>
      ) : (
        <h3 style={{ color: "red" }}>Normal Salary</h3>
      )}
    </div>
  );
}

function Task5() {
  const employees = [
    {
      name: "Divya Shankar",
      department: "Engineering",
      salary: 72000,
    },
    {
      name: "Rahul Menon",
      department: "Support",
      salary: 32000,
    },
    {
      name: "Arun Kumar",
      department: "HR",
      salary: 55000,
    },
    {
      name: "Priya",
      department: "Finance",
      salary: 45000,
    },
  ];

  return (
    <div className="container">
      {employees.map((employee, index) => (
        <EmployeeCard key={index} employee={employee} />
      ))}
    </div>
  );
}

export default Task5;