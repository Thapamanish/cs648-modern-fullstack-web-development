# Employee Management App

A modular React application that uses Webpack to bundle JSX components into a single JavaScript file. The app demonstrates component hierarchy, state management, and build automation using Webpack and Babel.

## Tech Stack

- React 18
- Webpack 5
- Babel
- JSX

## Project Structure

```
module15/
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
    │   └── EmployeeRow (internal)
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

- Modular JSX components, one file per class
- Webpack bundles all files into a single `employees.bundle.js`
- Babel compiles JSX to plain JavaScript
- Add new employees using the Add Employee form
- Employee filter placeholder component
- Two-level component import hierarchy
