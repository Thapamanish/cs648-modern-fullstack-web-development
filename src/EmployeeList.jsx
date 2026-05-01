import React from "react";
import EmployeeFilter from "./EmployeeFilter.jsx";
import EmployeeAdd from "./EmployeeAdd.jsx";
import { Button, Modal } from "react-bootstrap";

class EmployeeRow extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      modalVisible: false,
    };
    this.toggleModal = this.toggleModal.bind(this);
  }

  toggleModal() {
    this.setState({ modalVisible: !this.state.modalVisible });
  }

  render() {
    return (
      <tr>
        <td>{this.props.employee.name}</td>
        <td>{this.props.employee.dept}</td>
        <td>
          <Button variant="danger" onClick={this.toggleModal}>
            X
          </Button>

          <Modal show={this.state.modalVisible} onHide={this.toggleModal}>
            <Modal.Header closeButton>
              <Modal.Title>Delete Employee?</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Are you sure you want to delete this employee?
            </Modal.Body>
            <Modal.Footer>
              <Button variant="danger" onClick={this.toggleModal}>
                Cancel
              </Button>
              <Button
                variant="success"
                onClick={() => {
                  this.props.deleteEmployee(this.props.employee.name);
                  this.toggleModal();
                }}
              >
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
        </td>
      </tr>
    );
  }
}

function EmployeeTable(props) {
  const rows = props.employees.map((emp) => (
    <EmployeeRow
      key={emp.name}
      employee={emp}
      deleteEmployee={props.deleteEmployee}
    />
  ));
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

export default class EmployeeList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      employees: [
        { name: "John Doe", dept: "Engineering" },
        { name: "Jane Smith", dept: "Marketing" },
        { name: "Bob Johnson", dept: "Sales" },
      ],
    };
    this.addEmployee = this.addEmployee.bind(this);
    this.deleteEmployee = this.deleteEmployee.bind(this);
  }

  addEmployee(employee) {
    const updatedEmployees = [...this.state.employees, employee];
    this.setState({ employees: updatedEmployees });
  }

  deleteEmployee(name) {
    const updatedEmployees = this.state.employees.filter(
      (emp) => emp.name !== name
    );
    this.setState({ employees: updatedEmployees });
  }

  render() {
    return (
      <div className="container">
        <h1>Employee List</h1>
        <EmployeeFilter />
        <EmployeeTable
          employees={this.state.employees}
          deleteEmployee={this.deleteEmployee}
        />
        <EmployeeAdd addEmployee={this.addEmployee} />
      </div>
    );
  }
}
