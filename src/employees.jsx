const employees = [
  { id: 1, name: "John Doe", title: "Engineer" },
  { id: 2, name: "Jane Smith", title: "Designer" },
  { id: 3, name: "Bob Johnson", title: "Manager" },
  { id: 4, name: "Alice Brown", title: "Developer" },
];

function EmployeeList() {
  return (
    <div>
      <h1>Employee List</h1>
      <ul>
        {employees.map((emp) => (
          <li key={emp.id}>
            {emp.name} - {emp.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.render(<EmployeeList />, document.getElementById("root"));
