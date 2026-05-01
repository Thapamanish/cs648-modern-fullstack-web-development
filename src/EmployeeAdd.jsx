import React from "react";

export default class EmployeeAdd extends React.Component {
  constructor(props) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const employee = {
      name: document.getElementById("name").value,
      dept: document.getElementById("dept").value,
    };
    this.props.addEmployee(employee);
    document.getElementById("name").value = "";
    document.getElementById("dept").value = "";
  }

  render() {
    return (
      <div>
        <h2>Add Employee</h2>
        <input type="text" id="name" placeholder="Name" />
        <input type="text" id="dept" placeholder="Department" />
        <button onClick={this.handleSubmit}>Add</button>
      </div>
    );
  }
}
