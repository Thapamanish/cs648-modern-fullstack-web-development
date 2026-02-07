# M2 Lab 2

## Employee Management System

### Problems covered:

1. HTML Form Creation with Bootstrap
2. JavaScript Event Handling
3. DOM Manipulation
4. Arrow Functions and Anonymous Functions
5. Form Validation and Data Collection

### How to run

1. Open `index.html` in a browser.
2. Fill out the employee form with the following information:
   - 8-Digit Employee ID (required, max 8 characters)
   - Full Name (required)
   - 4-Digit Extension (required, max 4 characters)
   - Email (required, valid email format)
   - Department (required, select from dropdown)
3. Click the "Add Employee" button.
4. Open the browser DevTools console (F12 or right-click → Inspect → Console) to view the submitted employee data.

### Features

- Bootstrap-styled form with validation
- Prevents default form submission
- Displays employee information in console
- Uses concise arrow functions
- Helper function (`$`) for simplified DOM element selection

### Technologies Used

- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript (ES6+ Arrow Functions)

### File Structure

```
├── index.html
└── js/
    └── script.js
```

### Expected Output

When the form is submitted, the console will display:

```
ID: [8-digit ID]
Name: [Full Name]
Extension: [4-digit extension]
Email: [email address]
Department: [department in lowercase]
```
