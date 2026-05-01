# React Bootstrap Employee Management

A modular React application that uses React Bootstrap to add a delete confirmation modal to an employee management table. When the delete button is clicked, a modal appears asking the user to confirm or cancel the deletion.

## Tech Stack

- React 18
- React Bootstrap
- Bootstrap 5
- Webpack 5
- Babel
- JSX

## Project Structure

```
module16/
├── webpack.config.js
├── package.json
├── .babelrc
├── .gitignore
├── README.md
├── public/
│   ├── index.html
│   └── employees.bundle.js
└── src/
    ├── employees.jsx
    ├── EmployeeList.jsx
    ├── EmployeeAdd.jsx
    └── EmployeeFilter.jsx
```

## Component Hierarchy

```
employees.jsx
└── EmployeeList.jsx
    ├── EmployeeTable (internal)
    │   └── EmployeeRow (internal) ← contains delete modal
    ├── EmployeeAdd.jsx
    └── EmployeeFilter.jsx
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Build the app

```bash
npm run build
```

### Watch for changes

```bash
npm run watch
```

Then open `public/index.html` in your browser.

## Features

- Employee table with Name, Department, and Action columns
- Red delete button on each row
- React Bootstrap Modal confirmation before deleting
- Cancel button closes modal without deleting
- Yes button deletes the employee and closes the modal
- Add new employees using the form at the bottom
- Employee filter placeholder component
- Webpack bundles all files into a single employees.bundle.js
