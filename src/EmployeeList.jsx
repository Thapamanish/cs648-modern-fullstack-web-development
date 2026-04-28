import EmployeeFilter from "./EmployeeFilter.jsx";
import EmployeeAdd from "./EmployeeAdd.jsx";

function EmployeeRow(props) {
  return (
    <tr>
      <td>{props.employee.name}</td>
      <td>{props.employee.dept}</td>
    </tr>
  );
}

function EmployeeTable(props) {
  const rows = props.employees.map((emp) => (
    <EmployeeRow key={emp.name} employee={emp} />
  ));
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

export default class EmployeeList extends React.Component {
  constructor() {
    super();
    this.state = {
      employees: [
        { name: "John Doe", dept: "Engineering" },
        { name: "Jane Smith", dept: "Marketing" },
        { name: "Bob Johnson", dept: "Sales" },
      ],
    };
    this.addEmployee = this.addEmployee.bind(this);
  }

  addEmployee(employee) {
    const updatedEmployees = [...this.state.employees, employee];
    this.setState({ employees: updatedEmployees });
  }

  render() {
    return (
      <div>
        <h1>Employee List</h1>
        <EmployeeFilter />
        <EmployeeTable employees={this.state.employees} />
        <EmployeeAdd addEmployee={this.addEmployee} />
      </div>
    );
  }
}
