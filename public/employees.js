const employees = [{
  id: 1,
  name: "John Doe",
  title: "Engineer"
}, {
  id: 2,
  name: "Jane Smith",
  title: "Designer"
}, {
  id: 3,
  name: "Bob Johnson",
  title: "Manager"
}, {
  id: 4,
  name: "Alice Brown",
  title: "Developer"
}];
function EmployeeList() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Employee List"), /*#__PURE__*/React.createElement("ul", null, employees.map(emp => /*#__PURE__*/React.createElement("li", {
    key: emp.id
  }, emp.name, " - ", emp.title))));
}
ReactDOM.render(/*#__PURE__*/React.createElement(EmployeeList, null), document.getElementById("root"));